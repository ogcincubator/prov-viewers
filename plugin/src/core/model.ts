// Core: builds a plain, JSON-serializable model of the PROV activities in an RDF graph.
// No DOM and no network here -- see render.ts for the view and resolver.ts for label lookups.
//
// This is a port of ProvGraph in transforms/prov-activity-summary.py: the graph walk (what is
// an activity, previous/next, agents, steps...) must stay equivalent. tests/ run both against
// the shared examples/ fixtures.

import { DataFactory, Parser, Store } from 'n3';
import type { Literal, Quad_Object, Term } from '@rdfjs/types';

const { namedNode } = DataFactory;

const PROV = 'http://www.w3.org/ns/prov#';
const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
const DCTERMS = 'http://purl.org/dc/terms/';
const PPLAN = 'http://purl.org/net/p-plan#';

export const LABEL_PREDICATES = [
  'http://www.w3.org/2004/02/skos/core#prefLabel',
  DCTERMS + 'title',
  'https://schema.org/name',
  'http://schema.org/name',
  'http://xmlns.com/foaf/0.1/name',
  'http://www.w3.org/2000/01/rdf-schema#label',
];
// Definitions first: they are the hover text
export const DEFINITION_PREDICATES = [
  'http://www.w3.org/2004/02/skos/core#definition',
  PROV + 'definition',
  DCTERMS + 'description',
  'http://www.w3.org/2000/01/rdf-schema#comment',
  'https://schema.org/description',
  'http://schema.org/description',
];

/**
 * PROV-O predicates that define a provenance chain: the starting-point relations between
 * entities, activities and agents, their sub-properties and their qualified forms. Used to
 * decide whether a graph is worth showing as a chain (the generic prov:wasInfluencedBy and
 * qualifiedInfluence are left out: they would match almost anything).
 */
export const CHAIN_PREDICATES: ReadonlySet<string> = new Set([
  'wasGeneratedBy', 'generated', 'qualifiedGeneration',
  'wasDerivedFrom', 'wasQuotedFrom', 'wasRevisionOf', 'hadPrimarySource',
  'qualifiedDerivation', 'qualifiedQuotation', 'qualifiedRevision', 'qualifiedPrimarySource',
  'wasAttributedTo', 'qualifiedAttribution',
  'used', 'qualifiedUsage',
  'wasInformedBy', 'qualifiedCommunication',
  'wasAssociatedWith', 'qualifiedAssociation',
  'actedOnBehalfOf', 'qualifiedDelegation',
  'wasInvalidatedBy', 'qualifiedInvalidation',
].map(p => PROV + p));

export type RefKind = 'iri' | 'bnode' | 'literal';

/** A node as the view shows it. */
export interface Ref {
  kind: RefKind;
  /** IRI, blank node label or literal lexical value */
  value: string;
  /** CURIE when the graph declares a matching prefix, else the full IRI; "(anonymous)" for blank nodes */
  id: string;
  /** Label in the graph, if any */
  label: string | null;
  /** Definition in the graph, if any */
  definition: string | null;
}

/** A node plus the types it is listed under (without the PROV base class). */
export interface Item {
  node: Ref;
  types: Ref[];
}

export interface AgentItem extends Item {
  roles: Ref[];
  plans: Ref[];
  onBehalfOf: Ref[];
}

export interface ActivityModel extends Item {
  anchor: string;
  started: string[];
  ended: string[];
  agents: AgentItem[];
  used: Item[];
  generated: Item[];
  previous: Item[];
  next: Item[];
  steps: Item[];
  partOf: Item[];
  planSteps: Item[];
}

export interface ProvModel {
  /** In workflow order */
  activities: ActivityModel[];
  /** Activity key (see refKey) -> anchor, for the activities on the page */
  anchors: Record<string, string>;
}

export interface ModelOptions {
  /** Preferred label language (default "en") */
  language?: string;
  baseIRI?: string;
}

/** Stable identity of a ref, also used as key of ProvModel.anchors. */
export function refKey(ref: Pick<Ref, 'kind' | 'value'>): string {
  return ref.kind === 'bnode' ? '_:' + ref.value : ref.kind === 'literal' ? '"' + ref.value : ref.value;
}

/** An http(s) IRI: something that can be linked to and looked up. */
export function isResolvable(ref: Pick<Ref, 'kind' | 'value'>): boolean {
  return ref.kind === 'iri' && /^https?:\/\//.test(ref.value);
}

function termKey(t: Term): string {
  switch (t.termType) {
    case 'BlankNode': return '_:' + t.value;
    case 'Literal': return `"${t.value}"@${t.language}^^${t.datatype.value}`;
    default: return t.value;
  }
}

