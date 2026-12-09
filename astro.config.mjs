// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domínio de produção: usado em URLs canônicas, Open Graph, sitemap e schema.
// Troque aqui se o site for publicado em outro endereço.
export const SITE_URL = 'https://www.meteoritos.com.br';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
});
