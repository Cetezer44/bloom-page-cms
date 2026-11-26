import { defineConfig } from 'astro/config';

// Site statique : `npm run build` génère le dossier dist/, à déposer chez l'hébergeur.
export default defineConfig({
  // site: 'https://www.bloom.fr', // à renseigner à la mise en ligne
  compressHTML: true,
  build: { inlineStylesheets: 'never' },
});
