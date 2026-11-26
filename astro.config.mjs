import { defineConfig } from 'astro/config';

// Site statique : `npm run build` génère le dossier dist/, à déposer chez l'hébergeur.
export default defineConfig({
  // site: 'https://www.bloom.fr', // à renseigner à la mise en ligne
  // Dossier de base : "/" par défaut ; GitHub Pages fournit BASE_PATH ("/bloom-page-cms").
  base: process.env.BASE_PATH || '/',
  compressHTML: true,
  build: { inlineStylesheets: 'never' },
});
