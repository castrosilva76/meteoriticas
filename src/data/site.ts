// Todo o conteúdo do site fica aqui: edite este arquivo para atualizar textos,
// notícias, equipe, links e o contador de meteoritos.
import type { ImageMetadata } from 'astro';

import bendego from '../assets/img/bendego.jpg';
import brasilDesconhece from '../assets/img/brasil-desconhece.jpg';
import distribuicao from '../assets/img/distribuicao.jpg';
import impactos from '../assets/img/impactos.jpg';
import noticiaQueda from '../assets/img/noticia-queda.jpg';
import noticiaSombra from '../assets/img/noticia-sombra-zero.jpg';
import amanda from '../assets/img/equipe-amanda.jpg';
import beth from '../assets/img/equipe-beth.jpg';
import diana from '../assets/img/equipe-diana.jpg';
import edson from '../assets/img/equipe-edson.jpg';
import felipe from '../assets/img/equipe-felipe.jpg';
import noeli from '../assets/img/equipe-noeli.jpg';
import sara from '../assets/img/equipe-sara.jpg';
import sarah from '../assets/img/equipe-sarah.jpg';
import wania from '../assets/img/equipe-wania.jpg';

const WP = 'https://www.meteoritos.com.br';

export const site = {
  name: 'Meteoríticas',
  tagline: 'Astronomia & Meteoritos',
  title: 'Meteoríticas – Astronomia & Meteoritos',
  description:
    'Divulgação científica sobre meteoritos e astronomia do Museu Nacional e da UFRJ: notícias, teste “É um meteorito?”, meteoritos brasileiros, vídeos, artigos e a equipe das Meteoríticas.',
  keywords: [
    'meteoritos', 'meteorito', 'astronomia', 'meteoritos brasileiros', 'Bendegó',
    'Museu Nacional', 'UFRJ', 'como identificar meteorito', 'crateras de impacto', 'divulgação científica',
  ],
  locale: 'pt_BR',
  lang: 'pt-BR',
  themeColor: '#060a1a',
  email: 'meteoritos@mn.ufrj.br',
  emailAlt: 'meteoriticas@ov.ufrj.br',
  phone: '+55-21-98828-5896',
  phoneDisplay: '(21) 98828-5896',
  whatsapp: 'https://wa.me/5521988285896',
  foundingLocation: 'Rio de Janeiro, RJ, Brasil',
  parentOrganization: {
    name: 'Universidade Federal do Rio de Janeiro (UFRJ)',
    url: 'https://ufrj.br/',
  },
  social: {
    instagram: 'https://www.instagram.com/meteoriticas.br/',
    facebook: 'https://www.facebook.com/meteoriticas',
    youtube: 'https://www.youtube.com/@Meteoriticas',
    spotify: 'https://open.spotify.com/show/0BVOJPX7W0RWFBghnEO8PL',
    flickr: 'https://www.flickr.com/photos/198249153@N03/albums',
  },
};

export type NavItem = { label: string; href: string; pill?: boolean; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: 'Teste: é um meteorito?', href: '/#teste', pill: true },
  { label: 'Notícias', href: '/#noticias' },
  { label: 'Meteoritos', href: '/#meteoritos' },
  {
    label: 'Vídeos', href: '/#videos',
    children: [
      { label: 'Vídeo em destaque', href: '/#videos' },
      { label: 'Lista de reprodução', href: `${WP}/lista-de-reproducao/` },
    ],
  },
  { label: 'Galeria', href: 'https://www.flickr.com/photos/198249153@N03/albums' },
  {
    label: 'Saiba mais', href: '/#saiba-mais',
    children: [
      { label: 'Impactos meteoríticos no Brasil', href: `${WP}/impactos-meteoriticos-no-brasil/` },
      { label: 'Distribuição de meteoritos', href: `${WP}/distribuicao-de-meteoritos/` },
      { label: 'Brasil desconhece seus meteoritos', href: `${WP}/brasil-desconhece-seus-meteoritos/` },
      { label: 'Meteorito de Bendegó', href: `${WP}/meteorito-de-bendego/` },
      { label: 'Meteorito de Ibitira', href: `${WP}/meteorito-de-ibitira/` },
      { label: 'Perguntas mais frequentes', href: `${WP}/perguntas-mais-frequentes/` },
      { label: 'Links úteis', href: `${WP}/links-uteis/` },
    ],
  },
  {
    label: 'Downloads', href: '/#downloads',
    children: [
      { label: 'Apresentações & pôsteres', href: `${WP}/apresentacoes-posteres/` },
      { label: 'Artigos & resumos', href: `${WP}/artigos-resumos/` },
      { label: 'Trabalhos acadêmicos', href: `${WP}/trabalhos-academicos/` },
      { label: 'Extras', href: `${WP}/extras/` },
    ],
  },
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

