import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { DESTINATIONS } from '../../data/content'
import { vehicleBySlug, vehicleName } from '../../data/vehicles'
import { Img } from '../ui/Img'
import { pad2 } from '../../lib/format'
import { ArrowRight, ArrowUpRight } from '../ui/Icons'
import { useMediaQuery } from '../../lib/hooks'

/**
 * A travel-journal spread that scrolls sideways: the section pins and vertical
 * scroll drives the horizontal track. Falls back to a native swipe rail on
 * small screens and for reduced-motion visitors.
 */
/** Vertical pixels consumed per horizontal pixel travelled — < 1 makes the spread glide faster. */
const SCROLL_RATIO = 0.72

export function Discover() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const wide = useMediaQuery('(min-width: 861px)')
  const pinned = wide && !reduce
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    if (!pinned) return
    const measure = () => {
      if (!track.current) return
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (track.current) ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, [0, 1], [0, -distance])
  const bar = useTransform(smooth, [0, 1], [0, 1])

  return (
    <section
      ref={section}
      className={`discover${pinned ? ' discover--pinned' : ''}`}
      style={pinned ? { height: `calc(100vh + ${Math.round(distance * SCROLL_RATIO)}px)` } : undefined}
      aria-labelledby="discover-title"
    >
      <div className="discover__sticky">
        <motion.div ref={track} className="discover__track" style={pinned ? { x } : undefined}>
          <div className="discover__intro">
            <span className="eyebrow">Discover Morocco · Vol. VI</span>
            <h2 id="discover-title" className="h-display discover__title">
              Six roads <em>worth</em> the journey.
            </h2>
            <p className="lead">
              A travel journal in six chapters — from the imperial red of Marrakech to the amber dunes of Erg Chebbi. Each with the car
              we would choose to drive it.
            </p>
            <span className="discover__hint mono">
              {pinned ? 'Keep scrolling' : 'Swipe'} <ArrowRight />
            </span>
          </div>

          {DESTINATIONS.map((d, i) => {
            const car = vehicleBySlug(d.vehicle)
            return (
              <article key={d.slug} className={`dest dest--${i % 2 ? 'b' : 'a'}`} aria-label={d.name}>
                <div className="dest__media">
                  <Img id={d.image} alt={`${d.name}, ${d.title}`} ratio={1.18} sizes="(max-width: 860px) 84vw, 38vw" pos={d.pos} />
                  <span className="dest__ar" lang="ar" aria-hidden>
                    {d.arabic}
                  </span>
                </div>
                <div className="dest__text">
                  <div className="dest__count mono">
                    <span>Chapter {pad2(i + 1)}</span>
                    <span className="dim">/ {pad2(DESTINATIONS.length)}</span>
                  </div>
                  <h3 className="dest__name serif">{d.name}</h3>
                  <p className="dest__title serif">{d.title}</p>
                  <p className="dest__copy">{d.copy}</p>
                  <dl className="dest__meta">
                    <div>
                      <dt className="mono">Coordinates</dt>
                      <dd>{d.coords}</dd>
                    </div>
                    <div>
                      <dt className="mono">Drive</dt>
                      <dd>{d.drive}</dd>
                    </div>
                    <div>
                      <dt className="mono">Route</dt>
                      <dd>{d.route}</dd>
                    </div>
                    <div>
                      <dt className="mono">Distance</dt>
                      <dd>{d.distance}</dd>
                    </div>
                  </dl>
                  {car && (
                    <Link to={`/fleet/${car.slug}`} className="dest__car">
                      <span className="mono dim">Our pick for this road</span>
                      <span className="dest__car-name">
                        {vehicleName(car)} <ArrowUpRight />
                      </span>
                    </Link>
                  )}
                </div>
              </article>
            )
          })}

          <div className="discover__end">
            <p className="serif">Your road is waiting.</p>
            <Link to="/services#road-trips" className="link">
              Explore road-trip packages <ArrowRight />
            </Link>
          </div>
        </motion.div>

        {pinned && (
          <div className="discover__progress" aria-hidden>
            <motion.span style={{ scaleX: bar }} />
          </div>
        )}
      </div>
    </section>
  )
}
