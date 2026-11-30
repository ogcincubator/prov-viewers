"""HTML summary of the activities in a PROV graph.

Reads RDF (Turtle) and writes a standalone HTML page with one card per activity:

  - the activity's label (or its ID, when it has no label) and its set of activity types
  - the associated agents, each with its label (or ID) and its set of agent types
  - the entities used and generated, each with its label (or ID) and its set of entity types
  - the previous and next activities

A node's types are its prov:type values plus its rdf:type values, leaving out the PROV base
class it is listed under (prov:Activity, prov:Entity, prov:Agent).

Every resolvable reference (an http(s) IRI: types, activities, entities, agents, roles, plans)
is shown by its label, with its definition as hover text, and links to the IRI in a new tab.
Labels and definitions come, in order of preference, from:

  1. the input graph itself;
  2. the configured resolver, queried when the page is generated: SPARQL endpoints first,
     then dereferencing the IRI (content negotiation for RDF), then RAINBOW proxies;
  3. in the browser, the OGC jsonld-ui-utils library
     (https://github.com/ogcincubator/jsonld-ui-utils), for references still unresolved.

So the page shows resolved labels even where its scripts do not run.

Two ways to run it:

  * As an OGC Blocks (bblocks-postprocess) "python" transform: the postprocessor supplies
    ``input_data`` and ``transform_metadata`` and reads ``output_data``. The resolver is set
    in the transform's ``metadata`` in transforms.yaml (see README.md).
  * From the command line::

        python prov-activity-summary.py input.ttl -o summary.html \\
            --sparql-endpoint https://example.org/sparql

Requires rdflib.
"""

import html
import json
import time
import urllib.parse
import urllib.request

from rdflib import BNode, Graph, Literal, URIRef
from rdflib.namespace import DCTERMS, FOAF, RDF, RDFS, SKOS, Namespace

PROV = Namespace('http://www.w3.org/ns/prov#')
PPLAN = Namespace('http://purl.org/net/p-plan#')
SDO = Namespace('https://schema.org/')
SDO_HTTP = Namespace('http://schema.org/')

LABEL_PREDICATES = [SKOS.prefLabel, DCTERMS.title, SDO.name, SDO_HTTP.name, FOAF.name, RDFS.label]
# Definitions first: they are the hover text
DEFINITION_PREDICATES = [SKOS.definition, PROV.definition, DCTERMS.description, RDFS.comment,
                         SDO.description, SDO_HTTP.description]

DEFAULT_JSONLD_UI_UTILS_URL = \
    'https://cdn.jsdelivr.net/npm/@opengeospatial/jsonld-ui-utils@0.4/dist/jsonld-ui-utils.min.js'
# jsonld.js is a peer dependency of jsonld-ui-utils, needed to read JSON-LD responses
DEFAULT_JSONLD_JS_URL = 'https://cdn.jsdelivr.net/npm/jsonld@8/dist/jsonld.min.js'

# Hosts reserved for examples (RFC 2606): never dereferenced
EXAMPLE_HOSTS = ('example.org', 'example.com', 'example.net')

RDF_ACCEPT = ('text/turtle, application/n-triples;q=0.95, application/rdf+xml;q=0.9, '
              'application/ld+json;q=0.8')
RDF_FORMATS = {
    'text/turtle': 'turtle',
    'text/anot+turtle': 'turtle',
    'application/x-turtle': 'turtle',
    'application/n-triples': 'nt',
    'application/rdf+xml': 'xml',
    'application/ld+json': 'json-ld',
}


def as_list(value):
    if not value:
        return []
    return [value] if isinstance(value, str) else list(value)


