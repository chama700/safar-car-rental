import { motion, type Variants } from 'framer-motion'

// framer-motion 11's SVG typings reject numeric pathLength in variants; the runtime supports it.
const DRAW = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1 },
} as unknown as Variants

/**
 * SAFAR emblem — two interlaced squares form the eight-pointed star of Moroccan
 * zellige; a single horizon line runs through it: the road ahead.
 */
export function Emblem({ size = 34, animate = false, className }: { size?: number; animate?: boolean; className?: string }) {
  const draw = animate ? { variants: DRAW, initial: 'hidden', animate: 'show' } : {}
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} aria-hidden fill="none">
      <motion.rect
        x="12"
        y="12"
        width="24"
        height="24"
        stroke="currentColor"
        strokeWidth="1.6"
        {...draw}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.rect
        x="12"
        y="12"
        width="24"
        height="24"
        stroke="currentColor"
        strokeWidth="1.6"
        transform="rotate(45 24 24)"
        {...draw}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.path
        d="M2 27.5h44"
        stroke="var(--clay-2)"
        strokeWidth="1.6"
        {...draw}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  )
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <Emblem size={30} />
      <span className="logo__type">
        <span className="logo__word">SAFAR</span>
        {!compact && <span className="logo__sub">Grand Touring · Maroc</span>}
      </span>
    </span>
  )
}
