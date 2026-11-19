import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CITIES } from '../../data/locations'
import { Img } from '../ui/Img'
import { Marquee, Reveal, SplitLines } from '../ui/Reveal'
import { ButtonLink } from '../ui/Button'
import { Emblem } from '../ui/Logo'

export function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-18%', '10%'])
  const scale = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [1.25, 1.05])

  return (
    <section ref={ref} className="cta" aria-labelledby="cta-title">
      <Marquee className="cta__marquee" speed={48}>
        {CITIES.map((c) => (
          <span key={c.id} className="cta__city">
            <span className="serif">{c.name}</span>
            <Emblem size={22} />
          </span>
        ))}
      </Marquee>

      <div className="cta__frame">
        <motion.div className="cta__img" style={{ y, scale }}>
          <Img id="photo-1732624696015-ac956afe3e4b" alt="Porsche 911 headlights on a winding road at dusk" sizes="100vw" pos="50% 62%" />
        </motion.div>
        <div className="cta__shade" />
        <div className="cta__content container">
          <Reveal>
            <span className="eyebrow">Reservations open · 24/7</span>
          </Reveal>
          <SplitLines as="h2" className="h-display cta__title" lines={['The road', <em key="e">is calling.</em>]} />
          <Reveal delay={0.2} className="cta__row">
            <p className="lead">
              Tell us where you land and where you dream of going. We will have the right car waiting, fuelled and ready.
            </p>
            <div className="cta__btns">
              <ButtonLink to="/booking" variant="clay" arrow>
                Book your car
              </ButtonLink>
              <ButtonLink to="/contact" variant="ghost">
                Speak to a concierge
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