def normalize_resolver(resolver):
    """Resolver settings as a plain dict.

    Keys (all optional):
      sparqlEndpoints   - SPARQL query endpoints holding labels and definitions
      rainbowInstances  - RAINBOW proxy base URLs (asked ``?uri=<IRI>``)
      dereference       - also dereference IRIs when generating the page (default true)
      language          - preferred label language (default "en")
      timeout           - seconds per request (default 5)
      budget            - total seconds for lookups when generating the page (default 60)
    """
    resolver = dict(resolver or {})
    return {
        'sparqlEndpoints': as_list(resolver.get('sparqlEndpoints') or resolver.get('sparqlEndpoint')),
        'rainbowInstances': as_list(resolver.get('rainbowInstances') or resolver.get('rainbowInstance')),
        'dereference': resolver.get('dereference', True) not in (False, 'false', 'no', 0),
        'language': resolver.get('language') or 'en',
        'timeout': float(resolver.get('timeout') or 5),
        'budget': float(resolver.get('budget') or 60),
    }


def is_resolvable(node):
    return isinstance(node, URIRef) and str(node).startswith(('http://', 'https://'))


def pick_literal(literals, language):
    """The literal in the preferred language, else one without a language, else English, else any."""
    def rank(lit):
        lang = (lit.language or '').lower()
        if lang.split('-')[0] == language:
            return 0
        if not lang:
            return 1
        if lang.split('-')[0] == 'en':
            return 2
        return 3
    literals = [lit for lit in literals if isinstance(lit, Literal)]
    return str(min(literals, key=rank)) if literals else None


def first_by_predicate(graph, node, predicates, language):
    for p in predicates:
        found = pick_literal(graph.objects(node, p), language)
        if found:
            return found
    return None


class LabelResolver:
    """Looks up labels and definitions of IRIs when the page is generated."""

    def __init__(self, resolver):
        self.settings = resolver
        self.language = resolver['language']
        self.deadline = time.monotonic() + resolver['budget']
        self.documents = {}

    def _time_left(self):
        return min(self.settings['timeout'], self.deadline - time.monotonic())

    def _get(self, url, accept, data=None):
        timeout = self._time_left()
        if timeout <= 0:
            return None, None
        request = urllib.request.Request(url, data=data, headers={
            'Accept': accept, 'User-Agent': 'prov-viewers (https://github.com/ogcincubator/prov-viewers)'})
        try:
            with urllib.request.urlopen(request, timeout=timeout) as response:
                content_type = (response.headers.get('Content-Type') or '').split(';')[0].strip().lower()
                return response.read(), content_type
        except Exception:
            return None, None

    def _parse(self, body, content_type, base):
        fmt = RDF_FORMATS.get(content_type)
        if not body or not fmt:
            return None
        try:
            return Graph().parse(data=body, format=fmt, publicID=base)
        except Exception:
            return None

    def _from_graph(self, graph, iri):
        if graph is None:
            return None
        node = URIRef(iri)
        label = first_by_predicate(graph, node, LABEL_PREDICATES, self.language)
        if not label:
            return None
        return label, first_by_predicate(graph, node, DEFINITION_PREDICATES, self.language)

    def _sparql(self, endpoint, iris):
        values = ' '.join(f'<{i}>' for i in iris)
        predicates = ', '.join(f'<{p}>' for p in LABEL_PREDICATES + DEFINITION_PREDICATES)
        query = (f'CONSTRUCT {{ ?s ?p ?o }} WHERE {{ VALUES ?s {{ {values} }} ?s ?p ?o . '
                 f'FILTER(?p IN ({predicates})) }}')
        body, content_type = self._get(endpoint, 'text/turtle, application/n-triples;q=0.9',
                                       urllib.parse.urlencode({'query': query}).encode())
        return self._parse(body, content_type, endpoint)

    def _document(self, url):
        if url not in self.documents:
            self.documents[url] = self._parse(*self._get(url, RDF_ACCEPT), url)
        return self.documents[url]

    def resolve(self, iris):
        """{iri: (label, definition)} for the IRIs that could be resolved."""
        results = {}
        pending = sorted({str(i) for i in iris if is_resolvable(i)})

        for endpoint in self.settings['sparqlEndpoints']:
            if not pending:
                break
            for start in range(0, len(pending), 50):
                graph = self._sparql(endpoint, pending[start:start + 50])
                for iri in pending[start:start + 50]:
                    if found := self._from_graph(graph, iri):
                        results[iri] = found
            pending = [i for i in pending if i not in results]

        for iri in pending:
            host = urllib.parse.urlsplit(iri).hostname or ''
            if host.endswith(EXAMPLE_HOSTS):
                continue
            found = None
            if self.settings['dereference']:
                found = self._from_graph(self._document(iri.split('#')[0]), iri)
            for instance in self.settings['rainbowInstances']:
                if found or '#' in iri:
                    break
                url = instance + ('&' if '?' in instance else '?') + urllib.parse.urlencode({'uri': iri})
                found = self._from_graph(self._document(url), iri)
            if found:
                results[iri] = found
        return results


