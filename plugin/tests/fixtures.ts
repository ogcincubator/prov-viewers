import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The fixtures are shared with the Python transform's tests (../tests)
const here = dirname(fileURLToPath(import.meta.url));
const read = (name: string) => readFileSync(join(here, '..', '..', 'examples', name), 'utf-8');

export const PROCESSING_RUN = read('processing-run.ttl');
export const WORKFLOW_GRAPH = read('workflow-graph.ttl');
export const GA018 = 'https://w3id.org/ogc/ospd/activity-type/GA018';
export const GA020 = 'https://w3id.org/ogc/ospd/activity-type/GA020';
