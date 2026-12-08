// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // Endereço oficial. As páginas não têm barra no fim (/sites), como os links, o canonical e o sitemap;
  // o Cloudflare serve sites/index.html em /sites (html_handling no wrangler.jsonc).
  site: 'https://agilizalabs.com.br',
  trailingSlash: 'never',
  // O CSS da página vai dentro do HTML: no celular, cada folha externa era uma ida e volta antes da primeira pintura.
  build: { inlineStylesheets: 'always' },

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: cloudflare(),
});
