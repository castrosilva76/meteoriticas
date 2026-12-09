// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';
import node from '@astrojs/node';

// `npm run dev` roda em Node.js: é o que permite ao Keystatic editar os arquivos
// locais e criar o GitHub App. O build de produção usa o adaptador da Cloudflare.
const isDev = process.argv.includes('dev');

// Domínio de produção: usado em URLs canônicas, Open Graph, sitemap e schema.
// Troque aqui se o site for publicado em outro endereço.
export const SITE_URL = 'https://www.meteoritos.com.br';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  // O site inteiro é gerado como páginas estáticas; só o painel (/keystatic)
  // e a API dele (/api/keystatic) rodam no servidor da Cloudflare.
  output: 'static',
  adapter: isDev
    ? node({ mode: 'standalone' })
    : cloudflare({
        imageService: 'compile', // otimiza as imagens durante o build
        prerenderEnvironment: 'node',
      }),
  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({
      filter: (page) => !/\/(404|keystatic|api)(\/|$)/.test(new URL(page).pathname),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
});
