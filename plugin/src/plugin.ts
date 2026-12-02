// Wiring: adapts the core and the view to the bblocks-viewer view plugin interface.
// See https://github.com/ogcincubator/bblocks-viewer-plugin-types

import type { ViewPluginCandidate, ViewPluginContext, ViewPluginInstance } from '@ogc/bblocks-viewer-plugin-types';
import { loadGraph } from './core/model.ts';
import type { ProvModel } from './core/model.ts';
import { createLookup, settingsFromViewerConfig } from './core/resolver.ts';
import { renderModel } from './render.ts';
import css from './styles.css?raw';

const TURTLE_TYPES = ['text/turtle', 'text/anot+turtle'];

export class ProvActivityPlugin implements ViewPluginInstance {
  static supportedTypes = TURTLE_TYPES;
  static viewName = 'PROV activities';
  static icon = 'mdi-timeline-text-outline';

  private model: ProvModel | null = null;

  // The constructor must not throw on empty or null-content candidates: content may not be
  // resolved yet. Unparseable Turtle just means no match.
  constructor(candidates: ViewPluginCandidate[], private context: ViewPluginContext = {} as ViewPluginContext) {
    for (const c of candidates ?? []) {
      if (!c.content || !c.type || !TURTLE_TYPES.includes(c.type)) continue;
      try {
        // Only for provenance chains: the graph must use at least one chain-defining PROV-O
        // predicate (used, wasGeneratedBy, wasAssociatedWith...) and contain activities
        const graph = loadGraph(c.content, { baseIRI: c.url ?? undefined });
        if (!graph.hasChainPredicates()) continue;
        const model = graph.toModel();
        if (model.activities.length) { this.model = model; break; }
      } catch { /* not valid Turtle: try the next candidate */ }
    }
  }

  matches(): boolean {
    return this.model !== null;
  }

  async render(el: HTMLElement): Promise<void> {
    if (!this.model) return;
    // The host gives us a fixed-height box (and a full-height one in full screen) that doesn't
    // scroll by itself: scroll within it. Inline, so no host CSS can override it.
    el.style.overflow = 'auto';
    // A shadow root keeps this plugin's CSS from leaking into (or being affected by) the host
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
    root.replaceChildren();
    const style = document.createElement('style');
    style.textContent = css;
    root.appendChild(style);
    const rendered = renderModel(this.model, root);
    // Don't await: the activities are visible right away; labels fill in as lookups finish.
    // Errors are handled inside resolve(), since the host can't catch async failures.
    const lookup = createLookup(settingsFromViewerConfig(this.context?.viewerConfig));
    rendered.resolve(lookup).catch(e => console.error('PROV activities: label lookup failed', e));
  }
}

export default ProvActivityPlugin;
