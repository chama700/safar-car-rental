import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { img, srcSet } from '../../lib/img'

interface ImgProps {
  id: string
  alt: string
  /** height / width ratio to request from the CDN (crops server-side) */
  ratio?: number
  sizes?: string
  priority?: boolean
  className?: string
  style?: CSSProperties
  pos?: string
  q?: number
  widths?: number[]
}

/** Responsive Unsplash image with a soft fade-in once decoded. */
export function Img({ id, alt, ratio, sizes = '100vw', priority, className, style, pos, q = 78, widths }: ImgProps) {
  const ref = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (el?.complete && el.naturalWidth > 0) setLoaded(true)
  }, [id])

  return (
    <img
      ref={ref}
      src={img(id, { w: 1440, h: ratio ? Math.round(1440 * ratio) : undefined, q })}
      srcSet={srcSet(id, ratio, q, widths)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      // @ts-expect-error fetchpriority is valid HTML but missing from React 18 types
      fetchpriority={priority ? 'high' : undefined}
      onLoad={() => setLoaded(true)}
      className={['img-fade', loaded && 'is-loaded', className].filter(Boolean).join(' ')}
      style={{ objectPosition: pos, ...style }}
      draggable={false}
    />
  )
}
