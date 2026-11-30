import re
import runpy
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / 'transforms' / 'prov-activity-summary.py'
EXAMPLE = (ROOT / 'examples' / 'processing-run.ttl').read_text(encoding='utf-8')
ENDPOINT = 'https://example.net/sparql'
GA018 = 'https://w3id.org/ogc/ospd/activity-type/GA018'
GA020 = 'https://w3id.org/ogc/ospd/activity-type/GA020'

# No network in tests: no SPARQL endpoint, no dereferencing
OFFLINE = {'resolver': {'dereference': False}}

MODULE = runpy.run_path(str(SCRIPT))


def run_as_transform(input_data, metadata=None):
    """Run the script the way bblocks-postprocess runs a python transform."""
    ns = runpy.run_path(str(SCRIPT), init_globals={
        'input_data': input_data,
        'transform_metadata': SimpleNamespace(metadata=metadata if metadata is not None else OFFLINE),
    })
    return ns['output_data']


def cards(page):
    return re.findall(r'<section class="activity".*?</section>', page, re.S)


def test_activity_label_or_id_and_types():
    run, reproject, buffer = cards(run_as_transform(EXAMPLE))  # the run first, then its steps in order
    assert 'Reproject green areas' in reproject
    # no label: falls back to the ID (a CURIE, since the graph declares the ex: prefix)
    assert re.search(r'<h2><a class="instance activity-name" href="https://example.org/run/buffer"'
                     r'[^>]*>ex:buffer</a>', buffer)
    # unresolved types are links, opening in a new tab, that the browser can look up
    assert re.search(rf'<a class="type activity-type" href="{GA018}" target="_blank" rel="noopener"'
                     rf'[^>]*data-ld-uri="{GA018}"', reproject)


def test_entity_and_agent_types_without_base_class():
    reproject = cards(run_as_transform(EXAMPLE))[1]
    assert 'href="http://purl.org/dc/dcmitype/Dataset"' in reproject
    assert 'href="http://www.w3.org/ns/prov#SoftwareAgent"' in reproject
    for base in ('Activity', 'Entity', 'Agent'):
        assert f'href="http://www.w3.org/ns/prov#{base}"' not in reproject
    assert 'on behalf of' in reproject and 'GIS analyst' in reproject


def test_previous_and_next_link_in_page():
    run, reproject, buffer = cards(run_as_transform(EXAMPLE))
    assert 'href="#activity-3"' in reproject   # next: buffer
    assert 'href="#activity-2"' in buffer      # previous: reproject


def test_workflow_run_steps_and_plan_steps():
    run, reproject, buffer = cards(run_as_transform(EXAMPLE))
    assert 'href="https://w3id.org/ogc/rim/activity-type/WorkflowRun"' in run
    steps = run.split('<dt>Steps</dt>')[1]
    assert 'href="#activity-2"' in steps and 'href="#activity-3"' in steps
    assert 'following' in run and 'Cool spots workflow' in run          # the plan
    assert 'href="https://w3id.org/ogc/rim/activity-type/WorkflowRunner"' in run
    part_of = reproject.split('<dt>Part of</dt>')[1]
    assert 'href="#activity-1"' in part_of
    assert '<dt>Carries out plan step</dt>' in reproject and '>Reproject<' in reproject
    assert '<dt>Steps</dt>' not in reproject


def test_resolved_label_shown_and_definition_is_hover():
    pg = MODULE['ProvGraph'](MODULE['Graph']().parse(data=EXAMPLE, format='turtle'))
    resolved = {GA018: ('Reproject', 'Reproject data from one CRS to another.')}
    page = MODULE['Renderer'](pg, resolved).page(MODULE['normalize_resolver']({}), 'lib.js', 'jsonld.js')
    badge = re.search(rf'<a class="type activity-type" href="{GA018}"[^>]*>([^<]*)</a>', page)
    assert badge.group(1) == 'Reproject'
    assert 'title="Reproject data from one CRS to another."' in badge.group(0)
    assert 'target="_blank"' in badge.group(0)
    assert 'data-ld-uri' not in badge.group(0)  # nothing left for the browser to look up
    # GA020 was not resolved: shown by its ID, left for the browser
    assert re.search(rf'href="{GA020}"[^>]*data-ld-uri="{GA020}"[^>]*>ospd:GA020<', page)


def test_label_resolver_sparql_then_dereference(monkeypatch):
    sparql_result = (f'<{GA018}> <http://www.w3.org/2004/02/skos/core#prefLabel> "Reproject"@en, "Reprojeter"@fr ;'
                     f' <http://www.w3.org/2004/02/skos/core#definition> "Reproject data."@en .').encode()
    deref_result = (b'<http://www.w3.org/ns/prov#SoftwareAgent> '
                    b'<http://www.w3.org/2000/01/rdf-schema#label> "SoftwareAgent" .')
    requests = []

    def fake_get(self, url, accept, data=None):
        requests.append(url)
        if url == ENDPOINT:
            return sparql_result, 'text/turtle'
        if url == 'http://www.w3.org/ns/prov':
            return deref_result, 'text/turtle'
        return None, None

    monkeypatch.setattr(MODULE['LabelResolver'], '_get', fake_get)
    resolver = MODULE['LabelResolver'](MODULE['normalize_resolver']({'sparqlEndpoints': ENDPOINT}))
    found = resolver.resolve([MODULE['URIRef'](GA018),
                              MODULE['URIRef']('http://www.w3.org/ns/prov#SoftwareAgent'),
                              MODULE['URIRef']('https://example.org/run/buffer')])
    assert found[GA018] == ('Reproject', 'Reproject data.')
    assert found['http://www.w3.org/ns/prov#SoftwareAgent'] == ('SoftwareAgent', None)
    assert not any('example.org' in r for r in requests)  # example hosts are never fetched


def test_resolver_parameter_reaches_browser():
    page = run_as_transform(EXAMPLE, {'resolver': {'sparqlEndpoints': ENDPOINT, 'budget': 0.001}})
    assert f'"sparqlEndpoints": ["{ENDPOINT}"]' in page


def test_no_activities():
    page = run_as_transform('<urn:x> a <http://www.w3.org/ns/prov#Entity> .')
    assert 'contains no PROV activities' in page