class TermSet {
  private map = new Map<string, Term>();
  constructor(terms: Iterable<Term> = []) { this.addAll(terms); }
  add(t: Term) { this.map.set(termKey(t), t); }
  addAll(ts: Iterable<Term>) { for (const t of ts) this.add(t); }
  has(t: Term) { return this.map.has(termKey(t)); }
  delete(t: Term) { this.map.delete(termKey(t)); }
  get size() { return this.map.size; }
  [Symbol.iterator]() { return this.map.values(); }
  union(other: TermSet): TermSet { return new TermSet([...this, ...other]); }
  minus(...ts: Term[]): TermSet {
    const r = new TermSet(this);
    ts.forEach(t => r.delete(t));
    return r;
  }
  intersect(other: TermSet): TermSet { return new TermSet([...this].filter(t => other.has(t))); }
}

const lower = (s: string) => s.toLowerCase();

export function parseTurtle(text: string, baseIRI?: string): { store: Store; prefixes: Record<string, string> } {
  const store = new Store();
  const prefixes: Record<string, string> = {};
  // Without a quad callback the parser is synchronous and throws on syntax errors
  const quads = new Parser({ baseIRI, format: 'text/turtle' }).parse(
    text, undefined, (prefix, iri) => { prefixes[prefix] = iri.value; });
  store.addQuads(quads);
  return { store, prefixes };
}

export class ProvGraph {
  readonly activities: TermSet;

  constructor(
    readonly store: Store,
    readonly prefixes: Record<string, string> = {},
    readonly language = 'en',
  ) {
    this.activities = this.findActivities();
  }

  // --- graph helpers ---------------------------------------------------------------------

  /** Objects reached from node by following the given predicates in turn. */
  objects(node: Term | TermSet, ...path: string[]): TermSet {
    let current = node instanceof TermSet ? node : new TermSet([node]);
    for (const p of path) {
      const next = new TermSet();
      for (const n of current) {
        if (n.termType === 'Literal') continue;
        next.addAll(this.store.getObjects(n as never, namedNode(p), null));
      }
      current = next;
    }
    return current;
  }

  /** Subjects that reach node by following the given predicates in turn. */
  subjects(node: Term, ...path: string[]): TermSet {
    let current = new TermSet([node]);
    for (const p of [...path].reverse()) {
      const next = new TermSet();
      for (const n of current) next.addAll(this.store.getSubjects(namedNode(p), n as never, null));
      current = next;
    }
    return current;
  }

  private pickLiteral(terms: Iterable<Term>): string | null {
    const rank = (l: Literal) => {
      const lang = (l.language || '').toLowerCase();
      if (lang.split('-')[0] === this.language) return 0;
      if (!lang) return 1;
      if (lang.split('-')[0] === 'en') return 2;
      return 3;
    };
    let best: Literal | null = null;
    for (const t of terms) {
      if (t.termType === 'Literal' && (best === null || rank(t) < rank(best))) best = t;
    }
    return best ? best.value : null;
  }

  private firstBy(node: Term, predicates: string[]): string | null {
    for (const p of predicates) {
      const found = this.pickLiteral(this.objects(node, p));
      if (found) return found;
    }
    return null;
  }

  label(node: Term) { return this.firstBy(node, LABEL_PREDICATES); }
  definition(node: Term) { return this.firstBy(node, DEFINITION_PREDICATES); }

  nodeId(node: Term): string {
    if (node.termType === 'NamedNode') {
      let best: [string, string] | null = null;
      for (const [prefix, ns] of Object.entries(this.prefixes)) {
        const local = node.value.slice(ns.length);
        if (prefix && node.value.startsWith(ns) && /^[\w][\w.-]*$/.test(local)
            && (!best || ns.length > this.prefixes[best[0]].length)) {
          best = [prefix, local];
        }
      }
      return best ? `${best[0]}:${best[1]}` : node.value;
    }
    return node.termType === 'BlankNode' ? '(anonymous)' : node.value;
  }

  /** prov:type and rdf:type values, without the PROV base class the node is listed under. */
  types(node: Term, baseClass: string): Term[] {
    const found = this.objects(node, PROV + 'type').union(this.objects(node, RDF_TYPE)).minus(namedNode(baseClass));
    return [...found].sort((a, b) => {
      const la = a.termType === 'Literal' ? 1 : 0, lb = b.termType === 'Literal' ? 1 : 0;
      return la - lb || (a.value < b.value ? -1 : a.value > b.value ? 1 : 0);
    });
  }

  // --- PROV relations --------------------------------------------------------------------