export type News = {
  title: string; category: string; date: string; excerpt: string; href: string;
  image?: ImageMetadata; imageAlt?: string; badge?: string;
};

export const news: News[] = [
  {
    title: 'VII Encontro Internacional de Meteoritos e Impactitos',
    category: 'Meteoritos no mundo', date: '2026-05-25',
    excerpt: 'Welcome to the VII Encontro Internacional de Meteoritos e Impactitos! It is with…',
    href: `${WP}/workshop/`, badge: 'VII',
  },
  {
    title: 'Incrível! O exato momento da queda de um meteorito',
    category: 'Meteoritos no mundo', date: '2025-01-15',
    excerpt: 'Imagina você sair para dar uma voltinha e encontrar um buraco na tua…',
    href: `${WP}/incrivel-exato-momento-da-queda-de-um-meteorito/`,
    image: noticiaQueda, imageAlt: 'Piso de pedra com marca de impacto em forma de estrela deixada pela queda de um meteorito',
  },
  {
    title: 'Dia de sombra zero “Lahaina Noon”',
    category: 'Astronomia', date: '2024-12-06',
    excerpt: 'Você quer descobrir que dia vai poder observar a sombra zero da sua…',
    href: `${WP}/dia-de-sombra-zero-lahaina-noon/`,
    image: noticiaSombra, imageAlt: 'Obelisco ao meio-dia com o texto “Descubra o dia de sombra zero em sua cidade”',
  },
];

export type Article = { title: string; excerpt: string; href: string; image: ImageMetadata; imageAlt: string };

export const articles: Article[] = [
  {
    title: 'Impactos meteoríticos no Brasil',
    excerpt: 'Impactos meteoríticos são um raro tipo de processo geológico que, por suas características extremas de pressão e temperatura, são capazes de promover transformações permanentes em rochas crustais. As marcas resultantes são as estruturas denominadas “crateras de impacto”.',
    href: `${WP}/impactos-meteoriticos-no-brasil/`, image: impactos,
    imageAlt: 'Mapa geológico do Brasil com as estruturas de impacto comprovadas e não comprovadas',
  },
  {
    title: 'Distribuição de meteoritos',
    excerpt: 'Os meteoritos cujas quedas são observadas são chamados de “quedas”; quando são encontrados sem estarem relacionados a uma queda, são considerados “achados”. Apesar dos meteoritos caírem aleatoriamente na Terra, sua recuperação varia muito de uma região para outra…',
    href: `${WP}/distribuicao-de-meteoritos/`, image: distribuicao,
    imageAlt: 'Mapa da América do Sul com os locais onde foram encontrados meteoritos brasileiros',
  },
  {
    title: 'Brasil desconhece seus meteoritos',
    excerpt: 'Carência de informação e legislação, além de condições naturais adversas, faz com que o número de exemplares de meteoritos no Brasil ainda seja reduzido em comparação a outros países. O Brasil tem 77 meteoritos reconhecidos pela Ciência…',
    href: `${WP}/brasil-desconhece-seus-meteoritos/`, image: brasilDesconhece,
    imageAlt: 'Gráfico do número de meteoritos brasileiros reconhecidos de 1888 a 2023',
  },
  {
    title: 'Meteorito de Bendegó',
    excerpt: 'O Bendegó é o maior meteorito brasileiro conhecido até o momento. Pesa 5,36 toneladas e mede 2,15 m x 1,5 m x 65 cm. De formato meio achatado, lembra uma sela de montaria. Trata-se de uma massa compacta, composta principalmente de ferro e níquel…',
    href: `${WP}/meteorito-de-bendego/`, image: bendego,
    imageAlt: 'O meteorito de Bendegó exposto sobre pedestal de mármore no Museu Nacional',
  },
];

