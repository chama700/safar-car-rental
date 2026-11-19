import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { STATS } from '../../data/content'
import { Counter, Reveal } from '../ui/Reveal'

const TEXT =
  'We believe a journey across Morocco should feel as remarkable as the places it leads to. So we keep a small collection of extraordinary cars, prepare each one by hand, and deliver it wherever your story begins.'

const HIGHLIGHT = new Set(['remarkable', 'extraordinary', 'by', 'hand,'])

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const clean = word.replace(/[.,]/g, '')
  return (
    <span className={`manifesto__word${HIGHLIGHT.has(word) || HIGHLIGHT.has(clean) ? ' is-accent' : ''}`}>
      <motion.span style={{ opacity }}>{word}</motion.span>{' '}
    </span>
  )
}

/** Brand statement: words illuminate one by one as the reader scrolls. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = TEXT.split(' ')

  return (
    <section id="manifesto" className="manifesto section">
      <div className="container">
        <div className="manifesto__grid">
          <Reveal className="manifesto__label">
            <span className="eyebrow">The SAFAR philosophy</span>
            <span className="manifesto__ar" lang="ar">
              سفر
            </span>
            <span className="mono dim">Safar (n.) — Arabic: journey, voyage</span>
          </Reveal>
          <p ref={ref} className="manifesto__text">
            {words.map((w, i) =>
              reduce ? (
                <span key={i} className="manifesto__word">
                  {w}{' '}
                </span>
              ) : (
                <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              ),
            )}
          </p>
        </div>

        <ul className="stats">
          {STATS.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.08} className="stats__item">
              <span className="stats__value serif">
                <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
              </span>
              <span className="stats__label">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