  private findActivities(): TermSet {
    const s = this.store;
    const acts = new TermSet(s.getSubjects(namedNode(RDF_TYPE), namedNode(PROV + 'Activity'), null));
    for (const p of ['used', 'generated', 'wasAssociatedWith', 'startedAtTime', 'endedAtTime',
                     'wasInformedBy', 'qualifiedUsage', 'qualifiedAssociation']) {
      acts.addAll(s.getSubjects(namedNode(PROV + p), null, null));
    }
    for (const p of ['wasGeneratedBy', 'wasInformedBy', 'wasInvalidatedBy']) {
      acts.addAll(s.getObjects(null, namedNode(PROV + p), null).filter(o => o.termType !== 'Literal'));
    }
    for (const q of s.getObjects(null, namedNode(PROV + 'qualifiedGeneration'), null)) {
      acts.addAll(this.objects(q, PROV + 'activity'));
    }
    return acts;
  }

  used(a: Term) { return this.objects(a, PROV + 'used').union(this.objects(a, PROV + 'qualifiedUsage', PROV + 'entity')); }

  generated(a: Term) {
    return this.objects(a, PROV + 'generated')
      .union(this.subjects(a, PROV + 'wasGeneratedBy'))
      .union(this.subjects(a, PROV + 'qualifiedGeneration', PROV + 'activity'));
  }

  previous(a: Term): TermSet {
    let found = this.objects(a, PROV + 'wasInformedBy')
      .union(this.objects(a, PROV + 'qualifiedCommunication', PROV + 'activity'));
    for (const e of this.used(a)) {
      for (const b of this.activities) if (this.generated(b).has(e)) found.add(b);
    }
    return found.minus(a);
  }

  following(a: Term): TermSet {
    return new TermSet([...this.activities].filter(b => this.previous(b).has(a))).minus(a);
  }

  /** Activities that are part of this one (e.g. the steps of a workflow run). */
  steps(a: Term) {
    return this.subjects(a, DCTERMS + 'isPartOf').union(this.objects(a, DCTERMS + 'hasPart'))
      .intersect(this.activities).minus(a);
  }

  /** Activities this one is part of (e.g. the workflow run of a step). */
  partOf(a: Term) {
    return this.objects(a, DCTERMS + 'isPartOf').union(this.subjects(a, DCTERMS + 'hasPart'))
      .intersect(this.activities).minus(a);
  }

  planSteps(a: Term) { return this.objects(a, PPLAN + 'correspondsToStep'); }

  /** Agents of the activity, with roles and plans from direct and qualified associations. */
  agents(a: Term): Map<string, { agent: Term; roles: TermSet; plans: TermSet }> {
    const result = new Map<string, { agent: Term; roles: TermSet; plans: TermSet }>();
    const entry = (ag: Term) => {
      const k = termKey(ag);
      if (!result.has(k)) result.set(k, { agent: ag, roles: new TermSet(), plans: new TermSet() });
      return result.get(k)!;
    };
    for (const ag of this.objects(a, PROV + 'wasAssociatedWith')) entry(ag);
    for (const assoc of this.objects(a, PROV + 'qualifiedAssociation')) {
      const roles = this.objects(assoc, PROV + 'hadRole'), plans = this.objects(assoc, PROV + 'hadPlan');
      for (const ag of this.objects(assoc, PROV + 'agent')) {
        const e = entry(ag);
        e.roles.addAll(roles);
        e.plans.addAll(plans);
      }
    }
    return result;
  }

  onBehalfOf(agent: Term) {
    return this.objects(agent, PROV + 'actedOnBehalfOf').union(this.objects(agent, PROV + 'qualifiedDelegation', PROV + 'agent'));
  }

  /** Every node the view shows: activities, their agents, entities, roles, plans and types. */
  referencedNodes(): TermSet {
    const nodes = new TermSet(this.activities);
    for (const a of this.activities) {
      nodes.addAll(this.types(a, PROV + 'Activity'));
      nodes.addAll(this.used(a));
      nodes.addAll(this.generated(a));
      for (const { agent, roles, plans } of this.agents(a).values()) {
        nodes.add(agent);
        nodes.addAll(roles);
        nodes.addAll(plans);
        nodes.addAll(this.onBehalfOf(agent));
      }
      nodes.addAll(this.planSteps(a));
    }
    for (const n of [...nodes]) {
      nodes.addAll(this.types(n, PROV + 'Entity'));
      nodes.addAll(this.types(n, PROV + 'Agent'));
    }
    return nodes;
  }

  /** Whether the graph uses at least one chain-defining PROV-O predicate (see CHAIN_PREDICATES). */
  hasChainPredicates(): boolean {
    return this.store.some(q => CHAIN_PREDICATES.has(q.predicate.value), null, null, null, null);
  }

  // --- model -----------------------------------------------------------------------------

  ref(node: Term): Ref {
    if (node.termType === 'Literal') {
      return { kind: 'literal', value: node.value, id: node.value, label: null, definition: null };
    }
    if (node.termType === 'BlankNode') {
      return { kind: 'bnode', value: node.value, id: '(anonymous)', label: null, definition: null };
    }
    return { kind: 'iri', value: node.value, id: this.nodeId(node), label: this.label(node), definition: this.definition(node) };
  }

