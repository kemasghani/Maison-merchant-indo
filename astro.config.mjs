// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/url.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // CSS ikut di dalam HTML: tidak ada stylesheet yang menahan tampilan pertama.
  build: { inlineStylesheets: 'always' },
  image: { layout: 'constrained', responsiveStyles: true },
  fonts: [
    {
      // Plus Jakarta Sans, dibuat Tokotype untuk identitas kota Jakarta. Satu file variabel, di-host sendiri.
      provider: fontProviders.local(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-jakarta',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '200 800',
            style: 'normal',
            display: 'swap',
            src: ['@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2'],
          },
        ],
      },
    },
  ],
  integrations: [sitemap({ filter: (page) => !page.includes('/kontak/terkirim') })],
});
