import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { SERVICES } from '../../data/content'
import { Img } from '../ui/Img'
import { EASE, Reveal, SplitLines } from '../ui/Reveal'
import { pad2 } from '../../lib/format'
import { ArrowUpRight } from '../ui/Icons'
import { ButtonLink } from '../ui/Button'
import { useFinePointer } from '../../lib/hooks'

/** Services as an editorial index; a photograph trails the cursor across the rows. */
export function ServicesList() {
  const section = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<number | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.6 })
  const y = useSpring(my, { stiffness: 220, damping: 26, mass: 0.6 })

  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'start 0.2'] })
  const inset = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [4, 0])
  const clipPath = useTransform(inset, (v) => `inset(0% ${v}% 0% ${v}%)`)

  const onMove = (e: React.MouseEvent) => {
    const r = listRef.current?.getBoundingClientRect()
    if (!r) return
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <motion.section ref={section} className="svc section theme-light" style={{ clipPath }} aria-labelledby="svc-title">
      <div className="container">
        <header className="svc__head">
          <div>
            <Reveal>
              <span className="eyebrow">Services</span>
            </Reveal>
            <SplitLines as="h2" className="h1" lines={['Beyond the', <em key="k">keys.</em>]} />
          </div>
          <Reveal delay={0.15} className="svc__intro">
            <p className="lead">
              Airport arrivals, palace-hotel handovers, chauffeurs who know every medina gate. We take care of everything around the
              drive, so you can simply enjoy it.
            </p>
            <ButtonLink to="/services" variant="ghost" arrow>
              All services
            </ButtonLink>
          </Reveal>
        </header>

        <ul ref={listRef} className="svc__list" onMouseMove={fine ? onMove : undefined} onMouseLeave={() => setHover(null)}>
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.slug} className="svc__row" delay={i * 0.05}>
              <Link
                to={`/services#${s.slug}`}
                className="svc__link"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              >
                <span className="svc__thumb">
                  <Img id={s.image} alt="" ratio={0.7} sizes="30vw" pos={s.pos} />
                </span>
                <span className="svc__num mono">{pad2(i + 1)}</span>
                <span className="svc__title serif">{s.title}</span>
                <span className="svc__short">{s.short}</span>
                <span className="svc__price mono">{s.price}</span>
                <span className="svc__arrow" aria-hidden>
                  <ArrowUpRight />
                </span>
              </Link>
            </Reveal>
          ))}

          {fine && (
            <motion.div className="svc__float" style={{ x, y }} aria-hidden>
              <AnimatePresence>
                {hover !== null && (
                  <motion.div
                    key={hover}
                    className="svc__float-img"
                    initial={{ clipPath: 'inset(50% 50% 50% 50%)', scale: 1.2 }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                    exit={{ clipPath: 'inset(50% 50% 50% 50%)', scale: 1.1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <Img id={SERVICES[hover].image} alt="" ratio={1.25} sizes="340px" pos={SERVICES[hover].pos} widths={[480, 768]} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </ul>
      </div>
    </motion.section>
  )
}