  private name(node: Term) { return this.label(node) ?? this.nodeId(node); }

  /** Activities in workflow order: each after its previous activities where possible. */
  private ordered(): Term[] {
    const key = (a: Term): [boolean, boolean, string, string] => {
      const started = [...this.objects(a, PROV + 'startedAtTime')][0];
      return [this.partOf(a).size > 0, this.previous(a).size > 0, started ? started.value : '', lower(this.name(a))];
    };
    const cmp = (a: Term, b: Term) => {
      const ka = key(a), kb = key(b);
      for (let i = 0; i < ka.length; i++) {
        if (ka[i] < kb[i]) return -1;
        if (ka[i] > kb[i]) return 1;
      }
      return 0;
    };
    const remaining = [...this.activities].sort(cmp);
    const ordered: Term[] = [], placed = new TermSet();
    while (remaining.length) {
      const left = new TermSet(remaining);
      const ready = remaining.filter(a => {
        const prev = this.previous(a);
        return [...prev].every(p => placed.has(p)) || ![...prev].some(p => left.has(p));
      });
      const next = ready[0] ?? remaining[0]; // break cycles
      ordered.push(next);
      placed.add(next);
      remaining.splice(remaining.findIndex(r => termKey(r) === termKey(next)), 1);
    }
    return ordered;
  }

  private items(nodes: Iterable<Term>, baseClass: string): Item[] {
    return [...nodes]
      .sort((a, b) => { const x = lower(this.name(a)), y = lower(this.name(b)); return x < y ? -1 : x > y ? 1 : 0; })
      .map(n => ({ node: this.ref(n), types: this.types(n, baseClass).map(t => this.ref(t)) }));
  }

  toModel(): ProvModel {
    const ordered = this.ordered();
    const anchors: Record<string, string> = {};
    ordered.forEach((a, i) => { anchors[termKey(a)] = `activity-${i + 1}`; });
    const refs = (ts: Iterable<Term>) => this.items(ts, PROV + 'Entity').map(i => i.node);
    const activities = ordered.map<ActivityModel>(a => {
      const agentInfo = this.agents(a);
      const agents = this.items([...agentInfo.values()].map(e => e.agent), PROV + 'Agent').map<AgentItem>(item => {
        const info = agentInfo.get(refKey(item.node))!;
        return {
          ...item,
          roles: refs(info.roles),
          plans: refs(info.plans),
          onBehalfOf: refs(this.onBehalfOf(info.agent)),
        };
      });
      return {
        anchor: anchors[termKey(a)],
        node: this.ref(a),
        types: this.types(a, PROV + 'Activity').map(t => this.ref(t)),
        started: [...this.objects(a, PROV + 'startedAtTime')].map(t => t.value),
        ended: [...this.objects(a, PROV + 'endedAtTime')].map(t => t.value),
        agents,
        used: this.items(this.used(a), PROV + 'Entity'),
        generated: this.items(this.generated(a), PROV + 'Entity'),
        previous: this.items(this.previous(a), PROV + 'Activity'),
        next: this.items(this.following(a), PROV + 'Activity'),
        steps: this.items(this.steps(a), PROV + 'Activity'),
        partOf: this.items(this.partOf(a), PROV + 'Activity'),
        planSteps: this.items(this.planSteps(a), PROV + 'Entity'),
      };
    });
    return { activities, anchors };
  }
}

/** Parses Turtle into a ProvGraph. Throws on syntax errors. */
export function loadGraph(turtle: string, options: ModelOptions = {}): ProvGraph {
  const { store, prefixes } = parseTurtle(turtle, options.baseIRI);
  return new ProvGraph(store, prefixes, options.language ?? 'en');
}

/** Parses Turtle and builds the model of its PROV activities. Throws on syntax errors. */
export function buildModel(turtle: string, options: ModelOptions = {}): ProvModel {
  return loadGraph(turtle, options).toModel();
}

/** The model's references that are http(s) IRIs, for the browser to look up. */
export function resolvableRefs(model: ProvModel): Ref[] {
  const seen = new Map<string, Ref>();
  const add = (r: Ref) => { if (isResolvable(r)) seen.set(r.value, r); };
  for (const a of model.activities) {
    for (const item of [a, ...a.agents, ...a.used, ...a.generated, ...a.previous, ...a.next,
                        ...a.steps, ...a.partOf, ...a.planSteps]) {
      add(item.node);
      item.types.forEach(add);
    }
    a.agents.forEach(ag => [...ag.roles, ...ag.plans, ...ag.onBehalfOf].forEach(add));
  }
  return [...seen.values()];
}
