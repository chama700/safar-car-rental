import { useLayoutEffect, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useLocation } from 'react-router'
import { scrollToEl, scrollToTop } from '../../lib/smooth-scroll'
import { EASE_IN_OUT } from '../ui/Reveal'
import { Emblem } from '../ui/Logo'

/**
 * Wraps every route. On exit a terracotta curtain rises over the old page;
 * the new page mounts beneath it and the curtain lifts away.
 */
export function Page({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const { hash } = useLocation()

  useLayoutEffect(() => {
    scrollToTop(true)
    if (hash) {
      const t = setTimeout(() => scrollToEl(hash), 900)
      return () => clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (reduce) {
    return (
      <motion.main id="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
        {children}
      </motion.main>
    )
  }

  return (
    <motion.main id="main" initial="enter" animate="idle" exit="exit">
      {children}
      {/* incoming: curtain starts covering and lifts off upward */}
      <motion.div
        className="curtain"
        aria-hidden
        variants={{
          enter: { clipPath: 'inset(0% 0% 0% 0%)' },
          idle: { clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.9, ease: EASE_IN_OUT, delay: 0.1 } },
          exit: { clipPath: 'inset(0% 0% 100% 0%)' },
        }}
      >
        <Emblem size={56} />
      </motion.div>
      {/* outgoing: curtain rises from the bottom to cover */}
      <motion.div
        className="curtain curtain--out"
        aria-hidden
        variants={{
          enter: { clipPath: 'inset(100% 0% 0% 0%)' },
          idle: { clipPath: 'inset(100% 0% 0% 0%)' },
          exit: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.7, ease: EASE_IN_OUT } },
        }}
      >
        <Emblem size={56} />
      </motion.div>
    </motion.main>
  )
}
