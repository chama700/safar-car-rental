import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { CITIES } from '../../data/locations'
import { Emblem } from '../ui/Logo'
import { ArrowRight, ArrowUpRight, Check } from '../ui/Icons'
import { NAV_LINKS } from './Nav'
import { EASE } from '../ui/Reveal'
import { scrollToTop } from '../../lib/smooth-scroll'

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'YouTube', href: 'https://www.youtube.com/' },
  { label: 'WhatsApp', href: 'https://wa.me/212520000110' },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) return setState('error')
    setState('done')
  }

  return (
    <div className="newsletter">
      <p className="newsletter__title serif">
        Letters from <em>the road</em>
      </p>
      <p className="newsletter__copy dim">
        Seasonal itineraries, new arrivals and private offers — four times a year, never more.
      </p>
      <AnimatePresence mode="wait" initial={false}>
        {state === 'done' ? (
          <motion.p
            key="done"
            className="newsletter__done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            role="status"
          >
            <Check /> Welcome aboard. Your first letter arrives with the next season.
          </motion.p>
        ) : (
          <motion.form key="form" className="newsletter__form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -8 }}>
            <label htmlFor="nl-email" className="visually-hidden">
              Email address
            </label>
            <input
              id="nl-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Your email address"
              value={email}
              aria-invalid={state === 'error'}
              aria-describedby={state === 'error' ? 'nl-err' : undefined}
              onChange={(e) => {
                setEmail(e.target.value)
                if (state === 'error') setState('idle')
              }}
            />
            <button type="submit" aria-label="Subscribe">
              <ArrowRight />
            </button>
            {state === 'error' && (
              <span id="nl-err" className="newsletter__err" role="alert">
                Please enter a valid email address.
              </span>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <Newsletter />

          <div className="footer__cols">
            <div className="footer__col">
              <p className="footer__head">Navigate</p>
              <ul>
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/booking">Book Now</Link>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <p className="footer__head">Locations</p>
              <ul>
                {CITIES.map((c) => (
                  <li key={c.id}>
                    <Link to={`/contact#${c.id}`}>
                      {c.name} <span className="footer__code">{c.airport.code}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__col">
              <p className="footer__head">Concierge</p>
              <ul>
                <li>
                  <a href="tel:+212520000110">+212 5 20 00 01 10</a>
                </li>
                <li>
                  <a href="mailto:concierge@safar-maroc.com">concierge@safar-maroc.com</a>
                </li>
                <li className="dim">Bd de la Corniche, Casablanca</li>
                <li className="dim">Open 24 hours, 7 days</li>
              </ul>
            </div>
            <div className="footer__col">
              <p className="footer__head">Follow</p>
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="footer__social">
                      {s.label} <ArrowUpRight />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden>
          <Emblem size={120} className="footer__emblem" />
          <span>SAFAR</span>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} SAFAR Grand Touring Maroc. A fictional brand created for portfolio purposes.</p>
          <ul className="footer__legal">
            <li>
              <Link to="/legal/terms">Rental terms</Link>
            </li>
            <li>
              <Link to="/legal/privacy">Privacy</Link>
            </li>
            <li>
              <Link to="/legal/cookies">Cookies</Link>
            </li>
            <li>
              <button onClick={() => scrollToTop(false)} className="footer__top-btn">
                Back to top ↑
              </button>
            </li>
          </ul>
        </div>
        <p className="footer__credit">Photography courtesy of the photographers of Unsplash.</p>
      </div>
    </footer>
  )
}
