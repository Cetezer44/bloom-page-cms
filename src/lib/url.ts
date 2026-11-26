// Préfixe les chemins des fichiers de public/ avec le dossier de base du site
// ("/" en production, "/bloom-page-cms" sur GitHub Pages).
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => base + path;