export const moreReading = [
  { label: 'Meteorito de Ibitira', href: `${WP}/meteorito-de-ibitira/` },
  { label: 'Perguntas mais frequentes', href: `${WP}/perguntas-mais-frequentes/` },
  { label: 'Links úteis', href: `${WP}/links-uteis/` },
];

export const downloads = [
  { title: 'Apresentações & pôsteres', href: `${WP}/apresentacoes-posteres/`, icon: 'slides' },
  { title: 'Artigos & resumos', href: `${WP}/artigos-resumos/`, icon: 'doc' },
  { title: 'Trabalhos acadêmicos', href: `${WP}/trabalhos-academicos/`, icon: 'cap' },
  { title: 'Extras', href: `${WP}/extras/`, icon: 'star' },
] as const;

export const meteoriteCount = { rochosos: 38, metalicos: 39, mistos: 1 };

export const video = {
  title: 'Maria Elizabeth Zucolotto fala sobre meteoritos na TV',
  youtubeId: 'KQbDWYvLTsY',
  playlist: `${WP}/lista-de-reproducao/`,
};

export type Member = { name: string; role: string; bio: string; photo: ImageMetadata; affiliation?: string };

export const team: Member[] = [
  { name: 'Maria Elizabeth Zucolotto', role: 'Astrônoma', bio: 'Setor de Meteorítica do Museu Nacional (MN/UFRJ); Curadora da Coleção de Meteoritos do MN/UFRJ', photo: beth, affiliation: 'Museu Nacional – UFRJ' },
  { name: 'Amanda Araujo Tosi', role: 'Química', bio: 'Doutora em Geologia da UFRJ; Técnica no Laboratório de Microssonda Eletrônica (LABSONDA/IGEO/UFRJ)', photo: amanda, affiliation: 'Instituto de Geociências – UFRJ' },
  { name: 'Diana Paula de Pinho Andrade', role: 'Astroquímica', bio: 'Laboratório de Análise de Material Espacial (LaMEsp/UFRJ); Professora no Observatório do Valongo (OV/UFRJ)', photo: diana, affiliation: 'Observatório do Valongo – UFRJ' },
  { name: 'Sarah Maciel', role: 'Publicitária', bio: 'Especialista em Mídias Sociais; Atua como Gestora de Mídias Sociais', photo: sarah },
  { name: 'Edson Jequecene', role: 'Estudante de Física', bio: 'Astrônomo amador e divulgador científico', photo: edson },
  { name: 'Sara Nunes Soares', role: 'Geógrafa', bio: 'Técnica no Laboratório de Geotecnia Professor Jacques de Medina do Instituto Alberto Luiz Coimbra de Pós-graduação e Pesquisa de Engenharia (LABGEO/COPPE/UFRJ)', photo: sara, affiliation: 'COPPE – UFRJ' },
  { name: 'Wania Wolff', role: 'Física', bio: 'Professora no Instituto de Física (IF/UFRJ); Atua na área de Física Experimental, com ênfase em Física Atômica/Molecular e Astroquímica', photo: wania, affiliation: 'Instituto de Física – UFRJ' },
  { name: 'Noeli Piedade de Almeida', role: 'Licenciada em Geografia', bio: 'Professora de Geografia e Ensino de Astronomia; Astrônoma Amadora', photo: noeli },
  { name: 'Felipe Abrahão Monteiro', role: 'Geólogo', bio: 'Doutor em Geologia pela UFRJ; Webmaster & Web-designer', photo: felipe, affiliation: 'UFRJ' },
];

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
