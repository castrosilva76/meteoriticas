import { defineMarkdocConfig, nodes } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  nodes: {
    // O layout já envolve o texto em <article>; não precisa de outro.
    document: { ...nodes.document, render: null },
  },
});
