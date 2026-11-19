import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion'
import { ADVANTAGES } from '../../data/content'
import { Reveal, SplitLines } from '../ui/Reveal'
import { pad2 } from '../../lib/format'

/**
 * Custom line illustrations, drawn stroke-by-stroke when they enter the viewport.
 * Each one borrows a motif from Moroccan craft or the road.
 */
const ICONS: Record<string, string[]> = {
  // a car key with a zellige star fob
  selection: ['M14 34 L24 24 L34 34 L24 44 Z', 'M14 34 L34 34 M24 24 L24 44', 'M31 27 L50 8', 'M44 14 L49 19', 'M48 10 L52 14'],
  // balance / transparent scale
  pricing: ['M28 8 V50', 'M14 50 H42', 'M10 16 H46', 'M10 16 L4 32 H16 Z', 'M46 16 L40 32 H52 Z', 'M28 8 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0'],
  // crescent moon + sun: day and night
  assistance: [
    'M28 6 A22 22 0 1 0 28 50 A22 22 0 1 0 28 6',
    'M28 14 V28 L37 34',
    'M28 6 V10 M28 46 V50 M6 28 H10 M46 28 H50',
  ],
  // road winding to a pin
  delivery: ['M8 50 C 16 40, 34 44, 30 32 S 18 20, 30 14', 'M38 20 C 38 12, 50 12, 50 20 C 50 27, 44 30, 44 36 C 44 30, 38 27, 38 20 Z', 'M44 20 m-2 0 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0'],
  // calendar with circular arrows
  flexible: ['M8 14 H48 V48 H8 Z', 'M8 22 H48', 'M18 8 V16 M38 8 V16', 'M20 36 A8 8 0 0 1 36 32', 'M36 40 A8 8 0 0 1 20 40', 'M33 28 L36 32 L32 34'],
  // eight-pointed star (khatam)
  experience: ['M16 16 H40 V40 H16 Z', 'M28 11 L45 28 L28 45 L11 28 Z', 'M28 22 L34 28 L28 34 L22 28 Z'],
}

function DrawIcon({ name }: { name: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  return (
    <svg ref={ref} viewBox="0 0 56 56" className="why__icon" aria-hidden fill="none">
      {ICONS[name].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth={1.2}
          variants={
            {
              hidden: { pathLength: 0, opacity: 0 },
              show: { pathLength: 1, opacity: 1, transition: { duration: 1.4, delay: 0.15 + i * 0.12, ease: [0.65, 0, 0.35, 1] } },
            } as unknown as Variants
          }
          initial={reduce ? false : 'hidden'}
          animate={inView || reduce ? 'show' : 'hidden'}
        />
      ))}
    </svg>
  )
}

export function WhyUs() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  // The sand panel widens to full-bleed as it enters — a soft transition out of the dark sections.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] })
  const inset = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [4, 0])
  const clipPath = useTransform(inset, (v) => `inset(0% ${v}% 0% ${v}%)`)

  return (
    <motion.section ref={ref} className="why section theme-light" style={{ clipPath }} aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__intro">
          <div className="why__sticky">
            <Reveal>
              <span className="eyebrow">Why SAFAR</span>
            </Reveal>
            <SplitLines as="h2" className="h1 why__title" lines={['Six promises,', <em key="k">kept daily.</em>]} />
            <Reveal delay={0.15}>
              <p className="lead">
                Renting a car in Morocco should never feel like a gamble. These are the standards we hold ourselves to on every single
                journey, from a Clio to a GT3.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="why__badge">
              <span className="serif">4.9</span>
              <span>
                <span className="why__stars" aria-hidden>
                  ★★★★★
                </span>
                <span className="mono">2,400+ verified reviews</span>
              </span>
            </Reveal>
          </div>
        </div>

        <ol className="why__list">
          {ADVANTAGES.map((a, i) => (
            <Reveal as="li" key={a.key} className="why__item" delay={(i % 2) * 0.1}>
              <div className="why__top">
                <DrawIcon name={a.key} />
                <span className="mono why__num">{pad2(i + 1)}</span>
              </div>
              <h3 className="h3 why__item-title">{a.title}</h3>
              <p className="why__copy">{a.copy}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </motion.section>
  )
}
