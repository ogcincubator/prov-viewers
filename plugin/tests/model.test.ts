import { describe, expect, it } from 'vitest';
import { buildModel, resolvableRefs } from '../src/core/model.ts';
import { GA018, GA020, PROCESSING_RUN, WORKFLOW_GRAPH } from './fixtures.ts';

describe('model of processing-run.ttl', () => {
  const [run, reproject, buffer] = buildModel(PROCESSING_RUN).activities;

  it('orders the run first, then its steps in order', () => {
    expect([run.anchor, reproject.anchor, buffer.anchor]).toEqual(['activity-1', 'activity-2', 'activity-3']);
    expect(reproject.node.label).toBe('Reproject green areas');
  });

  it('falls back to a CURIE when there is no label', () => {
    expect(buffer.node.label).toBeNull();
    expect(buffer.node.id).toBe('ex:buffer');
  });

  it('lists types without the PROV base class', () => {
    expect(reproject.types.map(t => t.value)).toEqual([GA018]);
    expect(buffer.types.map(t => t.id)).toEqual(['ospd:GA020']);
    const runner = reproject.agents[0];
    expect(runner.types.map(t => t.value)).toEqual([
      'http://www.w3.org/ns/prov#SoftwareAgent', 'https://w3id.org/ogc/rim/activity-type/WorkflowRunner']);
    expect(runner.onBehalfOf.map(r => r.label)).toEqual(['GIS analyst']);
    const dataset = reproject.used[0];
    expect(dataset.types.map(t => t.value)).toEqual(['http://purl.org/dc/dcmitype/Dataset']);
  });

  it('links previous and next through generated and used entities', () => {
    expect(reproject.next.map(i => i.node.value)).toEqual(['https://example.org/run/buffer']);
    expect(buffer.previous.map(i => i.node.label)).toEqual(['Reproject green areas']);
  });

  it('shows workflow steps, part-of, plan and plan steps', () => {
    expect(run.steps.map(i => i.node.value).sort())
      .toEqual(['https://example.org/run/buffer', 'https://example.org/run/reproject']);
    expect(run.agents[0].plans.map(p => p.label)).toEqual(['Cool spots workflow']);
    expect(reproject.partOf.map(i => i.node.value)).toEqual(['https://example.org/run/run']);
    expect(reproject.planSteps.map(i => i.node.label)).toEqual(['Reproject']);
    expect(reproject.steps).toEqual([]);
    expect(reproject.started).toEqual(['2026-07-13T17:50:00Z']);
  });

  it('collects the http(s) IRIs to look up', () => {
    const iris = resolvableRefs({ activities: [reproject, buffer], anchors: {} }).map(r => r.value);
    expect(iris).toContain(GA018);
    expect(iris).toContain(GA020);
  });
});

describe('model of workflow-graph.ttl', () => {
  it('finds activities that are only referenced, in dependency order', () => {
    const acts = buildModel(WORKFLOW_GRAPH).activities;
    expect(acts.map(a => a.node.label)).toEqual(['Reproject green areas', 'Buffer green areas by 300 m']);
    expect(acts[1].previous.map(i => i.node.label)).toEqual(['Reproject green areas']);
  });
});

describe('edge cases', () => {
  it('has no activities in a graph without any', () => {
    expect(buildModel('<urn:x> a <http://www.w3.org/ns/prov#Entity> .').activities).toEqual([]);
  });
  it('throws on invalid Turtle', () => {
    expect(() => buildModel('this is not turtle')).toThrow();
  });
});
