import { useRef } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Img } from '../ui/Img'
import { ButtonLink } from '../ui/Button'
import { EASE, EASE_IN_OUT, SplitLines } from '../ui/Reveal'
import { useIntroDone } from '../layout/Intro'
import { QuickBooking } from './QuickBooking'
import { ArrowUpRight } from '../ui/Icons'
import { scrollToEl } from '../../lib/smooth-scroll'

export const HERO_IMAGE = 'photo-1732624697703-c5b0d3110cb4'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const ready = useIntroDone()
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.06, reduce ? 1.06 : 1.18])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  const d = 0.35 // base delay once the stage is ready

  return (
    <section ref={ref} className="hero" aria-label="Introduction">
      {/* Letterbox reveal: the photograph opens like a cinema frame */}
      <motion.div
        className="hero__frame"
        initial={reduce ? false : { clipPath: 'inset(46% 0% 46% 0%)' }}
        animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.6, delay: d, ease: EASE_IN_OUT }}
      >
        <motion.div className="hero__img" style={{ y: imgY, scale: imgScale }}>
          <motion.div
            className="hero__img-inner"
            initial={reduce ? false : { scale: 1.35 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ duration: 2.6, delay: d, ease: EASE }}
          >
            <Img id={HERO_IMAGE} alt="Black Porsche 911 GT3 on a coastal road at sunset" priority q={80} widths={[768, 1080, 1440, 1920, 2560]} pos="62% 60%" />
          </motion.div>
        </motion.div>
        <div className="hero__shade" />
      </motion.div>

      <motion.div className="hero__content container" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="eyebrow hero__eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 1, delay: d + 1.1, ease: EASE }}
        >
          Premium car rental · Six cities · Since 2014
        </motion.p>

        <SplitLines
          as="h1"
          className="hero__title"
          trigger="manual"
          play={ready}
          delay={d + 1.0}
          stagger={0.12}
          duration={1.4}
          lines={[
            'Drive Morocco,',
            <em key="b" className="hero__title-em">
              beautifully.
            </em>,
          ]}
        />

        <div className="hero__row">
          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.1, delay: d + 1.5, ease: EASE }}
          >
            A private collection of exceptional automobiles, delivered to your riad, villa or runway — from the Atlantic coast to the
            edge of the Sahara.
          </motion.p>
          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.1, delay: d + 1.65, ease: EASE }}
          >
            <ButtonLink to="/fleet" arrow>
              Explore Our Fleet
            </ButtonLink>
            <ButtonLink to="/services" variant="ghost">
              Discover Our Services
            </ButtonLink>
          </motion.div>
        </div>
      </motion.div>

      {/* Editorial side notes */}
      <motion.div
        className="hero__aside"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, delay: d + 1.9 }}
      >
        <Link to="/fleet/porsche-911-gt3" className="hero__feature">
          <span className="mono dim">Now featuring — N°01</span>
          <span className="hero__feature-name">Porsche 911 GT3</span>
          <span className="hero__feature-meta">
            510 hp · 9,000 rpm · from 9,800 MAD/day <ArrowUpRight />
          </span>
        </Link>
      </motion.div>

      <motion.button
        type="button"
        className="hero__scroll"
        onClick={() => scrollToEl('#manifesto', 0)}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1, delay: d + 2.1 }}
        aria-label="Scroll to content"
      >
        <span className="hero__scroll-line" aria-hidden>
          <span />
        </span>
        <span className="mono">Scroll</span>
      </motion.button>

      <motion.div
        className="hero__coords mono"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1, delay: d + 2 }}
        aria-hidden
      >
        Atlantic coast road · Golden hour · 19:42
      </motion.div>

      <motion.div
        className="hero__booking container"
        initial={{ opacity: 0, y: 60 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.3, delay: d + 1.8, ease: EASE }}
      >
        <QuickBooking />
      </motion.div>
    </section>
  )
}