class ProvGraph:

    def __init__(self, g: Graph, language='en'):
        self.g = g
        self.language = language
        self.activities = self._find_activities()

    # --- graph helpers ---------------------------------------------------------------------

    def objects(self, node, *path):
        """Objects reached from node by following the given predicates in turn."""
        current = {node}
        for p in path:
            current = {o for n in current for o in self.g.objects(n, p)}
        return current

    def subjects(self, node, *path):
        """Subjects that reach node by following the given predicates in turn."""
        current = {node}
        for p in reversed(path):
            current = {s for n in current for s in self.g.subjects(p, n)}
        return current

    def label(self, node):
        return first_by_predicate(self.g, node, LABEL_PREDICATES, self.language)

    def definition(self, node):
        return first_by_predicate(self.g, node, DEFINITION_PREDICATES, self.language)

    def node_id(self, node):
        """The node's ID: a CURIE when the graph declares a matching prefix, else the full IRI."""
        if isinstance(node, URIRef):
            try:
                prefix, _, local = self.g.namespace_manager.compute_qname(node, generate=False)
                return f'{prefix}:{local}' if prefix else str(node)
            except Exception:
                return str(node)
        if isinstance(node, BNode):
            return '(anonymous)'
        return str(node)

    def types(self, node, base_class):
        """prov:type and rdf:type values, without the PROV base class the node is listed under."""
        found = self.objects(node, PROV.type) | self.objects(node, RDF.type)
        found.discard(base_class)
        return sorted(found, key=lambda t: (isinstance(t, Literal), str(t)))

    # --- PROV relations --------------------------------------------------------------------

    def _find_activities(self):
        g = self.g
        activities = set(g.subjects(RDF.type, PROV.Activity))
        for p in (PROV.used, PROV.generated, PROV.wasAssociatedWith, PROV.startedAtTime,
                  PROV.endedAtTime, PROV.wasInformedBy, PROV.qualifiedUsage, PROV.qualifiedAssociation):
            activities.update(g.subjects(p, None))
        for p in (PROV.wasGeneratedBy, PROV.wasInformedBy, PROV.wasInvalidatedBy):
            activities.update(o for o in g.objects(None, p) if not isinstance(o, Literal))
        for q in g.objects(None, PROV.qualifiedGeneration):
            activities.update(g.objects(q, PROV.activity))
        return activities

    def used(self, a):
        return self.objects(a, PROV.used) | self.objects(a, PROV.qualifiedUsage, PROV.entity)

    def generated(self, a):
        return (self.objects(a, PROV.generated) | self.subjects(a, PROV.wasGeneratedBy)
                | self.subjects(a, PROV.qualifiedGeneration, PROV.activity))

    def previous(self, a):
        found = (self.objects(a, PROV.wasInformedBy)
                 | self.objects(a, PROV.qualifiedCommunication, PROV.activity))
        for e in self.used(a):
            found |= {b for b in self.activities if e in self.generated(b)}
        return found - {a}

    def following(self, a):
        return {b for b in self.activities if a in self.previous(b)} - {a}

    def steps(self, a):
        """Activities that are part of this one (e.g. the steps of a workflow run)."""
        return ((self.subjects(a, DCTERMS.isPartOf) | self.objects(a, DCTERMS.hasPart))
                & self.activities) - {a}

    def part_of(self, a):
        """Activities this one is part of (e.g. the workflow run of a step)."""
        return ((self.objects(a, DCTERMS.isPartOf) | self.subjects(a, DCTERMS.hasPart))
                & self.activities) - {a}

    def plan_steps(self, a):
        """The steps of a plan this activity carries out (p-plan:correspondsToStep)."""
        return self.objects(a, PPLAN.correspondsToStep)

    def agents(self, a):
        """{agent: (roles, plans)} from direct and qualified associations."""
        result = {}
        for ag in self.objects(a, PROV.wasAssociatedWith):
            result.setdefault(ag, (set(), set()))
        for assoc in self.objects(a, PROV.qualifiedAssociation):
            roles, plans = self.objects(assoc, PROV.hadRole), self.objects(assoc, PROV.hadPlan)
            for ag in self.objects(assoc, PROV.agent):
                r, p = result.setdefault(ag, (set(), set()))
                r |= roles
                p |= plans
        return result

    def on_behalf_of(self, agent):
        return self.objects(agent, PROV.actedOnBehalfOf) | self.objects(agent, PROV.qualifiedDelegation, PROV.agent)

    def referenced_nodes(self):
        """Every node the page shows: activities, their agents, entities, roles, plans and types."""
        nodes = set(self.activities)
        for a in self.activities:
            nodes |= set(self.types(a, PROV.Activity)) | self.used(a) | self.generated(a)
            for ag, (roles, plans) in self.agents(a).items():
                nodes |= {ag} | roles | plans | self.on_behalf_of(ag)
            nodes |= self.plan_steps(a)
        for n in list(nodes):
            nodes |= set(self.types(n, PROV.Entity)) | set(self.types(n, PROV.Agent))
        return nodes


