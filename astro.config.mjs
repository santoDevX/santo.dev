// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://santo.dev.br',
  integrations: [
    react(),
    sitemap({ filter: (page) => page !== 'https://santo.dev.br/styleguide/' })
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});
