import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Library build: dist/index.js plus on-demand chunks (jsonld-ui-utils is only imported inside
// the lookup, at render time). Deploy the whole dist/ directory together.
export default defineConfig({
  build: {
    minify: 'esbuild',
    lib: {
      entry: fileURLToPath(new URL('src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'index.js',
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    css: { include: [/.+/] }, // ?raw CSS imports must keep their content
  },
});
