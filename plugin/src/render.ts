// View: draws a ProvModel into a DOM container, then fills in missing labels with a Lookup.
// Port of Renderer in transforms/prov-activity-summary.py, building DOM nodes instead of HTML.

import { isResolvable, refKey } from './core/model.ts';
import type { ActivityModel, AgentItem, Item, ProvModel, Ref } from './core/model.ts';
import { isExampleHost } from './core/resolver.ts';
import type { Lookup } from './core/resolver.ts';

type Child = Node | string | null | undefined | false;

function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...children: Child[]) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  for (const c of children) if (c) el.append(c);
  return el;
}

export interface Rendered {
  /** Looks up the labels and definitions the graph lacks and writes them into the DOM */
  resolve(lookup: Lookup): Promise<{ resolved: number; total: number }>;
}

class View {
  constructor(private model: ProvModel, private container: ParentNode & Node) {}

  private name(ref: Ref) { return ref.label ?? ref.id; }

  /**
   * A reference to a node. An activity on this page links to its card (unless inPage is false).
   * Any other http(s) IRI links to the IRI in a new tab. The text is the label (or ID); the
   * hover text is the definition (or the IRI). IRIs that lack a label or definition carry
   * data-ld-uri, so resolve() can fill them in.
   */
  ref(ref: Ref, css: string, inPage = true): HTMLElement {
    if (ref.kind === 'literal') return h('span', { class: `${css} literal` }, ref.value);
    if (ref.kind === 'bnode') return h('span', { class: css }, '(anonymous)');
    const title = ref.definition ?? ref.value;
    const anchor = this.model.anchors[refKey(ref)];
    if (inPage && anchor) return h('a', { class: css, href: `#${anchor}`, title }, this.name(ref));
    if (!isResolvable(ref)) return h('span', { class: css, title }, this.name(ref));
    const attrs: Record<string, string> = { class: css, href: ref.value, target: '_blank', rel: 'noopener', title };
    if (!(ref.label && ref.definition)) {
      attrs['data-ld-uri'] = ref.value;
      attrs['data-has-label'] = String(!!ref.label);
      attrs['data-has-definition'] = String(!!ref.definition);
    }
    return h('a', attrs, this.name(ref));
  }

  types(item: Item, css: string): HTMLElement | null {
    if (!item.types.length) return null;
    return h('span', { class: 'types' }, ...item.types.map(t => this.ref(t, `type ${css}`, false)));
  }

  itemList(items: Item[], css: string, empty = 'none recorded', extra?: (item: Item) => Child): HTMLElement {
    if (!items.length) return h('span', { class: 'none' }, empty);
    return h('ul', {}, ...items.map(item =>
      h('li', {}, this.ref(item.node, 'instance'), ' ', this.types(item, css), extra?.(item))));
  }

  row(title: string, content: HTMLElement | null): Child[] {
    return content ? [h('dt', {}, title), h('dd', {}, content)] : [];
  }

  optionalRow(title: string, items: Item[], css: string): Child[] {
    return items.length ? this.row(title, this.itemList(items, css)) : [];
  }

  agentExtra = (item: Item): Child => {
    const ag = item as AgentItem;
    const refs = (rs: Ref[]) => rs.flatMap((r, i) => [i ? ', ' : '', this.ref(r, 'instance')]);
    const parts: Child[][] = [];
    if (ag.roles.length) parts.push(['as ', ...refs(ag.roles)]);
    if (ag.plans.length) parts.push(['following ', ...refs(ag.plans)]);
    if (ag.onBehalfOf.length) parts.push(['on behalf of ', ...refs(ag.onBehalfOf)]);
    if (!parts.length) return null;
    return h('span', { class: 'qualifier' }, ' ', ...parts.flatMap((p, i) => [i ? '; ' : '', ...p]));
  };

