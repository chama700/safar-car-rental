import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Img } from '../ui/Img'
import { Counter, Reveal, SplitLines } from '../ui/Reveal'
import { ButtonLink } from '../ui/Button'

/** Full-bleed spotlight on the hero car with a parallax photograph and animated figures. */
export function Spotlight() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '12%'])
  const inset = useTransform(scrollYProgress, [0, 0.35], reduce ? ['0%', '0%'] : ['7%', '0%'])
  const clipPath = useTransform(inset, (v) => `inset(0% ${v} 0% ${v})`)

  return (
    <section ref={ref} className="spotlight" aria-labelledby="spotlight-title">
      <motion.div className="spotlight__frame" style={{ clipPath }}>
        <motion.div className="spotlight__img" style={{ y }}>
          <Img id="photo-1732624697965-1565b2c4fd71" alt="Porsche 911 GT3 silhouetted against the setting sun" sizes="100vw" pos="50% 55%" />
        </motion.div>
        <div className="spotlight__shade" />
        <div className="spotlight__content container">
          <div className="spotlight__top">
            <Reveal>
              <span className="eyebrow">In the spotlight</span>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="mono dim">Collection N°01 / 17</span>
            </Reveal>
          </div>
          <div className="spotlight__main">
            <SplitLines
              as="h2"
              className="h-display spotlight__title"
              lines={['911 GT3', <em key="i">at golden hour.</em>]}
            />
            <div className="spotlight__side">
              <Reveal delay={0.2}>
                <p className="lead">
                  A 4.0-litre flat-six that sings to 9,000 rpm, a six-speed manual and the Tizi n’Tichka pass at first light. Some
                  journeys deserve the very best instrument.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <ButtonLink to="/fleet/porsche-911-gt3" arrow>
                  Discover the GT3
                </ButtonLink>
              </Reveal>
            </div>
          </div>
          <ul className="spotlight__figures">
            {[
              { v: 510, s: '', l: 'Horsepower' },
              { v: 9000, s: '', l: 'RPM redline' },
              { v: 3.9, s: 's', l: '0 – 100 km/h', d: 1 },
              { v: 318, s: '', l: 'km/h top speed' },
            ].map((f, i) => (
              <Reveal as="li" key={f.l} delay={i * 0.08}>
                <span className="spotlight__fig serif">
                  <Counter value={f.v} suffix={f.s} decimals={f.d ?? 0} />
                </span>
                <span className="mono dim">{f.l}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
