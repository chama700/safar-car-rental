import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { TESTIMONIALS } from '../../data/content'
import { EASE, Reveal } from '../ui/Reveal'
import { ArrowLeft, ArrowRight, Star } from '../ui/Icons'
import { pad2 } from '../../lib/format'
import { Img } from '../ui/Img'

const DURATION = 7

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()
  const running = inView && !paused && !reduce
  const t = TESTIMONIALS[index]

  const go = useCallback((n: number, d = 1) => {
    setDir(d)
    setIndex((n + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => go(index + 1, 1), DURATION * 1000)
    return () => clearTimeout(id)
  }, [running, index, go])

  const words = t.quote.split(' ')

  return (
    <section
      ref={ref}
      className="testi section"
      aria-roledescription="carousel"
      aria-label="Guest testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container">
        <div className="testi__head">
          <Reveal>
            <span className="eyebrow">Guest book</span>
          </Reveal>
          <Reveal delay={0.1} className="testi__score">
            <span className="serif">4.9</span>
            <span>
              <span className="testi__stars" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
              </span>
              <span className="mono">Google · Trustpilot · 2,400+ reviews</span>
            </span>
          </Reveal>
        </div>

        <div className="testi__layout">
        <div className="testi__stage" aria-live={running ? 'off' : 'polite'}>
          <span className="testi__mark serif" aria-hidden>
            “
          </span>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              className="testi__fig"
              initial="hidden"
              animate="show"
              exit="exit"
              custom={dir}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${TESTIMONIALS.length}`}
            >
              <blockquote className="testi__quote serif">
                {words.map((w, i) => (
                  <Fragment key={i}>
                  <span className="testi__w">
                    <motion.span
                      variants={{
                        hidden: { y: '100%', opacity: 0 },
                        show: { y: '0%', opacity: 1, transition: { duration: 0.8, delay: i * 0.018, ease: EASE } },
                        exit: { y: '-60%', opacity: 0, transition: { duration: 0.4, delay: i * 0.006, ease: EASE } },
                      }}
                    >
                      {w}
                    </motion.span>
                  </span>{' '}
                  </Fragment>
                ))}
              </blockquote>
              <motion.figcaption
                className="testi__who"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.5, ease: EASE } },
                  exit: { opacity: 0, transition: { duration: 0.3 } },
                }}
              >
                <span className="testi__avatar serif" aria-hidden>
                  {t.name
                    .split(' ')
                    .filter((p) => /^[A-Z]/.test(p))
                    .slice(0, 2)
                    .map((p) => p[0])
                    .join('')}
                </span>
                <span>
                  <span className="testi__name">{t.name}</span>
                  <span className="testi__origin">{t.origin}</span>
                </span>
                <span className="testi__trip">
                  <span className="mono">{t.trip}</span>
                  <span className="testi__car">{t.vehicle}</span>
                </span>
              </motion.figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="testi__photo" aria-hidden>
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className="testi__photo-img"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <motion.div initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: EASE }} style={{ height: '100%' }}>
                <Img id={t.image} alt="" ratio={1.25} sizes="(max-width: 960px) 0px, 30vw" widths={[480, 768, 1080]} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <span className="testi__photo-cap mono">{t.vehicle}</span>
        </div>
        </div>

        <div className="testi__controls">
          <div className="testi__bars" role="tablist" aria-label="Choose testimonial">
            {TESTIMONIALS.map((x, i) => (
              <button
                key={x.name}
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial from ${x.name}`}
                className="testi__bar"
                onClick={() => go(i, i > index ? 1 : -1)}
              >
                <span className="testi__bar-track">
                  <motion.span
                    className="testi__bar-fill"
                    key={`${i}-${index}-${running}`}
                    initial={{ scaleX: i < index ? 1 : 0 }}
                    animate={{ scaleX: i < index ? 1 : i === index ? (running ? 1 : 0.15) : 0 }}
                    transition={i === index && running ? { duration: DURATION, ease: 'linear' } : { duration: 0.4 }}
                  />
                </span>
              </button>
            ))}
          </div>
          <span className="mono testi__count">
            {pad2(index + 1)} / {pad2(TESTIMONIALS.length)}
          </span>
          <div className="testi__arrows">
            <button onClick={() => go(index - 1, -1)} aria-label="Previous testimonial">
              <ArrowLeft />
            </button>
            <button onClick={() => go(index + 1, 1)} aria-label="Next testimonial">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
