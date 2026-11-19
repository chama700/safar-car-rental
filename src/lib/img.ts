/**
 * Unsplash image helpers.
 * All photography is served from images.unsplash.com (imgix) so we can request
 * exactly the width/quality we need and let the CDN negotiate AVIF/WebP.
 */
const BASE = 'https://images.unsplash.com/'

export const WIDTHS = [480, 768, 1080, 1440, 1920, 2560] as const

export interface ImgOptions {
  w?: number
  h?: number
  q?: number
  /** crop focus, e.g. 'entropy' | 'center' | 'edges' */
  crop?: string
}

export function img(id: string, { w = 1440, h, q = 78, crop }: ImgOptions = {}) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) })
  if (h) params.set('h', String(h))
  if (crop) params.set('crop', crop)
  return `${BASE}${id}?${params.toString()}`
}

/** Build a srcset string; when `ratio` is given (h / w) each candidate is cropped to it. */
export function srcSet(id: string, ratio?: number, q = 78, widths: readonly number[] = WIDTHS) {
  return widths
    .map((w) => `${img(id, { w, h: ratio ? Math.round(w * ratio) : undefined, q })} ${w}w`)
    .join(', ')
}
