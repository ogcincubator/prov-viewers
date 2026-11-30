"""HTML summary of the activities in a PROV graph.

Reads RDF (Turtle) and writes a standalone HTML page with one card per activity:

  - the activity's label (or its ID, when it has no label) and its set of activity types
  - the associated agents, each with its label (or ID) and its set of agent types
  - the entities used and generated, each with its label (or ID) and its set of entity types
  - the previous and next activities

A node's types are its prov:type values plus its rdf:type values, leaving out the PROV base
class it is listed under (prov:Activity, prov:Entity, prov:Agent). Each type IRI is a link,
and in the browser its label and description (shown on hover) are retrieved with the OGC
jsonld-ui-utils library (https://github.com/ogcincubator/jsonld-ui-utils), using the
configured resolver.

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

from rdflib import BNode, Graph, Literal, URIRef
from rdflib.namespace import DCTERMS, FOAF, RDF, RDFS, SKOS, Namespace

PROV = Namespace('http://www.w3.org/ns/prov#')
SDO = Namespace('https://schema.org/')
SDO_HTTP = Namespace('http://schema.org/')

LABEL_PREDICATES = [SKOS.prefLabel, DCTERMS.title, SDO.name, SDO_HTTP.name, FOAF.name, RDFS.label]
DESCRIPTION_PREDICATES = [SKOS.definition, DCTERMS.description, RDFS.comment,
                          SDO.description, SDO_HTTP.description]

DEFAULT_JSONLD_UI_UTILS_URL = \
    'https://cdn.jsdelivr.net/npm/@opengeospatial/jsonld-ui-utils@0.4/dist/jsonld-ui-utils.min.js'
# jsonld.js is a peer dependency of jsonld-ui-utils, needed to read JSON-LD responses
DEFAULT_JSONLD_JS_URL = 'https://cdn.jsdelivr.net/npm/jsonld@8/dist/jsonld.min.js'


def normalize_resolver(resolver):
    """Resolver settings as a plain dict with list values.

    Keys (all optional):
      sparqlEndpoints   - SPARQL query endpoints; each is asked ``DESCRIBE <type IRI>``
      rainbowInstances  - RAINBOW proxy base URLs; each is asked ``?uri=<type IRI>``
    """
    resolver = dict(resolver or {})

    def as_list(value):
        if not value:
            return []
        return [value] if isinstance(value, str) else list(value)

    return {
        'sparqlEndpoints': as_list(resolver.get('sparqlEndpoints') or resolver.get('sparqlEndpoint')),
        'rainbowInstances': as_list(resolver.get('rainbowInstances') or resolver.get('rainbowInstance')),
    }


class ProvGraph:

    def __init__(self, g: Graph):
        self.g = g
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

    def first_literal(self, node, predicates):
        for p in predicates:
            for o in self.g.objects(node, p):
                if isinstance(o, Literal):
                    return str(o)
        return None

    def label(self, node):
        return self.first_literal(node, LABEL_PREDICATES)

    def description(self, node):
        return self.first_literal(node, DESCRIPTION_PREDICATES)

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

    def display_name(self, node):
        return self.label(node) or self.node_id(node)

    def sort_key(self, node):
        return self.display_name(node).lower()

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

    def ordered_activities(self):
        """Activities in workflow order: each after its previous activities where possible."""
        def key(a):
            started = next(iter(self.objects(a, PROV.startedAtTime)), None)
            return bool(self.previous(a)), str(started or ''), self.sort_key(a)

        remaining = sorted(self.activities, key=key)
        ordered, placed = [], set()
        while remaining:
            ready = [a for a in remaining if self.previous(a) <= placed
                     or not (self.previous(a) & set(remaining))]
            nxt = ready[0] if ready else remaining[0]  # break cycles
            ordered.append(nxt)
            placed.add(nxt)
            remaining.remove(nxt)
        return ordered


class Renderer:

    def __init__(self, pg: ProvGraph):
        self.pg = pg
        self.ordered = pg.ordered_activities()
        self.anchors = {a: f'activity-{i + 1}' for i, a in enumerate(self.ordered)}

    def instance(self, node, css='instance'):
        """A node's label, or its ID; links to its card when it is an activity on this page."""
        pg = self.pg
        if isinstance(node, Literal):
            return f'<span class="{css} literal">{html.escape(str(node))}</span>'
        title = pg.description(node) or (str(node) if isinstance(node, URIRef) else None)
        attrs = f' title="{html.escape(title)}"' if title else ''
        text = html.escape(pg.display_name(node))
        if node in self.anchors:
            text = f'<a href="#{self.anchors[node]}">{text}</a>'
        return f'<span class="{css}"{attrs}>{text}</span>'

    def type_badge(self, t, css):
        """A type: a link to its IRI, resolved for a label and description in the browser."""
        pg = self.pg
        if isinstance(t, Literal):
            return f'<span class="type {css} literal">{html.escape(str(t))}</span>'
        if not isinstance(t, URIRef):
            return ''
        label = pg.label(t)
        description = pg.description(t)
        uri = html.escape(str(t))
        return (f'<a class="type {css}{" has-local-label" if label else ""}" href="{uri}" target="_blank"'
                f' rel="noopener" data-type-uri="{uri}" title="{html.escape(description or str(t))}">'
                f'{html.escape(label or pg.node_id(t))}</a>')

    def types(self, node, base_class, css):
        badges = ''.join(self.type_badge(t, css) for t in self.pg.types(node, base_class))
        return f'<span class="types">{badges}</span>' if badges else ''

    def item_list(self, nodes, base_class, css, empty='none recorded', extra=None):
        nodes = sorted(nodes, key=self.pg.sort_key)
        if not nodes:
            return f'<span class="none">{empty}</span>'
        items = []
        for n in nodes:
            items.append(f'<li>{self.instance(n)} {self.types(n, base_class, css)}'
                         f'{extra(n) if extra else ""}</li>')
        return '<ul>' + ''.join(items) + '</ul>'

    def activity_card(self, a):
        pg = self.pg
        times = [f'{label} {html.escape(str(v))}'
                 for label, p in (('started', PROV.startedAtTime), ('ended', PROV.endedAtTime))
                 for v in pg.objects(a, p)]
        agents = pg.agents(a)

        def agent_extra(ag):
            roles, plans = agents[ag]
            parts = []
            if roles:
                parts.append('as ' + ', '.join(self.instance(r) for r in sorted(roles, key=pg.sort_key)))
            if plans:
                parts.append('following ' + ', '.join(self.instance(p) for p in sorted(plans, key=pg.sort_key)))
            if behalf := pg.on_behalf_of(ag):
                parts.append('on behalf of ' + ', '.join(self.instance(o) for o in sorted(behalf, key=pg.sort_key)))
            return f' <span class="qualifier">{"; ".join(parts)}</span>' if parts else ''

        types = self.types(a, PROV.Activity, 'activity-type') or \
            '<span class="types"><span class="type activity-type untyped">no activity type</span></span>'
        return f'''
  <section class="activity" id="{self.anchors[a]}">
    <h2>{self.instance(a, 'instance activity-name')}</h2>
    {types}
    {f'<p class="times">{" · ".join(times)}</p>' if times else ''}
    <dl>
      <dt>Agents</dt><dd>{self.item_list(agents, PROV.Agent, 'agent-type', extra=agent_extra)}</dd>
      <dt>Used</dt><dd>{self.item_list(pg.used(a), PROV.Entity, 'entity-type')}</dd>
      <dt>Generated</dt><dd>{self.item_list(pg.generated(a), PROV.Entity, 'entity-type')}</dd>
      <dt>Previous activities</dt><dd>{self.item_list(pg.previous(a), PROV.Activity, 'activity-type', 'none')}</dd>
      <dt>Next activities</dt><dd>{self.item_list(pg.following(a), PROV.Activity, 'activity-type', 'none')}</dd>
    </dl>
  </section>'''

    def page(self, resolver, jsonld_ui_utils_url, jsonld_js_url):
        n = len(self.ordered)
        cards = ''.join(self.activity_card(a) for a in self.ordered) or \
            '<p class="none">This graph contains no PROV activities.</p>'
        return PAGE_TEMPLATE.format(
            count=f'{n} activit{"y" if n == 1 else "ies"}',
            cards=cards,
            jsonld_js_url=html.escape(jsonld_js_url),
            jsonld_ui_utils_url=html.escape(jsonld_ui_utils_url),
            resolver_json=json.dumps(resolver).replace('</', '<\\/'),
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
  h2 a {{ color: inherit; text-decoration: none; }}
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
  .type.resource-loading {{ opacity: .6; }}
  .times {{ color: var(--muted); font-size: .85rem; margin: .4rem 0; }}
  dl {{ display: grid; grid-template-columns: 11rem 1fr; gap: .35rem 1rem; margin: .6rem 0 0; }}
  dt {{ font-weight: 600; color: #333; }}
  dd {{ margin: 0; }}
  dd ul {{ margin: 0; padding-left: 1.1rem; }}
  dd li {{ margin-bottom: .2rem; }}
  .instance a {{ color: var(--activity); }}
  .none {{ color: var(--muted); font-style: italic; }}
  .qualifier {{ color: var(--muted); font-size: .9rem; }}
  [title] {{ cursor: help; }}
  footer {{ color: var(--muted); font-size: .8rem; margin-top: 2rem; }}
  @media (max-width: 40rem) {{ dl {{ grid-template-columns: 1fr; }} }}
</style>
</head>
<body>
<h1>Provenance activities</h1>
<p class="summary">{count}, in workflow order. Types link to their definitions; hover over a type
  for its description.</p>
{cards}
<footer>Type labels and descriptions are retrieved with
  <a href="https://github.com/ogcincubator/jsonld-ui-utils">jsonld-ui-utils</a>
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
  var descriptionPredicates = [
    'http://www.w3.org/2004/02/skos/core#definition', 'http://purl.org/dc/terms/description',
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
    var preds = labelPredicates.concat(descriptionPredicates).map(function (p) {{ return '<' + p + '>'; }});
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
          return label ? {{uri: uri, label: label, description: pick(bindings, descriptionPredicates)}} : null;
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
  Array.prototype.forEach.call(document.querySelectorAll('[data-type-uri]'), function (el) {{
    var uri = el.getAttribute('data-type-uri');
    if (!/^https?:\\/\\//.test(uri)) return;
    (byUri[uri] = byUri[uri] || []).push(el);
  }});
  var uris = Object.keys(byUri), resolved = 0, pending = uris.length;
  if (!pending) {{ status.textContent = 'no linked types'; return; }}
  uris.forEach(function (uri) {{
    byUri[uri].forEach(function (el) {{ el.classList.add('resource-loading'); }});
    lookup(uri).then(function (data) {{
      resolved++;
      byUri[uri].forEach(function (el) {{
        if (data.label && !el.classList.contains('has-local-label')) el.textContent = data.label;
        if (data.description) el.title = data.description;
        el.classList.add('resource-resolved');
      }});
    }}).catch(function () {{
      byUri[uri].forEach(function (el) {{ el.classList.add('resource-error'); }});
    }}).then(function () {{
      byUri[uri].forEach(function (el) {{ el.classList.remove('resource-loading'); }});
      if (--pending === 0) status.textContent = resolved + ' of ' + uris.length + ' types resolved';
    }});
  }});
}})();
</script>
</body>
</html>
'''


def render(turtle, resolver=None, jsonld_ui_utils_url=None, jsonld_js_url=None, rdf_format='turtle'):
    """Render the activities of an RDF document as an HTML page."""
    if isinstance(turtle, bytes):
        turtle = turtle.decode('utf-8')
    g = Graph().parse(data=turtle, format=rdf_format)
    return Renderer(ProvGraph(g)).page(normalize_resolver(resolver),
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
                        help='SPARQL endpoint for type labels and descriptions (repeatable)')
    parser.add_argument('--rainbow-instance', action='append', default=[],
                        help='RAINBOW proxy for type labels and descriptions (repeatable)')
    parser.add_argument('--jsonld-ui-utils-url', help='URL of jsonld-ui-utils.min.js')
    args = parser.parse_args()

    with open(args.input, encoding='utf-8') as f:
        result = render(f.read(), rdf_format=args.format,
                        resolver={'sparqlEndpoints': args.sparql_endpoint,
                                  'rainbowInstances': args.rainbow_instance},
                        jsonld_ui_utils_url=args.jsonld_ui_utils_url)
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(result)
    else:
        sys.stdout.write(result)
