// Core: looks up labels and definitions of IRIs missing from the graph, in the browser.
// No DOM. Network access goes through injectable functions so it can be tested offline.

import { DEFINITION_PREDICATES, LABEL_PREDICATES } from './model.ts';

export interface ResolverSettings {
  /** SPARQL query endpoints holding labels and definitions (e.g. a vocabulary register's triplestore) */
  sparqlEndpoints: string[];
  /** RAINBOW proxy base URLs */
  rainbowInstances: string[];
  /** Preferred language; defaults to the browser's languages */
  languages?: string[];
}

export interface Resolved {
  label: string | null;
  definition: string | null;
}

export type Lookup = (uri: string) => Promise<Resolved | null>;

type FetchResource = (uri: string, options: Record<string, unknown>) =>
  Promise<{ uri: string; label: string | null; description?: string | null }>;

export interface ResolverDeps {
  /** jsonld-ui-utils' fetchResource; loaded lazily from the library when omitted */
  fetchResource?: FetchResource;
  fetch?: typeof fetch;
}

const asArray = (v: unknown): string[] =>
  v == null || v === '' ? [] : (Array.isArray(v) ? v : [v]).filter((x): x is string => typeof x === 'string');

/** Resolver settings from the viewer's runtime config (context.viewerConfig). */
export function settingsFromViewerConfig(viewerConfig: Record<string, unknown> | null | undefined,
                                         extra: Partial<ResolverSettings> = {}): ResolverSettings {
  return {
    sparqlEndpoints: [...new Set([...asArray(extra.sparqlEndpoints),
                                  ...asArray(viewerConfig?.bblocksFallbackSparqlEndpoints)])],
    rainbowInstances: [...new Set([...asArray(extra.rainbowInstances),
                                   ...asArray(viewerConfig?.bblocksFallbackRainbowInstances)])],
    languages: extra.languages,
  };
}

/** IRIs on hosts reserved for examples (RFC 2606) are never looked up. */
export function isExampleHost(uri: string): boolean {
  return /^https?:\/\/([^/]*\.)?example\.(org|com|net)([/:#?]|$)/.test(uri);
}

interface Binding { p: { value: string }; o: { value: string; 'xml:lang'?: string } }

/** Best value among SPARQL result bindings: first predicate in order, then preferred language. */
export function pickBinding(bindings: Binding[], predicates: string[], languages: string[]): string | null {
  const langs = languages.map(l => l.split('-')[0]);
  let best: string | null = null, bestRank = Infinity;
  for (const b of bindings) {
    const p = predicates.indexOf(b.p.value);
    if (p < 0) continue;
    const lang = b.o['xml:lang'] || '';
    const li = langs.indexOf(lang.split('-')[0]);
    const rank = p * 100 + (li >= 0 ? li : lang === '' ? 50 : lang === 'en' ? 60 : 70);
    if (rank < bestRank) { best = b.o.value; bestRank = rank; }
  }
  return best;
}

/**
 * Creates a cached lookup: jsonld-ui-utils first (direct dereferencing, then its own RAINBOW and
 * SPARQL fallbacks), then a direct SPARQL query when the library fails -- jsonld-ui-utils up to
 * 0.4.4 aborts a lookup when an IRI dereferences to JSON-LD, before reaching its SPARQL fallback.
 */
export function createLookup(settings: ResolverSettings, deps: ResolverDeps = {}): Lookup {
  const cache = new Map<string, Promise<Resolved | null>>();
  const doFetch = deps.fetch ?? ((...a: Parameters<typeof fetch>) => fetch(...a));
  const languages = settings.languages ?? (typeof navigator !== 'undefined' ? [...navigator.languages] : ['en']);

  const viaLibrary = async (uri: string): Promise<Resolved | null> => {
    let fetchResource = deps.fetchResource;
    if (!fetchResource) {
      const mod: any = await import('@opengeospatial/jsonld-ui-utils');
      fetchResource = (mod.default ?? mod).fetchResource as FetchResource;
    }
    const data = await fetchResource(uri, {
      labelPredicates: LABEL_PREDICATES,
      descriptionPredicates: DEFINITION_PREDICATES,
      fallbackSparqlEndpoints: settings.sparqlEndpoints,
      fallbackRainbowInstances: settings.rainbowInstances,
    });
    return data.label ? { label: data.label, definition: data.description ?? null } : null;
  };

  const viaSparql = async (uri: string): Promise<Resolved | null> => {
    const preds = [...LABEL_PREDICATES, ...DEFINITION_PREDICATES].map(p => `<${p}>`).join(', ');
    const query = `SELECT ?p ?o WHERE { <${uri}> ?p ?o . FILTER(?p IN (${preds})) }`;
    for (const endpoint of settings.sparqlEndpoints) {
      try {
        const r = await doFetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/sparql-results+json' },
          body: new URLSearchParams({ query }).toString(),
        });
        if (!r.ok) continue;
        const bindings: Binding[] = (await r.json())?.results?.bindings ?? [];
        const label = pickBinding(bindings, LABEL_PREDICATES, languages);
        if (label) return { label, definition: pickBinding(bindings, DEFINITION_PREDICATES, languages) };
      } catch { /* try the next endpoint */ }
    }
    return null;
  };

  const resolve = async (uri: string): Promise<Resolved | null> => {
    if (isExampleHost(uri)) return null;
    try {
      const found = await viaLibrary(uri);
      if (found) return found;
    } catch { /* fall through to SPARQL */ }
    return viaSparql(uri);
  };

  return (uri) => {
    if (!cache.has(uri)) cache.set(uri, resolve(uri));
    return cache.get(uri)!;
  };
}