  card(a: ActivityModel): HTMLElement {
    const times = [...a.started.map(v => `started ${v}`), ...a.ended.map(v => `ended ${v}`)];
    const types = this.types(a, 'activity-type') ??
      h('span', { class: 'types' }, h('span', { class: 'type activity-type untyped' }, 'no activity type'));
    return h('section', { class: 'activity', id: a.anchor },
      h('h2', {}, this.ref(a.node, 'instance activity-name', false)),
      types,
      times.length ? h('p', { class: 'times' }, times.join(' · ')) : null,
      h('dl', {},
        h('dt', {}, 'Agents'), h('dd', {}, this.itemList(a.agents, 'agent-type', 'none recorded', this.agentExtra)),
        h('dt', {}, 'Used'), h('dd', {}, this.itemList(a.used, 'entity-type')),
        h('dt', {}, 'Generated'), h('dd', {}, this.itemList(a.generated, 'entity-type')),
        h('dt', {}, 'Previous activities'), h('dd', {}, this.itemList(a.previous, 'activity-type', 'none')),
        h('dt', {}, 'Next activities'), h('dd', {}, this.itemList(a.next, 'activity-type', 'none')),
        ...this.optionalRow('Steps', a.steps, 'activity-type'),
        ...this.optionalRow('Part of', a.partOf, 'activity-type'),
        ...this.optionalRow('Carries out plan step', a.planSteps, 'entity-type')));
  }

  render(): Rendered {
    const n = this.model.activities.length;
    const status = h('span', {}, 'loading…');
    const root = h('div', { class: 'root' },
      h('p', { class: 'summary' },
        `${n} activit${n === 1 ? 'y' : 'ies'}, in workflow order. Links open the definition of a term in a new tab; ` +
        'hover over a term for its definition.'),
      ...(n ? this.model.activities.map(a => this.card(a))
            : [h('p', { class: 'none' }, 'This graph contains no PROV activities.')]));
    const footer = h('footer', {}, 'Labels and definitions missing from the graph are retrieved with ',
      h('a', { href: 'https://github.com/ogcincubator/jsonld-ui-utils', target: '_blank', rel: 'noopener' }, 'jsonld-ui-utils'),
      ' (', status, ').');
    root.append(footer);
    this.container.appendChild(root);

    // In-page links must not change the host's URL hash (the viewer routes on it): scroll instead
    root.addEventListener('click', (ev) => {
      const link = (ev.target as Element | null)?.closest?.('a[href^="#activity-"]');
      if (!link) return;
      ev.preventDefault();
      const card = root.querySelector<HTMLElement>('#' + link.getAttribute('href')!.slice(1));
      if (!card) return;
      root.querySelectorAll('.highlight').forEach(e => e.classList.remove('highlight'));
      card.classList.add('highlight');
      card.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    });

    return { resolve: (lookup) => this.resolve(root, status, lookup) };
  }

  private async resolve(root: HTMLElement, status: HTMLElement, lookup: Lookup) {
    const byUri = new Map<string, HTMLElement[]>();
    root.querySelectorAll<HTMLElement>('[data-ld-uri]').forEach(el => {
      const uri = el.getAttribute('data-ld-uri')!;
      if (isExampleHost(uri)) return;
      byUri.set(uri, [...(byUri.get(uri) ?? []), el]);
    });
    if (!byUri.size) { status.textContent = 'nothing left to look up'; return { resolved: 0, total: 0 }; }
    let resolved = 0, pending = byUri.size;
    await Promise.all([...byUri].map(async ([uri, els]) => {
      els.forEach(el => el.classList.add('resource-loading'));
      try {
        const data = await lookup(uri);
        if (data?.label || data?.definition) {
          resolved++;
          for (const el of els) {
            if (data.label && el.getAttribute('data-has-label') !== 'true') el.textContent = data.label;
            if (data.definition && el.getAttribute('data-has-definition') !== 'true') el.title = data.definition;
            el.classList.add('resource-resolved');
          }
        } else {
          els.forEach(el => el.classList.add('resource-error'));
        }
      } catch {
        els.forEach(el => el.classList.add('resource-error'));
      } finally {
        els.forEach(el => el.classList.remove('resource-loading'));
        if (--pending === 0) status.textContent = `${resolved} of ${byUri.size} more terms resolved`;
      }
    }));
    return { resolved, total: byUri.size };
  }
}

/** Draws the model into the container (appending one `.root` element) and returns the handle to resolve labels. */
export function renderModel(model: ProvModel, container: ParentNode & Node): Rendered {
  return new View(model, container).render();
}

