// Acesso ao conteúdo editado no Keystatic.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

const unico = async <C extends 'configuracoes' | 'inicio' | 'contador'>(c: C) => {
  const all = await getCollection(c);
  if (!all[0]) throw new Error(`Conteúdo "${c}" não encontrado em src/content/${c}.yaml`);
  return all[0].data as CollectionEntry<C>['data'];
};

export const getConfig = () => unico('configuracoes');
export const getInicio = () => unico('inicio');
export const getContador = () => unico('contador');

export const getNoticias = async () =>
  (await getCollection('noticias')).sort((a, b) => b.data.data.localeCompare(a.data.data));

export const getArtigos = async () =>
  (await getCollection('artigos')).sort((a, b) => a.data.ordem - b.data.ordem || a.data.titulo.localeCompare(b.data.titulo));

export const getEquipe = async () =>
  (await getCollection('equipe')).sort((a, b) => a.data.ordem - b.data.ordem || a.data.nome.localeCompare(b.data.nome));

export const getPaginas = () => getCollection('paginas');

export { getEntry };

/** Endereço do item: o link externo, se houver; senão a página própria no site. */
export const hrefDe = (e: { id: string; data: { linkExterno?: string } }) => e.data.linkExterno ?? `/${e.id}/`;

export const ehExterno = (href: string) => /^https?:/.test(href);

export const formatarData = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

export const socials = (c: Awaited<ReturnType<typeof getConfig>>) =>
  [c.instagram, c.facebook, c.youtube, c.spotify, c.flickr].filter(Boolean);
