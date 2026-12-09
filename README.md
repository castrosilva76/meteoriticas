# Meteoríticas – Astronomia & Meteoritos

Site em [Astro](https://astro.build) das Meteoríticas (Museu Nacional / UFRJ),
com painel de edição [Keystatic](https://keystatic.com) em `/keystatic` e
hospedagem na Cloudflare.

## Comandos

| Comando             | O que faz                                                                 |
|---------------------|---------------------------------------------------------------------------|
| `npm run dev`       | Site em http://localhost:4321 e painel em /keystatic, salvando no GitHub  |
| `npm run dev:local` | Igual, mas o painel salva só nos arquivos do seu computador               |
| `npm run build`     | Gera o site (`dist/client`) e o servidor do painel (`dist/server`)        |
| `npm run deploy`    | Gera e publica na Cloudflare pelo terminal (`wrangler deploy`)            |
| `npm run og`        | Regera a imagem de compartilhamento e os ícones                           |

## Painel de edição (Keystatic)

Abra `/keystatic` (no seu computador: http://localhost:4321/keystatic; no ar:
https://www.meteoritos.com.br/keystatic). Dá para editar:

- **Textos da página inicial**: topo, teste, “Tem um ET…”, meteoritos, vídeos, downloads, contato
- **Contador de meteoritos brasileiros**
- **Notícias**, **Saiba mais (artigos)** e **Páginas**: com texto completo, imagens e títulos.
  Notícias e artigos com *Link externo* preenchido abrem esse link; sem ele, viram
  uma página do site no endereço `/<endereço>/` (o mesmo formato do WordPress).
- **Equipe**: nome, cargo, descrição, foto e ordem
- **Configurações do site**: nome, título e descrição para o Google, e-mails, telefone, redes sociais

Cada “Save” no painel vira um commit no GitHub (`castrosilva76/meteoriticas`), e a
Cloudflare publica o site de novo em cerca de um minuto.

O conteúdo fica em `src/content/` e as imagens enviadas em `src/assets/<coleção>/`.

### Configurar o login com GitHub (uma vez só)

1. Rode `npm run dev` e abra http://localhost:4321/keystatic.
2. Clique em **Log in with GitHub**. O Keystatic oferece criar um **GitHub App**:
   confirme no GitHub e instale o app no repositório `meteoriticas`.
3. O Keystatic grava no arquivo `.env` (que não vai para o GitHub) as variáveis
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
   `KEYSTATIC_SECRET` e `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
4. No GitHub App (github.com → Settings → Developer settings → GitHub Apps),
   adicione a URL de callback do site no ar:
   `https://www.meteoritos.com.br/api/keystatic/github/oauth/callback`
   (e a do endereço `*.workers.dev`, se for usar o painel por ele).
5. Copie as quatro variáveis para a Cloudflare (veja abaixo).

Quem for editar precisa ter acesso de escrita ao repositório no GitHub.

## Publicar na Cloudflare

1. No painel da Cloudflare: **Workers & Pages → Create → Import a repository** e
   escolha `castrosilva76/meteoriticas`.
2. Comando de build: `npm run build`. Comando de deploy: `npx wrangler deploy`.
3. Em **Settings → Variables and Secrets**, adicione:
   - como *Secret* (em tempo de execução): `KEYSTATIC_GITHUB_CLIENT_ID`,
     `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`
   - como variável de **build**: `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`
     (e `PUBLIC_FORM_ENDPOINT`, se usar um serviço de formulários)
4. Em **Settings → Domains & Routes**, ligue o domínio `www.meteoritos.com.br`.

Todas as páginas do site são estáticas e servidas direto da rede da Cloudflare; só
`/keystatic` e `/api/keystatic` rodam como Worker.

## Onde editar no código

- **Menu do topo:** `src/data/site.ts` (o submenu “Saiba mais” e “Downloads” vêm do painel)
- **Campos do painel:** `keystatic.config.ts` (e `src/content.config.ts`, que valida o conteúdo)
- **Dados estruturados (schema.org):** `src/data/schema.ts`
- **Metatags de SEO:** `src/components/SEO.astro`
- **Domínio do site:** `astro.config.mjs` → `SITE_URL`
- **Seções da página inicial:** `src/components/sections/`

## SEO incluído

- `<title>`, descrição, canônico, `robots`, `hreflang` pt-BR — título e descrição editáveis no painel
- Open Graph e Twitter Card; notícias e artigos usam a própria imagem e `og:type=article`
- JSON-LD com `@graph`: Organização (ResearchOrganization), WebSite, WebPage,
  BreadcrumbList, equipe (Person), notícias (NewsArticle), artigos (Article), podcast
- Páginas internas com breadcrumb visível e no schema
- `sitemap-index.xml` automático (inclui páginas novas do painel) e `robots.txt`
  bloqueando `/keystatic` e `/api/`
- Favicon SVG/PNG, ícone Apple, `site.webmanifest`, `theme-color`
- Imagens otimizadas no build (WebP, `srcset`, `width`/`height`, lazy)
- Página 404 com `noindex`

## Formulário de contato

Sem configuração, o formulário abre o programa de e-mail do visitante com a
mensagem pronta. Para receber as mensagens de um serviço de formulários
(ex.: Formspree), defina `PUBLIC_FORM_ENDPOINT` (no `.env` e na Cloudflare).

Depois de publicar, cadastre `https://www.meteoritos.com.br/sitemap-index.xml`
no Google Search Console e teste o schema em
https://search.google.com/test/rich-results.
