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
under (`prov:Activity`, `prov:Entity`, `prov:Agent`). Each type is a link to its IRI. In the
browser, the page retrieves each type's label and description (shown on hover) with the OGC
[jsonld-ui-utils](https://github.com/ogcincubator/jsonld-ui-utils) library: it dereferences the
type IRI, then tries the configured resolvers.

### Resolver

The resolver is a parameter, with these optional keys:

| Key | Meaning |
|---|---|
| `sparqlEndpoints` | SPARQL query endpoint(s) holding the type definitions (e.g. a vocabulary register's triplestore) |
| `rainbowInstances` | [RAINBOW](https://github.com/ogcincubator/rainbow) proxy base URL(s) |

> jsonld-ui-utils up to 0.4.4 aborts a lookup when a type IRI dereferences to JSON-LD, before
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
(default `turtle`).

## Tests

```bash
pip install rdflib pytest
python -m pytest tests
```

## License

[Apache 2.0](LICENSE)
