import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Img } from '../ui/Img'
import { Reveal, SplitLines } from '../ui/Reveal'

interface Props {
  eyebrow: string
  lines: ReactNode[]
  image: string
  alt: string
  pos?: string
  children?: ReactNode
}

/** Full-bleed page opener with parallax photograph and masked headline. */
export function PageHeader({ eyebrow, lines, image, alt, pos, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '25%'])
  return (
    <header ref={ref} className="phead">
      <motion.div className="phead__img" style={{ y }}>
        <motion.div initial={{ scale: reduce ? 1 : 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }} style={{ height: '100%' }}>
          <Img id={image} alt={alt} priority pos={pos} />
        </motion.div>
      </motion.div>
      <div className="phead__shade" />
      <div className="container phead__inner">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <SplitLines as="h1" className="h-display phead__title" trigger="mount" delay={0.6} lines={lines} />
        {children && (
          <Reveal delay={0.8} className="phead__row">
            {children}
          </Reveal>
        )}
      </div>
    </header>
  )
}
