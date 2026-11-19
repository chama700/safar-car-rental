import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Logo } from '../ui/Logo'
import { ArrowUpRight, Close } from '../ui/Icons'
import { useScrollLock } from '../../lib/hooks'
import { useIntroDone } from './Intro'
import { EASE, EASE_IN_OUT } from '../ui/Reveal'
import { Img } from '../ui/Img'

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/fleet', label: 'Our Fleet' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  )
}

export function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const introDone = useIntroDone()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 480 && y > prev + 2 && !open)
    if (y < prev - 2) setHidden(false)
  })

  useEffect(() => setOpen(false), [location.pathname])
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <motion.header
        className={['nav', scrolled && 'nav--scrolled', hidden && 'nav--hidden', open && 'nav--open'].filter(Boolean).join(' ')}
        initial={{ y: -40, opacity: 0 }}
        animate={introDone ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
      >
        <div className="nav__inner">
          <Link to="/" className="nav__brand" aria-label="SAFAR — home">
            <Logo />
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}>
                {({ isActive }) => (
                  <>
                    <RollText>{l.label}</RollText>
                    {isActive && <motion.span layoutId="nav-dot" className="nav__dot" transition={{ duration: 0.6, ease: EASE }} />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <a href="tel:+212520000110" className="nav__phone">
              <span className="nav__pulse" aria-hidden />
              <RollText>24/7 Concierge</RollText>
            </a>
            <Link to="/booking" className="btn btn--sm nav__cta">
              <span className="btn__label">
                <span>Book Now</span>
                <span aria-hidden>Book Now</span>
              </span>
            </Link>
            <button
              className="nav__burger"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="nav__burger-lines" aria-hidden>
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <div className="menu__media" aria-hidden>
              <Img id="photo-1732624697647-524a65316cdf" alt="" sizes="40vw" pos="50% 60%" />
            </div>
            <div className="menu__body">
              <button className="menu__close" onClick={() => setOpen(false)} aria-label="Close menu">
                <Close />
              </button>
              <ul className="menu__links">
                {[...NAV_LINKS, { to: '/booking', label: 'Book Now' }].map((l, i) => (
                  <li key={l.to} className="split-line">
                    <motion.span
                      style={{ display: 'block' }}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '110%' }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.06, ease: EASE }}
                    >
                      <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `menu__link${isActive ? ' is-active' : ''}`}>
                        <span className="menu__num">0{i + 1}</span>
                        {l.label}
                      </NavLink>
                    </motion.span>
                  </li>
                ))}
              </ul>
              <motion.div
                className="menu__foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <a href="tel:+212520000110">+212 5 20 00 01 10</a>
                <a href="mailto:concierge@safar-maroc.com">concierge@safar-maroc.com</a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                  Instagram <ArrowUpRight />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
