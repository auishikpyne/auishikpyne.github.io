// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://auishikpyne.github.io',
  // The project was called Verdikt until December 2026: keep old links working
  redirects: { '/projects/verdikt': '/projects/tidy-matter/' },
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  build: { inlineStylesheets: 'auto' },
});
