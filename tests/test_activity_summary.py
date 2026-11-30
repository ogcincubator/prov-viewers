import re
import runpy
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / 'transforms' / 'prov-activity-summary.py'
EXAMPLE = (ROOT / 'examples' / 'processing-run.ttl').read_text(encoding='utf-8')
ENDPOINT = 'https://example.org/sparql'


def run_as_transform(input_data, metadata=None):
    """Run the script the way bblocks-postprocess runs a python transform."""
    ns = runpy.run_path(str(SCRIPT), init_globals={
        'input_data': input_data,
        'transform_metadata': SimpleNamespace(metadata=metadata or {}),
    })
    return ns['output_data']


def cards(page):
    return re.findall(r'<section class="activity".*?</section>', page, re.S)


def test_activity_label_or_id_and_types():
    page = run_as_transform(EXAMPLE)
    reproject, buffer = cards(page)  # workflow order: reproject generated what buffer used
    assert 'Reproject green areas' in reproject
    # no label: falls back to the ID (a CURIE, since the graph declares the ex: prefix)
    assert '<h2><span class="instance activity-name"' in buffer and 'ex:buffer' in buffer
    # activity types are links that the browser resolves
    assert 'href="https://w3id.org/ogc/ospd/activity-type/GA018"' in reproject
    assert 'data-type-uri="https://w3id.org/ogc/ospd/activity-type/GA020"' in buffer


def test_entity_and_agent_types_without_base_class():
    reproject = cards(run_as_transform(EXAMPLE))[0]
    assert 'data-type-uri="http://purl.org/dc/dcmitype/Dataset"' in reproject
    assert 'data-type-uri="http://www.w3.org/ns/prov#SoftwareAgent"' in reproject
    for base in ('Activity', 'Entity', 'Agent'):
        assert f'data-type-uri="http://www.w3.org/ns/prov#{base}"' not in reproject
    assert 'following' in reproject and 'Cool spots workflow' in reproject
    assert 'on behalf of' in reproject and 'GIS analyst' in reproject


def test_previous_and_next():
    reproject, buffer = cards(run_as_transform(EXAMPLE))
    assert 'href="#activity-2"' in reproject   # next: buffer
    assert 'href="#activity-1"' in buffer      # previous: reproject


def test_resolver_parameter():
    page = run_as_transform(EXAMPLE, {'resolver': {'sparqlEndpoints': ENDPOINT}})
    assert f'"sparqlEndpoints": ["{ENDPOINT}"]' in page
    assert '"sparqlEndpoints": []' in run_as_transform(EXAMPLE)


def test_no_activities():
    page = run_as_transform('<urn:x> a <http://www.w3.org/ns/prov#Entity> .')
    assert 'contains no PROV activities' in page
