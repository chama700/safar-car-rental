import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Emblem } from '../ui/Logo'
import { EASE_IN_OUT } from '../ui/Reveal'

const IntroContext = createContext(true)
/** true once the opening preloader has cleared the stage */
export const useIntroDone = () => useContext(IntroContext)

const KEY = 'safar.intro.v1'

function shouldPlay() {
  try {
    return !sessionStorage.getItem(KEY)
  } catch {
    return true
  }
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(() => !reduce && shouldPlay())
  const [done, setDone] = useState(!playing)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!playing) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* ignore */
    }
    const start = performance.now()
    const total = 1500
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total)
      // ease-in-out progress so the counter breathes
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setPlaying(false), 180)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  return (
    <IntroContext.Provider value={done}>
      {children}
      <AnimatePresence onExitComplete={() => setDone(true)}>
        {playing && (
          <motion.div
            className="preloader"
            initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 1, ease: EASE_IN_OUT }}
            aria-hidden
          >
            <div className="preloader__center">
              <Emblem size={72} animate />
              <motion.div
                className="preloader__word"
                initial={{ opacity: 0, letterSpacing: '0.6em' }}
                animate={{ opacity: 1, letterSpacing: '0.38em' }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                SAFAR
              </motion.div>
            </div>
            <div className="preloader__foot">
              <span>Grand Touring · Maroc</span>
              <span className="preloader__count">{String(count).padStart(3, '0')}</span>
            </div>
            <motion.div
              className="preloader__bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: count / 100 }}
              transition={{ duration: 0.1, ease: 'linear' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  )
}
