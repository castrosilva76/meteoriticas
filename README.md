# Meteoríticas – Astronomia & Meteoritos

Site em [Astro](https://astro.build) das Meteoríticas (Museu Nacional / UFRJ).

## Comandos

| Comando           | O que faz                                              |
|-------------------|--------------------------------------------------------|
| `npm run dev`     | Abre o site em http://localhost:4321 enquanto você edita |
| `npm run build`   | Gera o site pronto para publicar na pasta `dist/`       |
| `npm run preview` | Mostra localmente o site gerado em `dist/`              |
| `npm run og`      | Regera a imagem de compartilhamento e os ícones         |

## Onde editar

- **Textos, notícias, equipe, links, contador de meteoritos:** `src/data/site.ts`
- **Dados estruturados (schema.org):** `src/data/schema.ts`, gerado a partir de `site.ts`
- **Título, descrição e metatags de SEO:** `src/components/SEO.astro`
- **Domínio do site** (canônico, sitemap, Open Graph): `astro.config.mjs` → `SITE_URL`
- **Seções da página inicial:** `src/components/sections/`
- **Imagens:** `src/assets/img/` (o Astro converte para WebP e gera os tamanhos)

## SEO incluído

- `<title>`, descrição, canônico, `robots`, `hreflang` pt-BR
- Open Graph e Twitter Card com imagem 1200×630 (`public/og-image.jpg`)
- JSON-LD com `@graph`: Organização (ResearchOrganization), WebSite, WebPage,
  BreadcrumbList, cada integrante da equipe (Person), notícias (NewsArticle),
  artigos (Article) e o podcast (PodcastSeries)
- `sitemap-index.xml` automático e `robots.txt` apontando para ele
- Favicon SVG/PNG, ícone Apple, `site.webmanifest`, `theme-color`
- Imagens otimizadas com `width`/`height`, `srcset` e carregamento lazy
- Página 404 com `noindex`

## Formulário de contato

Sem configuração, o formulário abre o programa de e-mail do visitante com a
mensagem pronta para `meteoritos@mn.ufrj.br`. Para receber as mensagens direto
de um serviço de formulários (ex.: Formspree), copie `.env.example` para `.env`
e preencha `PUBLIC_FORM_ENDPOINT`.

## Publicar

Rode `npm run build` e envie o conteúdo de `dist/` para qualquer hospedagem
estática (Netlify, Vercel, Cloudflare Pages, GitHub Pages ou o servidor atual).

Depois de publicar, cadastre `https://www.meteoritos.com.br/sitemap-index.xml`
no Google Search Console e teste o schema em
https://search.google.com/test/rich-results.
