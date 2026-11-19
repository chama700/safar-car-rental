import { animate, motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'p' | 'span' | 'article'
  amount?: number
}

/** Fades and lifts content into place the first time it enters the viewport. */
export function Reveal({ children, delay = 0, y = 36, className, as = 'div', amount = 0.25 }: RevealProps) {
  const reduce = useReducedMotion()
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </Comp>
  )
}

interface SplitProps {
  lines: ReactNode[]
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  /** 'view' animates on scroll into view, 'mount' immediately, 'manual' when `play` turns true */
  trigger?: 'view' | 'mount' | 'manual'
  play?: boolean
  duration?: number
}

const lineVariants: Variants = {
  hidden: { y: '108%', rotate: 2 },
  show: (i: { d: number; dur: number }) => ({
    y: '0%',
    rotate: 0,
    transition: { duration: i.dur, delay: i.d, ease: EASE },
  }),
}

/** Masked line-by-line reveal for headlines. Each entry in `lines` is one visual line. */
export function SplitLines({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  stagger = 0.09,
  trigger = 'view',
  play = true,
  duration = 1.25,
}: SplitProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const shouldShow = reduce || (trigger === 'view' ? inView : trigger === 'mount' ? true : play)

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span className="split-line" key={i}>
          <motion.span
            variants={lineVariants}
            initial={reduce ? false : 'hidden'}
            animate={shouldShow ? 'show' : 'hidden'}
            custom={{ d: delay + i * stagger, dur: duration }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Animated number that counts up when scrolled into view. */
export function Counter({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, value, reduce])

  return (
    <span ref={ref}>
      {decimals ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

/** Infinite horizontal ticker. Content is duplicated so the loop is seamless. */
export function Marquee({ children, speed = 40, className }: { children: ReactNode; speed?: number; className?: string }) {
  return (
    <div className={['marquee', className].filter(Boolean).join(' ')} style={{ ['--marquee-dur' as string]: `${speed}s` }}>
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
