import { describe, expect, it, vi } from 'vitest';
import { createLookup, isExampleHost, pickBinding, settingsFromViewerConfig } from '../src/core/resolver.ts';
import { LABEL_PREDICATES } from '../src/core/model.ts';
import { ProvActivityPlugin } from '../src/plugin.ts';
import { GA018, GA020, PROCESSING_RUN } from './fixtures.ts';

const candidate = (content: string | null, type = 'text/turtle') => ({ type, content, url: null, label: 'ttl' });

async function mount(content: string, el = document.createElement('div')) {
  const plugin = new ProvActivityPlugin([candidate(content)], { bblock: null, viewerConfig: null });
  document.body.appendChild(el);
  await plugin.render(el);
  return el.shadowRoot!;
}

describe('plugin wiring', () => {
  it('declares what the host requires', () => {
    expect(ProvActivityPlugin.supportedTypes).toContain('text/turtle');
    expect(ProvActivityPlugin.viewName.trim()).not.toBe('');
  });

  it('does not throw nor match for empty, null-content or invalid candidates', () => {
    for (const cands of [[], [candidate(null)], [candidate('not turtle')], [candidate('<urn:x> a <urn:y> .')]]) {
      expect(new ProvActivityPlugin(cands).matches()).toBe(false);
    }
  });

  it('requires a chain-defining PROV-O predicate, not just a typed activity', () => {
    const P = 'http://www.w3.org/ns/prov#';
    const matches = (ttl: string) => new ProvActivityPlugin([candidate(ttl)]).matches();
    const act = `<urn:a> a <${P}Activity> .`;
    expect(matches(act)).toBe(false);
    // other PROV-O predicates (descriptive, or the generic influence) are not chains
    expect(matches(`${act} <urn:a> <${P}startedAtTime> "2026-01-01T00:00:00Z" ; <${P}wasInfluencedBy> <urn:e> .`)).toBe(false);
    for (const p of ['used', 'wasGeneratedBy', 'wasAssociatedWith', 'wasInformedBy', 'qualifiedUsage',
                     'wasAttributedTo', 'wasDerivedFrom', 'wasRevisionOf', 'actedOnBehalfOf']) {
      expect(matches(`${act} <urn:a> <${P}${p}> <urn:e> .`), p).toBe(true);
    }
    // a chain predicate without any activity found is not enough either
    expect(matches(`<urn:e> <${P}wasAttributedTo> <urn:ag> .`)).toBe(false);
  });

  it('matches Turtle with activities, skipping candidates of other types', () => {
    const p = new ProvActivityPlugin([candidate('{}', 'application/json'), candidate(PROCESSING_RUN)]);
    expect(p.matches()).toBe(true);
  });

  it('renders one card per activity, with in-page links and unresolved references marked', async () => {
    const root = await mount(PROCESSING_RUN);
    const cards = root.querySelectorAll('section.activity');
    expect(cards).toHaveLength(3);
    const [run, reproject, buffer] = Array.from(cards) as HTMLElement[];
    expect(reproject.querySelector('h2')!.textContent).toBe('Reproject green areas');
    expect(buffer.querySelector('h2')!.textContent).toBe('ex:buffer');
    expect(reproject.querySelector('a[href="#activity-3"]')).not.toBeNull();   // next: buffer
    expect(buffer.querySelector('a[href="#activity-2"]')).not.toBeNull();      // previous: reproject
    const badge = reproject.querySelector(`a.type.activity-type[href="${GA018}"]`)!;
    expect(badge.getAttribute('target')).toBe('_blank');
    expect(badge.getAttribute('data-ld-uri')).toBe(GA018);
    expect(run.textContent).toContain('Cool spots workflow');
    expect(reproject.textContent).toContain('GIS analyst');
    expect(root.querySelector('style')!.textContent).toContain('.activity');
  });

  it('scrolls inside the fixed-size box the host provides instead of overflowing it', async () => {
    const el = document.createElement('div');
    el.style.height = '300px';
    await mount(PROCESSING_RUN, el);
    expect(el.style.overflow).toBe('auto');
  });

  it('scrolls to the card on in-page links instead of changing the hash', async () => {
    const root = await mount(PROCESSING_RUN);
    const scroll = vi.fn();
    (root.querySelector('#activity-3') as HTMLElement).scrollIntoView = scroll;
    (root.querySelector('a[href="#activity-3"]') as HTMLElement).click();
    expect(scroll).toHaveBeenCalled();
    expect(root.querySelector('#activity-3')!.classList.contains('highlight')).toBe(true);
    expect(location.hash).toBe('');
  });
});

