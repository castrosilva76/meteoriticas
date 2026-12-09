// Painel de edição: /keystatic
// Salva direto no GitHub: cada "Save" vira um commit no repositório, e a
// Cloudflare publica o site de novo sozinha.
// `npm run dev:local` edita só os arquivos do seu computador, sem GitHub.
import { config, fields, collection, singleton } from '@keystatic/core';

const local = import.meta.env.MODE === 'arquivos';

const markdoc = (dir: string) =>
  fields.markdoc({
    label: 'Texto da página',
    description: 'Deixe vazio se o item só aponta para um link externo.',
    options: {
      image: { directory: `src/assets/${dir}`, publicPath: `../../assets/${dir}/` },
    },
  });

const linkExterno = fields.url({
  label: 'Link externo (opcional)',
  description: 'Se preenchido, o cartão abre este endereço em vez de uma página própria no site.',
});

export default config({
  storage: local
    ? { kind: 'local' }
    : { kind: 'github', repo: { owner: 'castrosilva76', name: 'meteoriticas' } },

  ui: {
    brand: { name: 'Meteoríticas' },
    navigation: {
      'Página inicial': ['inicio', 'contador'],
      Conteúdo: ['noticias', 'artigos', 'paginas'],
      Pessoas: ['equipe'],
      Site: ['configuracoes'],
    },
  },

  singletons: {
    configuracoes: singleton({
      label: 'Configurações do site',
      path: 'src/content/configuracoes',
      format: { data: 'yaml' },
      schema: {
        nome: fields.text({ label: 'Nome do site', validation: { isRequired: true } }),
        slogan: fields.text({ label: 'Slogan' }),
        tituloSEO: fields.text({ label: 'Título para o Google', description: 'Aparece na aba do navegador e nos resultados de busca (até ~60 caracteres).', validation: { isRequired: true, length: { max: 70 } } }),
        descricaoSEO: fields.text({ label: 'Descrição para o Google', description: 'Resumo que aparece nos resultados de busca e ao compartilhar o link (até ~160 caracteres).', multiline: true, validation: { isRequired: true, length: { max: 200 } } }),
        palavrasChave: fields.array(fields.text({ label: 'Palavra-chave' }), { label: 'Palavras-chave', itemLabel: (p) => p.value }),
        email: fields.text({ label: 'E-mail principal' }),
        emailAlternativo: fields.text({ label: 'E-mail alternativo' }),
        telefone: fields.text({ label: 'Telefone (formato internacional)', description: 'Ex.: +55-21-98828-5896' }),
        telefoneExibicao: fields.text({ label: 'Telefone como aparece no site', description: 'Ex.: (21) 98828-5896' }),
        whatsapp: fields.url({ label: 'Link do WhatsApp' }),
        instagram: fields.url({ label: 'Instagram' }),
        facebook: fields.url({ label: 'Facebook' }),
        youtube: fields.url({ label: 'YouTube' }),
        spotify: fields.url({ label: 'Podcast (Spotify)' }),
        flickr: fields.url({ label: 'Galeria (Flickr)' }),
      },
    }),

    inicio: singleton({
      label: 'Textos da página inicial',
      path: 'src/content/inicio',
      format: { data: 'yaml' },
      schema: {
        hero: fields.object({
          titulo: fields.text({ label: 'Título' }),
          subtitulo: fields.text({ label: 'Subtítulo' }),
          texto: fields.text({ label: 'Texto de apresentação', multiline: true }),
        }, { label: 'Topo da página' }),
        noticias: fields.object({
          titulo: fields.text({ label: 'Título da seção' }),
        }, { label: 'Notícias' }),
        teste: fields.object({
          titulo: fields.text({ label: 'Título' }),
          texto: fields.text({ label: 'Texto', multiline: true }),
          link: fields.text({ label: 'Link do botão', description: 'Endereço completo ou caminho do site, ex.: /teste-e-um-meteorito/' }),
          botao: fields.text({ label: 'Texto do botão' }),
        }, { label: 'Teste: é um meteorito?' }),
        et: fields.object({
          titulo: fields.text({ label: 'Título' }),
          destaque: fields.text({ label: 'Frase em destaque', multiline: true }),
          texto: fields.text({ label: 'Texto', multiline: true }),
          link: fields.text({ label: 'Link “Leia mais”' }),
        }, { label: 'Tem um ET em seu quintal?' }),
        meteoritos: fields.object({
          titulo: fields.text({ label: 'Título' }),
          texto: fields.text({ label: 'Texto', multiline: true }),
          tipos: fields.array(fields.text({ label: 'Tipo' }), { label: 'Tipos de meteorito', itemLabel: (p) => p.value }),
          link: fields.text({ label: 'Link “Leia mais”' }),
          legenda: fields.text({ label: 'Legenda da imagem' }),
        }, { label: 'Meteoritos' }),
        videos: fields.object({
          titulo: fields.text({ label: 'Título' }),
          texto: fields.text({ label: 'Texto', multiline: true }),
          youtubeId: fields.text({ label: 'ID do vídeo em destaque no YouTube', description: 'O código depois de youtu.be/ — ex.: KQbDWYvLTsY' }),
          descricaoImagem: fields.text({ label: 'Descrição da imagem do vídeo (acessibilidade)' }),
          playlist: fields.text({ label: 'Link da lista de reprodução' }),
        }, { label: 'Vídeos' }),
        downloads: fields.object({
          titulo: fields.text({ label: 'Título' }),
          texto: fields.text({ label: 'Texto' }),
          itens: fields.array(
            fields.object({
              titulo: fields.text({ label: 'Nome' }),
              link: fields.text({ label: 'Link' }),
              icone: fields.select({
                label: 'Ícone',
                options: [
                  { label: 'Apresentação', value: 'slides' },
                  { label: 'Documento', value: 'doc' },
                  { label: 'Capelo (acadêmico)', value: 'cap' },
                  { label: 'Estrela', value: 'star' },
                ],
                defaultValue: 'doc',
              }),
            }),
            { label: 'Cartões de download', itemLabel: (p) => p.fields.titulo.value },
          ),
        }, { label: 'Downloads' }),
        contato: fields.object({
          titulo: fields.text({ label: 'Título' }),
          texto: fields.text({ label: 'Texto' }),
        }, { label: 'Fale conosco' }),
      },
    }),

    contador: singleton({
      label: 'Contador de meteoritos brasileiros',
      path: 'src/content/contador',
      format: { data: 'yaml' },
      schema: {
        titulo: fields.text({ label: 'Título', defaultValue: 'Meteoritos brasileiros' }),
        rochosos: fields.integer({ label: 'Rochosos', validation: { min: 0, isRequired: true } }),
        metalicos: fields.integer({ label: 'Metálicos', validation: { min: 0, isRequired: true } }),
        mistos: fields.integer({ label: 'Mistos (metalo-rochosos)', validation: { min: 0, isRequired: true } }),
      },
    }),
  },

  collections: {
    noticias: collection({
      label: 'Notícias',
      slugField: 'titulo',
      path: 'src/content/noticias/*',
      format: { contentField: 'conteudo' },
      entryLayout: 'content',
      columns: ['titulo', 'data'],
      schema: {
        titulo: fields.slug({ name: { label: 'Título' }, slug: { label: 'Endereço da página', description: 'Parte final da URL, ex.: meteoritos.com.br/<endereço>/' } }),
        data: fields.date({ label: 'Data de publicação', validation: { isRequired: true }, defaultValue: { kind: 'today' } }),
        categoria: fields.select({
          label: 'Categoria',
          options: [
            { label: 'Meteoritos no mundo', value: 'Meteoritos no mundo' },
            { label: 'Meteoritos no Brasil', value: 'Meteoritos no Brasil' },
            { label: 'Astronomia', value: 'Astronomia' },
            { label: 'Eventos', value: 'Eventos' },
          ],
          defaultValue: 'Meteoritos no mundo',
        }),
        resumo: fields.text({ label: 'Resumo', description: 'Aparece no cartão e no Google.', multiline: true, validation: { isRequired: true } }),
        imagem: fields.image({ label: 'Imagem', directory: 'src/assets/noticias', publicPath: '../../assets/noticias/' }),
        textoAlternativo: fields.text({ label: 'Descrição da imagem (acessibilidade e Google)' }),
        selo: fields.text({ label: 'Selo (quando não houver imagem)', description: 'Texto curto mostrado no lugar da imagem, ex.: VII' }),
        linkExterno,
        conteudo: markdoc('noticias'),
      },
    }),

    artigos: collection({
      label: 'Saiba mais (artigos)',
      slugField: 'titulo',
      path: 'src/content/artigos/*',
      format: { contentField: 'conteudo' },
      entryLayout: 'content',
      columns: ['titulo', 'ordem'],
      schema: {
        titulo: fields.slug({ name: { label: 'Título' }, slug: { label: 'Endereço da página' } }),
        resumo: fields.text({ label: 'Resumo', multiline: true, validation: { isRequired: true } }),
        imagem: fields.image({ label: 'Imagem', directory: 'src/assets/artigos', publicPath: '../../assets/artigos/' }),
        textoAlternativo: fields.text({ label: 'Descrição da imagem' }),
        destaque: fields.checkbox({ label: 'Mostrar como cartão na página inicial', description: 'Desmarcado, aparece só em “Mais leituras”.', defaultValue: true }),
        ordem: fields.integer({ label: 'Ordem', description: 'Números menores aparecem primeiro.', defaultValue: 10 }),
        linkExterno,
        conteudo: markdoc('artigos'),
      },
    }),

    paginas: collection({
      label: 'Páginas',
      slugField: 'titulo',
      path: 'src/content/paginas/*',
      format: { contentField: 'conteudo' },
      entryLayout: 'content',
      schema: {
        titulo: fields.slug({ name: { label: 'Título' }, slug: { label: 'Endereço da página' } }),
        descricao: fields.text({ label: 'Descrição para o Google', multiline: true, validation: { isRequired: true, length: { max: 200 } } }),
        conteudo: fields.markdoc({
          label: 'Conteúdo',
          options: { image: { directory: 'src/assets/paginas', publicPath: '../../assets/paginas/' } },
        }),
      },
    }),

    equipe: collection({
      label: 'Equipe',
      slugField: 'nome',
      path: 'src/content/equipe/*',
      format: { data: 'yaml' },
      columns: ['nome', 'cargo', 'ordem'],
      schema: {
        nome: fields.slug({ name: { label: 'Nome' } }),
        cargo: fields.text({ label: 'Formação / cargo' }),
        bio: fields.text({ label: 'Descrição', multiline: true }),
        foto: fields.image({ label: 'Foto', directory: 'src/assets/equipe', publicPath: '../../assets/equipe/', validation: { isRequired: true } }),
        afiliacao: fields.text({ label: 'Instituição (para o Google)', description: 'Opcional. Ex.: Instituto de Física – UFRJ' }),
        ordem: fields.integer({ label: 'Ordem', description: 'Números menores aparecem primeiro.', defaultValue: 10 }),
      },
    }),
  },
});