class Renderer:

    def __init__(self, pg: ProvGraph, resolved=None):
        self.pg = pg
        self.resolved = resolved or {}
        self.ordered = self._ordered_activities()
        self.anchors = {a: f'activity-{i + 1}' for i, a in enumerate(self.ordered)}

    def _ordered_activities(self):
        """Activities in workflow order: each after its previous activities where possible."""
        pg = self.pg

        def key(a):
            started = next(iter(pg.objects(a, PROV.startedAtTime)), None)
            return bool(pg.part_of(a)), bool(pg.previous(a)), str(started or ''), self.name(a).lower()

        remaining = sorted(pg.activities, key=key)
        ordered, placed = [], set()
        while remaining:
            ready = [a for a in remaining if pg.previous(a) <= placed
                     or not (pg.previous(a) & set(remaining))]
            nxt = ready[0] if ready else remaining[0]  # break cycles
            ordered.append(nxt)
            placed.add(nxt)
            remaining.remove(nxt)
        return ordered

    def name(self, node):
        """Label from the graph, else from the resolver, else the ID."""
        return (self.pg.label(node) or (self.resolved.get(str(node)) or (None,))[0]
                or self.pg.node_id(node))

    def definition(self, node):
        resolved = self.resolved.get(str(node))
        return self.pg.definition(node) or (resolved[1] if resolved else None)

    def sort_key(self, node):
        return self.name(node).lower()

    def ref(self, node, css, in_page=True):
        """A reference to a node.

        An activity on this page links to its card (unless in_page is False). Any other
        resolvable IRI links to the IRI in a new tab. The text is the label (or ID); the hover
        text is the definition (or the IRI). Unresolved IRIs carry data-ld-uri, so the browser
        can look them up.
        """
        if isinstance(node, Literal):
            return f'<span class="{css} literal">{html.escape(str(node))}</span>'
        if isinstance(node, BNode):
            return f'<span class="{css}">(anonymous)</span>'
        text = html.escape(self.name(node))
        definition = self.definition(node)
        title = html.escape(definition or str(node))
        if in_page and node in self.anchors:
            return f'<a class="{css}" href="#{self.anchors[node]}" title="{title}">{text}</a>'
        if not is_resolvable(node):
            return f'<span class="{css}" title="{title}">{text}</span>'
        uri = html.escape(str(node))
        has_label = bool(self.pg.label(node) or str(node) in self.resolved)
        attrs = [f'class="{css}"', f'href="{uri}"', 'target="_blank"', 'rel="noopener"', f'title="{title}"']
        if not (has_label and definition):
            # Let the browser fill in what is missing
            attrs.append(f'data-ld-uri="{uri}"')
            attrs.append(f'data-has-label="{"true" if has_label else "false"}"')
            attrs.append(f'data-has-definition="{"true" if definition else "false"}"')
        return f'<a {" ".join(attrs)}>{text}</a>'

    def types(self, node, base_class, css):
        badges = ''.join(self.ref(t, f'type {css}', in_page=False) for t in self.pg.types(node, base_class))
        return f'<span class="types">{badges}</span>' if badges else ''

    def item_list(self, nodes, base_class, css, empty='none recorded', extra=None):
        nodes = sorted(nodes, key=self.sort_key)
        if not nodes:
            return f'<span class="none">{empty}</span>'
        items = [f'<li>{self.ref(n, "instance")} {self.types(n, base_class, css)}{extra(n) if extra else ""}</li>'
                 for n in nodes]
        return '<ul>' + ''.join(items) + '</ul>'

    def optional_row(self, title, nodes, base_class, css):
        """A definition-list row, only when there is something to list."""
        if not nodes:
            return ''
        return f'<dt>{title}</dt><dd>{self.item_list(nodes, base_class, css)}</dd>'

    def activity_card(self, a):
        pg = self.pg
        times = [f'{label} {html.escape(str(v))}'
                 for label, p in (('started', PROV.startedAtTime), ('ended', PROV.endedAtTime))
                 for v in pg.objects(a, p)]
        agents = pg.agents(a)

        def refs(nodes):
            return ', '.join(self.ref(n, 'instance') for n in sorted(nodes, key=self.sort_key))

        def agent_extra(ag):
            roles, plans = agents[ag]
            parts = []
            if roles:
                parts.append('as ' + refs(roles))
            if plans:
                parts.append('following ' + refs(plans))
            if behalf := pg.on_behalf_of(ag):
                parts.append('on behalf of ' + refs(behalf))
            return f' <span class="qualifier">{"; ".join(parts)}</span>' if parts else ''

        types = self.types(a, PROV.Activity, 'activity-type') or \
            '<span class="types"><span class="type activity-type untyped">no activity type</span></span>'
        return f'''
  <section class="activity" id="{self.anchors[a]}">
    <h2>{self.ref(a, 'instance activity-name', in_page=False)}</h2>
    {types}
    {f'<p class="times">{" · ".join(times)}</p>' if times else ''}
    <dl>
      <dt>Agents</dt><dd>{self.item_list(agents, PROV.Agent, 'agent-type', extra=agent_extra)}</dd>
      <dt>Used</dt><dd>{self.item_list(pg.used(a), PROV.Entity, 'entity-type')}</dd>
      <dt>Generated</dt><dd>{self.item_list(pg.generated(a), PROV.Entity, 'entity-type')}</dd>
      <dt>Previous activities</dt><dd>{self.item_list(pg.previous(a), PROV.Activity, 'activity-type', 'none')}</dd>
      <dt>Next activities</dt><dd>{self.item_list(pg.following(a), PROV.Activity, 'activity-type', 'none')}</dd>
      {self.optional_row('Steps', pg.steps(a), PROV.Activity, 'activity-type')}
      {self.optional_row('Part of', pg.part_of(a), PROV.Activity, 'activity-type')}
      {self.optional_row('Carries out plan step', pg.plan_steps(a), PROV.Entity, 'entity-type')}
    </dl>
  </section>'''

    def page(self, resolver, jsonld_ui_utils_url, jsonld_js_url):
        n = len(self.ordered)
        cards = ''.join(self.activity_card(a) for a in self.ordered) or \
            '<p class="none">This graph contains no PROV activities.</p>'
        browser_resolver = {k: resolver[k] for k in ('sparqlEndpoints', 'rainbowInstances')}
        return PAGE_TEMPLATE.format(
            count=f'{n} activit{"y" if n == 1 else "ies"}',
            cards=cards,
            jsonld_js_url=html.escape(jsonld_js_url),
            jsonld_ui_utils_url=html.escape(jsonld_ui_utils_url),
            resolver_json=json.dumps(browser_resolver).replace('</', '<\\/'),
        )


