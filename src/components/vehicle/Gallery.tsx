import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import type { VehicleImage } from '../../data/vehicles'
import { Img } from '../ui/Img'
import { ArrowLeft, ArrowRight, Close, Expand } from '../ui/Icons'
import { EASE } from '../ui/Reveal'
import { pad2 } from '../../lib/format'
import { useScrollLock } from '../../lib/hooks'

const slide = {
  enter: (d: number) => ({ clipPath: d > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', scale: 1.08 }),
  center: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  exit: { opacity: 0.999 },
}

/** Large stage + thumbnails + fullscreen lightbox. Keyboard, swipe and click all work. */
export function Gallery({ images, name }: { images: VehicleImage[]; name: string }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const [open, setOpen] = useState(false)
  useScrollLock(open)

  const go = useCallback(
    (n: number) =>
      setState(([i]) => {
        const next = (n + images.length) % images.length
        return [next, n > i || (i === images.length - 1 && next === 0) ? 1 : -1]
      }),
    [images.length],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') go(index + 1)
      if (e.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(index + 1)
    else if (info.offset.x > 60) go(index - 1)
  }

  const current = images[index]

  return (
    <div className="gallery">
      <div
        className="gallery__stage"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${name} photographs`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(index + 1)
          if (e.key === 'ArrowLeft') go(index - 1)
        }}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            className="gallery__slide"
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={onDragEnd}
          >
            <Img id={current.id} alt={current.alt} ratio={0.6} sizes="(max-width: 1080px) 100vw, 64vw" priority={index === 0} pos={current.pos} />
          </motion.div>
        </AnimatePresence>

        <div className="gallery__ui">
          <span className="gallery__count mono">
            {pad2(index + 1)} <span className="dim">/ {pad2(images.length)}</span>
          </span>
          <div className="gallery__btns">
            <button onClick={() => go(index - 1)} aria-label="Previous photo">
              <ArrowLeft />
            </button>
            <button onClick={() => go(index + 1)} aria-label="Next photo">
              <ArrowRight />
            </button>
            <button onClick={() => setOpen(true)} aria-label="View fullscreen">
              <Expand />
            </button>
          </div>
        </div>
        <div className="gallery__progress" aria-hidden>
          <motion.span animate={{ scaleX: (index + 1) / images.length }} transition={{ duration: 0.8, ease: EASE }} />
        </div>
      </div>

      <ul className="gallery__thumbs" role="tablist" aria-label="Choose photo">
        {images.map((im, i) => (
          <li key={im.id}>
            <button
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1}: ${im.alt}`}
              className={`gallery__thumb${i === index ? ' is-active' : ''}`}
              onClick={() => go(i)}
            >
              <Img id={im.id} alt="" ratio={0.66} sizes="200px" widths={[480]} pos={im.pos} />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${name} — fullscreen gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={index}
                className="lightbox__img"
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={onDragEnd}
              >
                <Img id={current.id} alt={current.alt} sizes="100vw" widths={[1080, 1440, 1920, 2560]} q={82} style={{ objectFit: 'contain' }} />
              </motion.div>
            </AnimatePresence>
            <div className="lightbox__bar">
              <span className="mono">
                {name} — {pad2(index + 1)} / {pad2(images.length)}
              </span>
              <div className="gallery__btns">
                <button onClick={() => go(index - 1)} aria-label="Previous photo">
                  <ArrowLeft />
                </button>
                <button onClick={() => go(index + 1)} aria-label="Next photo">
                  <ArrowRight />
                </button>
                <button onClick={() => setOpen(false)} aria-label="Close gallery" autoFocus>
                  <Close />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
