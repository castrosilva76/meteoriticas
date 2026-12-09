// Dados estruturados (schema.org, JSON-LD) do site.
import { site, team, news, articles, slug } from './site';

export function buildSchema(base: URL, page: { url: string; title: string; description: string; ogImage: string }) {
  const u = (p: string) => new URL(p, base).href;
  const ORG = u('/#organizacao');
  const WEBSITE = u('/#website');

  const organization = {
    '@type': ['ResearchOrganization', 'EducationalOrganization'],
    '@id': ORG,
    name: site.name,
    alternateName: `${site.name} – ${site.tagline}`,
    url: u('/'),
    logo: { '@type': 'ImageObject', '@id': u('/#logo'), url: u('/logo.png'), width: 300, height: 75, caption: site.name },
    image: { '@id': u('/#logo') },
    description: site.description,
    email: site.email,
    telephone: site.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Rio de Janeiro', addressRegion: 'RJ', addressCountry: 'BR' },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsAbout: ['Meteoritos', 'Meteorítica', 'Astronomia', 'Crateras de impacto', 'Astroquímica', 'Geologia planetária'],
    parentOrganization: { '@type': 'CollegeOrUniversity', name: site.parentOrganization.name, url: site.parentOrganization.url },
    sameAs: Object.values(site.social),
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer support', email: site.email, telephone: site.phone, availableLanguage: ['Portuguese', 'English'], areaServed: 'BR' },
      { '@type': 'ContactPoint', contactType: 'customer support', email: site.emailAlt, availableLanguage: ['Portuguese'] },
    ],
    member: team.map((m) => ({ '@id': u(`/#${slug(m.name)}`) })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE,
    url: u('/'),
    name: site.name,
    alternateName: site.title,
    description: site.description,
    inLanguage: site.lang,
    publisher: { '@id': ORG },
  };

  const webpage = {
    '@type': 'WebPage',
    '@id': `${page.url}#webpage`,
    url: page.url,
    name: page.title,
    description: page.description,
    inLanguage: site.lang,
    isPartOf: { '@id': WEBSITE },
    about: { '@id': ORG },
    primaryImageOfPage: { '@type': 'ImageObject', url: page.ogImage, width: 1200, height: 630 },
    breadcrumb: { '@id': `${page.url}#breadcrumb` },
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${page.url}#breadcrumb`,
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: u('/') }],
  };

  const people = team.map((m) => ({
    '@type': 'Person',
    '@id': u(`/#${slug(m.name)}`),
    name: m.name,
    jobTitle: m.role,
    description: m.bio,
    image: u(m.photo.src),
    memberOf: { '@id': ORG },
    ...(m.affiliation ? { affiliation: { '@type': 'Organization', name: m.affiliation } } : {}),
  }));

  const newsList = {
    '@type': 'ItemList',
    '@id': u('/#noticias'),
    name: 'Notícias',
    itemListElement: news.map((n, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'NewsArticle',
        headline: n.title,
        url: n.href,
        datePublished: n.date,
        articleSection: n.category,
        description: n.excerpt,
        inLanguage: site.lang,
        ...(n.image ? { image: u(n.image.src) } : {}),
        publisher: { '@id': ORG },
      },
    })),
  };

  const learnList = {
    '@type': 'ItemList',
    '@id': u('/#saiba-mais'),
    name: 'Saiba mais sobre meteoritos',
    itemListElement: articles.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Article', headline: a.title, url: a.href, description: a.excerpt, image: u(a.image.src), inLanguage: site.lang, publisher: { '@id': ORG } },
    })),
  };

  const podcast = {
    '@type': 'PodcastSeries',
    '@id': u('/#podcast'),
    name: 'Podcast Meteoríticas',
    url: site.social.spotify,
    inLanguage: site.lang,
    author: { '@id': ORG },
  };

  // O vídeo em destaque fica só como link: o YouTube já publica os dados
  // estruturados dele (VideoObject exige data de envio, que não temos aqui).
  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, webpage, breadcrumb, ...people, newsList, learnList, podcast],
  };
}
