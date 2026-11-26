import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

// Les contenus (src/content) stockent le chemin écrit par Pages CMS : "/src/assets/images/fichier.png".
const files = import.meta.glob<ImageMetadata>('/src/assets/images/*.{png,jpg,jpeg,webp,avif,gif}', {
  eager: true,
  import: 'default',
});

export type Resolved = { src: string; srcset?: string };

/** Transforme un chemin de contenu en image optimisée (WebP, plusieurs largeurs). Les URL externes passent telles quelles. */
export async function resolveImage(path: string | undefined | null, widths: number[] = [500, 800, 1080, 1600]): Promise<Resolved | null> {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return { src: path };
  const key = path.startsWith('/') ? path : '/' + path;
  const meta = files[key] ?? files['/src/assets/images/' + key.split('/').pop()];
  if (!meta) throw new Error(`Image introuvable dans src/assets/images : ${path}`);
  const ws = widths.filter((w) => w < meta.width);
  ws.push(meta.width);
  const out = await getImage({ src: meta, widths: ws, format: 'webp', quality: 82 });
  return { src: out.src, srcset: ws.length > 1 ? out.srcSet.attribute : undefined };
}
