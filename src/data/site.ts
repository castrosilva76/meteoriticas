// Estrutura fixa do site. O conteúdo editável fica em src/content/ (painel /keystatic).
// O submenu "Saiba mais" é montado a partir dos artigos cadastrados no painel.

export const LANG = 'pt-BR';
export const LOCALE = 'pt_BR';
export const THEME_COLOR = '#060a1a';
export const PARENT_ORG = { name: 'Universidade Federal do Rio de Janeiro (UFRJ)', url: 'https://ufrj.br/' };

const WP = 'https://www.meteoritos.com.br';

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { pill?: boolean; children?: NavLink[] | 'artigos' | 'downloads' };

export const nav: NavItem[] = [
  { label: 'Teste: é um meteorito?', href: '/#teste', pill: true },
  { label: 'Notícias', href: '/noticias/' },
  { label: 'Meteoritos', href: '/#meteoritos' },
  {
    label: 'Vídeos', href: '/#videos',
    children: [
      { label: 'Vídeo em destaque', href: '/#videos' },
      { label: 'Lista de reprodução', href: `${WP}/lista-de-reproducao/` },
    ],
  },
  { label: 'Galeria', href: 'https://www.flickr.com/photos/198249153@N03/albums' },
  { label: 'Saiba mais', href: '/#saiba-mais', children: 'artigos' },
  { label: 'Downloads', href: '/#downloads', children: 'downloads' },
  {
    label: 'Eventos', href: `${WP}/eimv/`,
    children: [
      { label: 'Encontro Internacional de Meteoritos e Vulcões', href: `${WP}/eimv/` },
      { label: 'Encontro Nacional de Astronomia', href: `${WP}/enast/` },
    ],
  },
  {
    label: 'Fale conosco', href: '/#contato',
    children: [
      { label: 'Contato', href: '/#contato' },
      { label: 'Equipe', href: '/#equipe' },
    ],
  },
];
