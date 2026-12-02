# prov-viewers

Viewers for [W3C PROV](https://www.w3.org/TR/prov-o/) provenance graphs, usable as
[OGC Blocks](https://opengeospatial.github.io/bblocks/) transforms or from the command line.

## Activity summary (`transforms/prov-activity-summary.py`)

Renders the activities in a PROV graph (Turtle) as a standalone HTML page, in workflow order. Each
activity card shows:

- the activity's **label**, or its **ID** when it has none, and its **set of activity types**;
- the **agents** associated with it, each with its label (or ID), its agent types, and the role,
  plan and "on behalf of" agents from qualified associations and delegations;
- the **entities used** and **generated**, each with its label (or ID) and its entity types;
- the **previous** and **next** activities, linked to their cards. An activity is previous when
  this activity `prov:wasInformedBy` it, or used an entity it generated.

A node's types are its `prov:type` and `rdf:type` values, without the PROV base class it is listed
under (`prov:Activity`, `prov:Entity`, `prov:Agent`).

Every resolvable reference (an `http(s)` IRI: types, and activities, entities, agents, roles and
plans) is shown by its **label**, with its **definition** as hover text, and **links to the IRI in a
new tab**. References to activities on the page link to their card instead. Labels and definitions
come, in order of preference, from:

1. **the input graph** itself;
2. **the resolver, while the page is generated**: the configured SPARQL endpoints (one query for all
   the page's IRIs), then dereferencing each remaining IRI with content negotiation for RDF, then
   any RAINBOW proxies. The results are written into the HTML, so labels and definitions show even
   where the page's scripts do not run;
3. **the browser**, for anything still missing, using the OGC
   [jsonld-ui-utils](https://github.com/ogcincubator/jsonld-ui-utils) library with the same resolver.

Labels are taken from `skos:prefLabel`, `dcterms:title`, `schema:name`, `foaf:name` or
`rdfs:label`; definitions from `skos:definition`, `prov:definition`, `dcterms:description`,
`rdfs:comment` or `schema:description`. IRIs on the example hosts (`example.org`, `.com`, `.net`)
are never looked up. Without a label, a reference shows its ID (a CURIE when the input declares
the prefix); without a definition, its hover text is the IRI.

### Resolver

The resolver is a parameter, with these optional keys:

| Key | Default | Meaning |
|---|---|---|
| `sparqlEndpoints` | none | SPARQL query endpoint(s) holding labels and definitions (e.g. a vocabulary register's triplestore) |
| `rainbowInstances` | none | [RAINBOW](https://github.com/ogcincubator/rainbow) proxy base URL(s) |
| `dereference` | `true` | Dereference IRIs while generating the page |
| `language` | `en` | Preferred language for labels and definitions |
| `timeout` | `5` | Seconds per request while generating the page |
| `budget` | `60` | Total seconds for lookups while generating the page; anything left is looked up in the browser |

> jsonld-ui-utils up to 0.4.4 aborts a lookup when an IRI dereferences to JSON-LD, before
> reaching its SPARQL fallback. Until a release fixes this, the page queries the configured SPARQL
> endpoints itself when the library's lookup fails.

### As an OGC Blocks transform

Reference the script by URL in a block's `transforms.yaml`. It takes the uplifted Turtle of each
example, so it runs once per example; set the resolver in `metadata`:

```yaml
transforms:
  - id: prov-activity-summary
    description: HTML summary of the PROV activities in each example.
    type: python
    inputs:
      mediaTypes:
        - text/turtle
    outputs:
      mediaTypes:
        - mimeType: text/html
          defaultExtension: html
    ref: https://raw.githubusercontent.com/ogcincubator/prov-viewers/main/transforms/prov-activity-summary.py
    metadata:
      dependencies:
        pip: rdflib
      resolver:
        sparqlEndpoints:
          - https://defs-hosted.opengis.net/fuseki-ospd/query
```

Other `metadata` keys: `jsonldUiUtilsUrl` and `jsonldJsUrl` override the URLs the page loads
jsonld-ui-utils and jsonld.js from.

### From the command line

```bash
pip install rdflib
python transforms/prov-activity-summary.py examples/processing-run.ttl -o summary.html \
    --sparql-endpoint https://defs-hosted.opengis.net/fuseki-ospd/query
```

`--sparql-endpoint` and `--rainbow-instance` can be repeated; `-f` sets the rdflib input format
(default `turtle`); `--language` sets the preferred label language. `--no-dereference` skips
dereferencing IRIs, and `--offline` skips all lookups while generating the page (the browser still
looks them up).

## Viewer plugin (`plugin/`)

The same summary as an [OGC Blocks viewer](https://github.com/opengeospatial/bblocks-viewer) view
plugin: a "PROV activities" tab on any Turtle example snippet or transform output that contains PROV
activities. It draws the cards straight into the viewer (no iframe) and looks up missing labels and
definitions in the browser. It is independent of the transform, which stays as it is: use the
transform for static HTML (labels resolved when the page is generated), the plugin for the viewer.

Declare it in a register's `bblocks-config.yaml`:

```yaml
viewer:
  view-plugins:
    - url: https://cdn.jsdelivr.net/gh/ogcincubator/prov-viewers@dist/index.js
      export: ProvActivityPlugin
```

Label lookups use the viewer's own fallback endpoints (`bblocksFallbackSparqlEndpoints` and
`bblocksFallbackRainbowInstances` in its runtime config), after trying to dereference each IRI.
See [plugin/README.md](plugin/README.md) for how it is built and how it relates to the transform.

## Tests

```bash
pip install rdflib pytest
python -m pytest tests          # transform

cd plugin && npm install && npm test   # viewer plugin
```

Both read the fixtures in `examples/`.

## License

[Apache 2.0](LICENSE)
