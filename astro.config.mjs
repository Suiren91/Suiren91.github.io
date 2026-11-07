// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { languageLabel } from './src/shiki-language.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://suiren91.dev',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
      transformers: [languageLabel],
    },
  },
});