describe('label resolution', () => {
  it('fills in labels and definitions missing from the graph', async () => {
    const root = await mount(PROCESSING_RUN);
    const { renderModel } = await import('../src/render.ts');
    const { buildModel } = await import('../src/core/model.ts');
    const box = document.createElement('div');
    const rendered = renderModel(buildModel(PROCESSING_RUN), box);
    const lookup = vi.fn(async (uri: string) =>
      uri === GA018 ? { label: 'Reproject', definition: 'Reproject data from one CRS to another.' } : null);
    const stats = await rendered.resolve(lookup);
    const badge = box.querySelector(`a.type[href="${GA018}"]`)!;
    expect(badge.textContent).toBe('Reproject');
    expect(badge.getAttribute('title')).toBe('Reproject data from one CRS to another.');
    expect(badge.classList.contains('resource-resolved')).toBe(true);
    const unresolved = box.querySelector(`a.type[href="${GA020}"]`)!;
    expect(unresolved.textContent).toBe('ospd:GA020');
    expect(unresolved.classList.contains('resource-error')).toBe(true);
    expect(stats.resolved).toBe(1);
    expect(root).toBeTruthy();
  });

  it('never looks up IRIs on example hosts', async () => {
    const { renderModel } = await import('../src/render.ts');
    const { buildModel } = await import('../src/core/model.ts');
    const box = document.createElement('div');
    const lookup = vi.fn(async (_uri: string) => null);
    await renderModel(buildModel(PROCESSING_RUN), box).resolve(lookup);
    expect(lookup.mock.calls.map(c => c[0]).filter(isExampleHost)).toEqual([]);
  });
});

describe('resolver', () => {
  const settings = { sparqlEndpoints: ['https://example.net/sparql'], rainbowInstances: [], languages: ['en'] };
  const bindings = [
    { p: { value: LABEL_PREDICATES[0] }, o: { value: 'Reprojeter', 'xml:lang': 'fr' } },
    { p: { value: LABEL_PREDICATES[0] }, o: { value: 'Reproject', 'xml:lang': 'en' } },
    { p: { value: 'http://www.w3.org/2004/02/skos/core#definition' }, o: { value: 'Reproject data.' } },
  ];

  it('prefers the first predicate, then the preferred language', () => {
    expect(pickBinding(bindings, LABEL_PREDICATES, ['en'])).toBe('Reproject');
    expect(pickBinding(bindings, LABEL_PREDICATES, ['fr-FR'])).toBe('Reprojeter');
  });

  it('falls back to a direct SPARQL query when jsonld-ui-utils fails', async () => {
    const fetchResource = vi.fn().mockRejectedValue(new Error('aborted on JSON-LD'));
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ results: { bindings } }) });
    const lookup = createLookup(settings, { fetchResource, fetch: fetchMock as never });
    expect(await lookup(GA018)).toEqual({ label: 'Reproject', definition: 'Reproject data.' });
    await lookup(GA018); // cached
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('https://example.net/sparql');
  });

  it('uses the library result when it succeeds, and skips example hosts', async () => {
    const fetchResource = vi.fn().mockResolvedValue({ uri: GA018, label: 'Reproject', description: 'D' });
    const lookup = createLookup(settings, { fetchResource, fetch: vi.fn() as never });
    expect(await lookup(GA018)).toEqual({ label: 'Reproject', definition: 'D' });
    expect(await lookup('https://example.org/run/buffer')).toBeNull();
    expect(fetchResource).toHaveBeenCalledTimes(1);
  });

  it('reads endpoints from the viewer config', () => {
    const s = settingsFromViewerConfig({ bblocksFallbackSparqlEndpoints: 'https://a/q',
                                         bblocksFallbackRainbowInstances: ['https://r/1'] },
                                       { sparqlEndpoints: ['https://b/q'] });
    expect(s.sparqlEndpoints).toEqual(['https://b/q', 'https://a/q']);
    expect(s.rainbowInstances).toEqual(['https://r/1']);
  });
});
