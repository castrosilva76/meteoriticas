// Dados estruturados (schema.org, JSON-LD), montados a partir do conteúdo do painel.
import type { CollectionEntry } from 'astro:content';
import { LANG, PARENT_ORG } from './site';
import { socials, type getConfig } from '../lib/conteudo';

type Config = Awaited<ReturnType<typeof getConfig>>;
type Crumb = { name: string; url: string };

export const ids = (base: URL) => {
  const u = (p: string) => new URL(p, base).href;
  return { u, ORG: u('/#organizacao'), WEBSITE: u('/#website'), personId: (id: string) => u(`/#${id}`) };
};

/** Organização e site: presentes em todas as páginas. */
export function baseGraph(base: URL, cfg: Config, equipe: CollectionEntry<'equipe'>[]) {
  const { u, ORG, WEBSITE, personId } = ids(base);
  const contactPoint = [
    cfg.email && { '@type': 'ContactPoint', contactType: 'customer support', email: cfg.email, ...(cfg.telefone ? { telephone: cfg.telefone } : {}), availableLanguage: ['Portuguese', 'English'], areaServed: 'BR' },
    cfg.emailAlternativo && { '@type': 'ContactPoint', contactType: 'customer support', email: cfg.emailAlternativo, availableLanguage: ['Portuguese'] },
  ].filter(Boolean);
  return [
    {
      '@type': ['ResearchOrganization', 'EducationalOrganization'],
      '@id': ORG,
      name: cfg.nome,
      alternateName: cfg.tituloSEO,
      url: u('/'),
      logo: { '@type': 'ImageObject', '@id': u('/#logo'), url: u('/logo.png'), width: 300, height: 75, caption: cfg.nome },
      image: { '@id': u('/#logo') },
      description: cfg.descricaoSEO,
      ...(cfg.email ? { email: cfg.email } : {}),
      ...(cfg.telefone ? { telephone: cfg.telefone } : {}),
      address: { '@type': 'PostalAddress', addressLocality: 'Rio de Janeiro', addressRegion: 'RJ', addressCountry: 'BR' },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      knowsAbout: ['Meteoritos', 'Meteorítica', 'Astronomia', 'Crateras de impacto', 'Astroquímica', 'Geologia planetária'],
      parentOrganization: { '@type': 'CollegeOrUniversity', name: PARENT_ORG.name, url: PARENT_ORG.url },
      sameAs: socials(cfg),
      contactPoint,
      member: equipe.map((m) => ({ '@id': personId(m.id) })),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE,
      url: u('/'),
      name: cfg.nome,
      alternateName: cfg.tituloSEO,
      description: cfg.descricaoSEO,
      inLanguage: LANG,
      publisher: { '@id': ORG },
    },
  ];
}

export function pessoas(base: URL, equipe: CollectionEntry<'equipe'>[]) {
  const { u, ORG, personId } = ids(base);
  return equipe.map((m) => ({
    '@type': 'Person',
    '@id': personId(m.id),
    name: m.data.nome,
    jobTitle: m.data.cargo,
    description: m.data.bio,
    image: u(m.data.foto.src),
    memberOf: { '@id': ORG },
    ...(m.data.afiliacao ? { affiliation: { '@type': 'Organization', name: m.data.afiliacao } } : {}),
  }));
}

/** WebPage + BreadcrumbList da página atual. */
export function pagina(base: URL, p: { url: string; title: string; description: string; image: string; type?: string; crumbs?: Crumb[] }) {
  const { u, ORG, WEBSITE } = ids(base);
  const crumbs: Crumb[] = [{ name: 'Início', url: u('/') }, ...(p.crumbs ?? [])];
  return [
    {
      '@type': p.type ?? 'WebPage',
      '@id': `${p.url}#webpage`,
      url: p.url,
      name: p.title,
      description: p.description,
      inLanguage: LANG,
      isPartOf: { '@id': WEBSITE },
      about: { '@id': ORG },
      primaryImageOfPage: { '@type': 'ImageObject', url: p.image },
      breadcrumb: { '@id': `${p.url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${p.url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    },
  ];
}

/** Artigo/notícia com página própria. */
export function artigo(base: URL, a: { url: string; type: 'NewsArticle' | 'Article'; headline: string; description: string; image: string; datePublished?: string; section?: string }) {
  const { u, ORG } = ids(base);
  return {
    '@type': a.type,
    '@id': `${a.url}#artigo`,
    headline: a.headline,
    description: a.description,
    image: [a.image],
    url: a.url,
    mainEntityOfPage: { '@id': `${a.url}#webpage` },
    inLanguage: LANG,
    ...(a.datePublished ? { datePublished: a.datePublished, dateModified: a.datePublished } : {}),
    ...(a.section ? { articleSection: a.section } : {}),
    author: { '@id': ORG },
    publisher: { '@id': ORG, logo: { '@type': 'ImageObject', url: u('/logo.png') } },
  };
}

export function listaNoticias(base: URL, noticias: CollectionEntry<'noticias'>[], href: (n: CollectionEntry<'noticias'>) => string, id = '/#noticias') {
  const { u, ORG } = ids(base);
  return {
    '@type': 'ItemList',
    '@id': u(id),
    name: 'Notícias',
    itemListElement: noticias.map((n, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'NewsArticle',
        headline: n.data.titulo,
        url: new URL(href(n), base).href,
        datePublished: n.data.data,
        articleSection: n.data.categoria,
        description: n.data.resumo,
        inLanguage: LANG,
        ...(n.data.imagem ? { image: u(n.data.imagem.src) } : {}),
        publisher: { '@id': ORG },
      },
    })),
  };
}

export function listaArtigos(base: URL, artigos: CollectionEntry<'artigos'>[], href: (a: CollectionEntry<'artigos'>) => string) {
  const { u, ORG } = ids(base);
  return {
    '@type': 'ItemList',
    '@id': u('/#saiba-mais'),
    name: 'Saiba mais sobre meteoritos',
    itemListElement: artigos.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Article',
        headline: a.data.titulo,
        url: new URL(href(a), base).href,
        description: a.data.resumo,
        ...(a.data.imagem ? { image: u(a.data.imagem.src) } : {}),
        inLanguage: LANG,
        publisher: { '@id': ORG },
      },
    })),
  };
}

export function podcast(base: URL, cfg: Config) {
  const { u, ORG } = ids(base);
  if (!cfg.spotify) return [];
  return [{ '@type': 'PodcastSeries', '@id': u('/#podcast'), name: `Podcast ${cfg.nome}`, url: cfg.spotify, inLanguage: LANG, author: { '@id': ORG } }];
}

export const grafo = (...nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': nodes.flat() });