PAGE_TEMPLATE = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Provenance activities</title>
<style>
  :root {{ --activity: #1f5fa8; --entity: #2e7d4f; --agent: #8a4fb0; --muted: #666; --border: #d8dde3; }}
  body {{ font-family: system-ui, -apple-system, "Segoe UI", sans-serif; margin: 1.5rem auto;
         max-width: 62rem; padding: 0 1rem; color: #1b1b1b; line-height: 1.45; }}
  h1 {{ font-size: 1.4rem; margin-bottom: .25rem; }}
  .summary {{ color: var(--muted); margin-top: 0; }}
  .activity {{ border: 1px solid var(--border); border-left: 6px solid var(--activity);
              border-radius: 6px; padding: .9rem 1.1rem; margin: 1rem 0; }}
  .activity:target {{ box-shadow: 0 0 0 3px #e6eef8; }}
  h2 {{ font-size: 1.15rem; margin: 0 0 .4rem; }}
  h2 a, h2 span {{ color: inherit; text-decoration: none; }}
  h2 a:hover {{ text-decoration: underline; }}
  .types {{ display: inline-flex; flex-wrap: wrap; gap: .3rem; vertical-align: middle; }}
  .type {{ border-radius: 999px; padding: .1rem .6rem; font-size: .85rem; text-decoration: none;
          border: 1px solid currentColor; }}
  a.type:hover {{ text-decoration: underline; }}
  .activity-type {{ color: var(--activity); }}
  .entity-type {{ color: var(--entity); }}
  .agent-type {{ color: var(--agent); }}
  h2 + .types .type {{ background: var(--activity); color: #fff; border-color: var(--activity);
                      font-size: .95rem; font-weight: 600; padding: .2rem .75rem; }}
  .type.untyped {{ background: #888 !important; border-color: #888 !important; }}
  .type.literal {{ border-style: dashed; }}
  a.instance {{ color: var(--activity); }}
  .resource-loading {{ opacity: .6; }}
  .times {{ color: var(--muted); font-size: .85rem; margin: .4rem 0; }}
  dl {{ display: grid; grid-template-columns: 11rem 1fr; gap: .35rem 1rem; margin: .6rem 0 0; }}
  dt {{ font-weight: 600; color: #333; }}
  dd {{ margin: 0; }}
  dd ul {{ margin: 0; padding-left: 1.1rem; }}
  dd li {{ margin-bottom: .2rem; }}
  .none {{ color: var(--muted); font-style: italic; }}
  .qualifier {{ color: var(--muted); font-size: .9rem; }}
  footer {{ color: var(--muted); font-size: .8rem; margin-top: 2rem; }}
  @media (max-width: 40rem) {{ dl {{ grid-template-columns: 1fr; }} }}
</style>
</head>
<body>
<h1>Provenance activities</h1>
<p class="summary">{count}, in workflow order. Links open the definition of a term in a new tab;
  hover over a term for its definition.</p>
{cards}
<footer>Labels and definitions not found when this page was generated are retrieved with
  <a href="https://github.com/ogcincubator/jsonld-ui-utils" target="_blank" rel="noopener">jsonld-ui-utils</a>
  (<span id="ld-status">loading…</span>).</footer>
<script src="{jsonld_js_url}"></script>
<script src="{jsonld_ui_utils_url}"></script>
<script>
(function () {{
  var resolver = {resolver_json};
  var status = document.getElementById('ld-status');
  var labelPredicates = [
    'http://www.w3.org/2004/02/skos/core#prefLabel', 'http://purl.org/dc/terms/title',
    'https://schema.org/name', 'http://schema.org/name', 'http://xmlns.com/foaf/0.1/name',
    'http://www.w3.org/2000/01/rdf-schema#label'];
  var definitionPredicates = [
    'http://www.w3.org/2004/02/skos/core#definition', 'http://www.w3.org/ns/prov#definition',
    'http://purl.org/dc/terms/description',
    'http://www.w3.org/2000/01/rdf-schema#comment', 'https://schema.org/description',
    'http://schema.org/description'];

  // Direct SPARQL lookup, used when jsonld-ui-utils fails before reaching its own SPARQL
  // fallback (jsonld-ui-utils <= 0.4.4 aborts a lookup when the IRI returns JSON-LD).
  function pick(bindings, predicates) {{
    var langs = (navigator.languages || []).map(function (l) {{ return l.split('-')[0]; }});
    var best = null, bestRank = Infinity;
    bindings.forEach(function (b) {{
      var p = predicates.indexOf(b.p.value);
      if (p < 0) return;
      var lang = b.o['xml:lang'] || '';
      var li = langs.indexOf(lang.split('-')[0]);
      var rank = p * 100 + (li >= 0 ? li : lang === '' ? 50 : lang === 'en' ? 60 : 70);
      if (rank < bestRank) {{ best = b.o.value; bestRank = rank; }}
    }});
    return best;
  }}
  function sparqlLookup(uri) {{
    var preds = labelPredicates.concat(definitionPredicates).map(function (p) {{ return '<' + p + '>'; }});
    var query = 'SELECT ?p ?o WHERE {{ <' + uri + '> ?p ?o . FILTER(?p IN (' + preds.join(', ') + ')) }}';
    return resolver.sparqlEndpoints.reduce(function (prev, endpoint) {{
      return prev.then(function (found) {{
        if (found) return found;
        return fetch(endpoint, {{
          method: 'POST',
          headers: {{'Content-Type': 'application/x-www-form-urlencoded',
                     'Accept': 'application/sparql-results+json'}},
          body: new URLSearchParams({{query: query}}).toString()
        }}).then(function (r) {{ return r.ok ? r.json() : null; }}).then(function (data) {{
          var bindings = data && data.results ? data.results.bindings : [];
          var label = pick(bindings, labelPredicates);
          return label ? {{uri: uri, label: label, description: pick(bindings, definitionPredicates)}} : null;
        }}).catch(function () {{ return null; }});
      }});
    }}, Promise.resolve(null)).then(function (found) {{
      if (!found) throw new Error('No label data found for <' + uri + '>');
      return found;
    }});
  }}

  function lookup(uri) {{
    var viaLibrary = typeof jsonldUIUtils !== 'undefined'
      ? jsonldUIUtils.fetchResource(uri, {{
          labelPredicates: labelPredicates,
          descriptionPredicates: definitionPredicates,
          fallbackSparqlEndpoints: resolver.sparqlEndpoints,
          fallbackRainbowInstances: resolver.rainbowInstances
        }})
      : Promise.reject(new Error('jsonld-ui-utils not loaded'));
    return viaLibrary.catch(function (e) {{
      if (resolver.sparqlEndpoints.length) return sparqlLookup(uri);
      throw e;
    }});
  }}

  var byUri = {{}};
  Array.prototype.forEach.call(document.querySelectorAll('[data-ld-uri]'), function (el) {{
    var uri = el.getAttribute('data-ld-uri');
    if (/^https?:\\/\\/([^/]*\\.)?example\\.(org|com|net)([/:#?]|$)/.test(uri)) return;
    (byUri[uri] = byUri[uri] || []).push(el);
  }});
  var uris = Object.keys(byUri), resolved = 0, pending = uris.length;
  if (!pending) {{ status.textContent = 'nothing left to look up'; return; }}
  uris.forEach(function (uri) {{
    byUri[uri].forEach(function (el) {{ el.classList.add('resource-loading'); }});
    lookup(uri).then(function (data) {{
      resolved++;
      byUri[uri].forEach(function (el) {{
        if (data.label && el.getAttribute('data-has-label') !== 'true') el.textContent = data.label;
        if (data.description && el.getAttribute('data-has-definition') !== 'true') el.title = data.description;
        el.classList.add('resource-resolved');
      }});
    }}).catch(function () {{
      byUri[uri].forEach(function (el) {{ el.classList.add('resource-error'); }});
    }}).then(function () {{
      byUri[uri].forEach(function (el) {{ el.classList.remove('resource-loading'); }});
      if (--pending === 0) status.textContent = resolved + ' of ' + uris.length + ' more terms resolved';
    }});
  }});
}})();
</script>
</body>
</html>
'''


def render(turtle, resolver=None, jsonld_ui_utils_url=None, jsonld_js_url=None, rdf_format='turtle',
           resolve=True):
    """Render the activities of an RDF document as an HTML page.

    With resolve=True, labels and definitions missing from the graph are looked up with the
    resolver while the page is generated.
    """
    if isinstance(turtle, bytes):
        turtle = turtle.decode('utf-8')
    settings = normalize_resolver(resolver)
    pg = ProvGraph(Graph().parse(data=turtle, format=rdf_format), settings['language'])
    resolved = {}
    if resolve:
        missing = [n for n in pg.referenced_nodes()
                   if is_resolvable(n) and not (pg.label(n) and pg.definition(n))]
        resolved = LabelResolver(settings).resolve(missing)
    return Renderer(pg, resolved).page(settings,
                                       jsonld_ui_utils_url or DEFAULT_JSONLD_UI_UTILS_URL,
                                       jsonld_js_url or DEFAULT_JSONLD_JS_URL)


def _setting(metadata, key):
    if metadata is None:
        return None
    if isinstance(metadata, dict):
        return metadata.get(key)
    return getattr(metadata, key, None)


if globals().get('input_data') is not None:
    # Running as a bblocks-postprocess "python" transform
    _metadata = _setting(globals().get('transform_metadata'), 'metadata')
    output_data = render(
        input_data,
        resolver=_setting(_metadata, 'resolver'),
        jsonld_ui_utils_url=_setting(_metadata, 'jsonldUiUtilsUrl'),
        jsonld_js_url=_setting(_metadata, 'jsonldJsUrl'),
    )
elif __name__ == '__main__':
    import argparse
    import sys

    parser = argparse.ArgumentParser(description='Render the activities of a PROV graph as HTML.')
    parser.add_argument('input', help='RDF file (Turtle by default)')
    parser.add_argument('-o', '--output', help='HTML file to write (default: stdout)')
    parser.add_argument('-f', '--format', default='turtle', help='rdflib input format (default: turtle)')
    parser.add_argument('--sparql-endpoint', action='append', default=[],
                        help='SPARQL endpoint for labels and definitions (repeatable)')
    parser.add_argument('--rainbow-instance', action='append', default=[],
                        help='RAINBOW proxy for labels and definitions (repeatable)')
    parser.add_argument('--no-dereference', action='store_true',
                        help='do not dereference IRIs while generating the page')
    parser.add_argument('--offline', action='store_true',
                        help='no lookups while generating the page (the browser still looks them up)')
    parser.add_argument('--language', default='en', help='preferred label language (default: en)')
    parser.add_argument('--jsonld-ui-utils-url', help='URL of jsonld-ui-utils.min.js')
    args = parser.parse_args()

    with open(args.input, encoding='utf-8') as f:
        result = render(f.read(), rdf_format=args.format, resolve=not args.offline,
                        resolver={'sparqlEndpoints': args.sparql_endpoint,
                                  'rainbowInstances': args.rainbow_instance,
                                  'dereference': not args.no_dereference,
                                  'language': args.language},
                        jsonld_ui_utils_url=args.jsonld_ui_utils_url)
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(result)
    else:
        sys.stdout.write(result)
