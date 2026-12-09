// Coleções de conteúdo lidas dos mesmos arquivos que o Keystatic edita.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = './src/content';
const texto = z.string().nullish().transform((v) => v ?? '');
const opcional = z.string().nullish().transform((v) => v || undefined);
const data = z.union([z.string(), z.date()]).transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10)));

const configuracoes = defineCollection({
  loader: glob({ pattern: 'configuracoes.yaml', base }),
  schema: z.object({
    nome: z.string(),
    slogan: texto,
    tituloSEO: z.string(),
    descricaoSEO: z.string(),
    palavrasChave: z.array(z.string()).default([]),
    email: texto,
    emailAlternativo: texto,
    telefone: texto,
    telefoneExibicao: texto,
    whatsapp: texto,
    instagram: texto,
    facebook: texto,
    youtube: texto,
    spotify: texto,
    flickr: texto,
  }),
});

const inicio = defineCollection({
  loader: glob({ pattern: 'inicio.yaml', base }),
  schema: z.object({
    hero: z.object({ titulo: z.string(), subtitulo: texto, texto: texto }),
    noticias: z.object({ titulo: z.string() }),
    teste: z.object({ titulo: z.string(), texto: texto, link: texto, botao: texto }),
    et: z.object({ titulo: z.string(), destaque: texto, texto: texto, link: texto }),
    meteoritos: z.object({ titulo: z.string(), texto: texto, tipos: z.array(z.string()).default([]), link: texto, legenda: texto }),
    videos: z.object({ titulo: z.string(), texto: texto, youtubeId: texto, descricaoImagem: texto, playlist: texto }),
    downloads: z.object({
      titulo: z.string(),
      texto: texto,
      itens: z.array(z.object({ titulo: z.string(), link: texto, icone: z.enum(['slides', 'doc', 'cap', 'star']).default('doc') })).default([]),
    }),
    contato: z.object({ titulo: z.string(), texto: texto }),
  }),
});

const contador = defineCollection({
  loader: glob({ pattern: 'contador.yaml', base }),
  schema: z.object({
    titulo: texto,
    rochosos: z.number().int(),
    metalicos: z.number().int(),
    mistos: z.number().int(),
  }),
});

const noticias = defineCollection({
  loader: glob({ pattern: '*.mdoc', base: `${base}/noticias` }),
  schema: ({ image }) => z.object({
    titulo: z.string(),
    data,
    categoria: z.string().default('Meteoritos no mundo'),
    resumo: z.string(),
    imagem: image().nullish(),
    textoAlternativo: texto,
    selo: texto,
    linkExterno: opcional,
  }),
});

const artigos = defineCollection({
  loader: glob({ pattern: '*.mdoc', base: `${base}/artigos` }),
  schema: ({ image }) => z.object({
    titulo: z.string(),
    resumo: z.string(),
    imagem: image().nullish(),
    textoAlternativo: texto,
    destaque: z.boolean().default(true),
    ordem: z.number().int().nullish().transform((v) => v ?? 10),
    linkExterno: opcional,
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '*.mdoc', base: `${base}/paginas` }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
  }),
});

const equipe = defineCollection({
  loader: glob({ pattern: '*.yaml', base: `${base}/equipe` }),
  schema: ({ image }) => z.object({
    nome: z.string(),
    cargo: texto,
    bio: texto,
    foto: image(),
    afiliacao: opcional,
    ordem: z.number().int().nullish().transform((v) => v ?? 10),
  }),
});

export const collections = { configuracoes, inicio, contador, noticias, artigos, paginas, equipe };
