import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Colores de software (--c) que se alternan como fondo de las imágenes de los artículos. */
export const POST_COLORS = ['var(--pms)', 'var(--erp)', 'var(--pos)'] as const;

/** Devuelve la imagen propia `public/images/v2/blog-<slug>.webp` si existe; si no, la de Sanity. */
export function postImage(slug: string | undefined, sanityUrl?: string | null): string | null {
  if (slug) {
    const own = `/images/v2/blog-${slug}.webp`;
    if (existsSync(join(process.cwd(), 'public', own))) return own;
  }
  return sanityUrl || null;
}

/** Color estable por categoría (o por índice si no hay categoría). */
export function postColor(category: string | undefined | null, index: number): string {
  if (!category) return POST_COLORS[index % POST_COLORS.length];
  let h = 0;
  for (const ch of category) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return POST_COLORS[h % POST_COLORS.length];
}
