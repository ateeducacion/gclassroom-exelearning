import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { resolve } from 'node:path';

// Deployed to https://exelearning.github.io/gclassroom-exelearning/.
// `BASE` env override is honored so the site can also be hosted on a custom
// domain (BASE=/) or on an alternate sub-path during preview.
export default defineConfig(({ mode }) => ({
  root: __dirname,
  define: {
    __SCORM_CHILD__: JSON.stringify(['12', '2004'].map(version => {
      // Both adapters are standalone apart from type-only imports.
      const source = readFileSync(resolve(__dirname, 'src/scorm/scorm' + version + '.ts'), 'utf8');
      const js = stripTypeScriptTypes(source).replace(/^export /gm, '');
      return '(() => {\n' + js + '\nreturn createScorm' + version + 'Api; })()';
    })),
  },
  base: process.env.BASE ?? '/gclassroom-exelearning/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: mode !== 'production',
    target: 'es2022',
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 5173,
    strictPort: true,
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    include: ['src/**/*.test.ts'],
  },
}));
