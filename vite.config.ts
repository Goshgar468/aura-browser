import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist/.vite',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        newtab: 'apps/newtab/index.html',
        search: 'apps/floating-search/search.html',
        settings: 'apps/settings/index.html',
        sidebar: 'apps/sidebar/index.html'
      }
    }
  }
});
