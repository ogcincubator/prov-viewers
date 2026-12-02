# PROV activities view plugin

A [bblocks-viewer](https://github.com/opengeospatial/bblocks-viewer) view plugin (see the
[view plugin docs](https://github.com/opengeospatial/bblocks-viewer-plugin-types)) that shows the
activities of a PROV graph, like `../transforms/prov-activity-summary.py` does as a transform. It
matches `text/turtle` candidates (example snippets, transform outputs) that use at least one
chain-defining PROV-O predicate (`used`, `wasGeneratedBy`, `wasDerivedFrom`, `wasAttributedTo`,
`wasInformedBy`, `wasAssociatedWith`, `actedOnBehalfOf`, their sub-properties and qualified forms;
see `CHAIN_PREDICATES` in `src/core/model.ts`) and contain a PROV activity, since it is meant for
provenance chains.

## Layout

| File | Role | DOM / network |
|---|---|---|
| `src/core/model.ts` | Turtle → `ProvModel`: plain, JSON-serializable data. Port of `ProvGraph` in the Python script | none |
| `src/core/resolver.ts` | Label and definition lookups (jsonld-ui-utils, then a direct SPARQL query), cached; settings from the viewer config | `fetch`, injectable |
| `src/render.ts` | `ProvModel` → DOM; fills in looked-up labels | DOM |
| `src/plugin.ts` | Adapts the above to the view plugin interface (shadow root, CSS, `matches()`) | DOM |
| `src/index.ts` | Entry of the bundle: exports `ProvActivityPlugin` | |

`core/` can be reused outside the viewer (a CLI, another plugin) or compared with the Python
implementation: `buildModel(turtle)` is the thing to diff.

## Differences from the transform

- Labels and definitions are only looked up in the browser (no build-time resolver, no
  `budget`/`timeout`/`dereference` settings). Endpoints come from the viewer config.
- CURIEs use the prefixes declared in the Turtle only (rdflib also knows its own defaults).
- Ties in the activity order are broken by the graph's label or ID; the transform also considers
  resolved labels.
- In-page links scroll to the card instead of changing the URL hash, since the viewer routes on it.

## Develop

```bash
npm install
npm test            # vitest, on ../examples
npm run typecheck
npm run build       # -> dist/index.js (+ chunks: deploy the whole dist/)
```

Serve `dist/` from any static server and add it to a local viewer's `view-plugins` to try it
(keep the browser devtools console open: errors from async code only show up there).

`.github/workflows/publish-plugin-dist.yml` publishes `dist/` to the `dist` branch on every push to
`main` that touches `plugin/`, so it is available from
`https://cdn.jsdelivr.net/gh/ogcincubator/prov-viewers@dist/index.js`.
