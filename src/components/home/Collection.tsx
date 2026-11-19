import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { CATEGORIES, vehicleBySlug, type Category, type Vehicle } from '../../data/vehicles'
import { Img } from '../ui/Img'
import { EASE, EASE_IN_OUT, Reveal, SplitLines } from '../ui/Reveal'
import { SpecLine } from '../fleet/Specs'
import { formatNumber, pad2 } from '../../lib/format'
import { ArrowUpRight } from '../ui/Icons'
import { ButtonLink } from '../ui/Button'

const FEATURED = [
  'porsche-911-carrera-s',
  'range-rover-sport-svr',
  'mercedes-g63-amg',
  'bmw-m4-competition',
  'audi-rs6-avant',
  'mercedes-benz-s-class',
  'volkswagen-golf-8',
  'dacia-duster',
]
  .map(vehicleBySlug)
  .filter(Boolean) as Vehicle[]

type Filter = 'All' | Category

/**
 * "The Collection": an editorial index. Desktop shows a sticky showcase whose
 * photograph swaps with a wipe as you move along the model list; on mobile it
 * becomes a swipeable rail of large cards.
 */
export function Collection() {
  const [filter, setFilter] = useState<Filter>('All')
  const list = useMemo(() => (filter === 'All' ? FEATURED : FEATURED.filter((v) => v.category === filter)), [filter])
  const [activeSlug, setActiveSlug] = useState(FEATURED[0].slug)
  const active = list.find((v) => v.slug === activeSlug) ?? list[0]
  const filters: Filter[] = ['All', ...CATEGORIES.filter((c) => FEATURED.some((v) => v.category === c))]

  return (
    <section className="collection section" id="collection" aria-labelledby="collection-title">
      <div className="container">
        <header className="collection__head">
          <div>
            <Reveal>
              <span className="eyebrow">The Collection · {pad2(FEATURED.length)} selected</span>
            </Reveal>
            <SplitLines
              as="h2"
              className="h1 collection__title"
              lines={['Machines worthy', <em key="r">of the road.</em>]}
            />
          </div>
          <Reveal delay={0.15} className="collection__intro">
            <p className="lead">
              From a Sahara-ready Land Cruiser to a 911 for the coast road — every car is under three years old, detailed by hand and
              delivered with a full tank.
            </p>
            <ButtonLink to="/fleet" variant="ghost" arrow>
              View all 17 cars
            </ButtonLink>
          </Reveal>
        </header>

        <Reveal className="collection__filters" delay={0.1}>
          <LayoutGroup id="collection-filter">
            <div role="tablist" aria-label="Filter by category" className="chips">
              {filters.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  className={`chip${filter === f ? ' is-active' : ''}`}
                  onClick={() => {
                    setFilter(f)
                    const first = f === 'All' ? FEATURED[0] : FEATURED.find((v) => v.category === f)
                    if (first) setActiveSlug(first.slug)
                  }}
                >
                  {filter === f && <motion.span layoutId="chip-bg" className="chip__bg" transition={{ duration: 0.5, ease: EASE }} />}
                  <span className="chip__label">{f}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <div className="collection__body">
          {/* Sticky showcase (desktop) */}
          <div className="showcase" aria-hidden>
            <div className="showcase__sticky">
              <div className="showcase__frame">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active.slug}
                    className="showcase__img"
                    initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ opacity: 0.999 }}
                    transition={{ duration: 0.9, ease: EASE_IN_OUT }}
                  >
                    <motion.div
                      initial={{ scale: 1.18 }}
                      animate={{ scale: 1.02 }}
                      transition={{ duration: 1.6, ease: EASE }}
                      style={{ height: '100%' }}
                    >
                      <Img id={active.images[0].id} alt="" ratio={1.1} sizes="(max-width: 1100px) 50vw, 46vw" pos={active.images[0].pos} />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
                <div className="showcase__shade" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.slug}
                    className="showcase__caption"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <span className="mono">{active.category} · {active.year}</span>
                    <p className="serif">{active.tagline}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="showcase__corner mono">
                  <span>{active.power} hp</span>
                  <span>0–100 {active.acceleration}s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Index list */}
          <ol className="index">
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((v, i) => (
                <motion.li
                  key={v.slug}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.04 }}
                  className={`index__item${active.slug === v.slug ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveSlug(v.slug)}
                >
                  <Link to={`/fleet/${v.slug}`} className="index__link" onFocus={() => setActiveSlug(v.slug)}>
                    <span className="index__media">
                      <Img id={v.images[0].id} alt={v.images[0].alt} ratio={0.66} sizes="(max-width: 860px) 86vw, 10vw" pos={v.images[0].pos} />
                    </span>
                    <span className="index__num mono">{pad2(i + 1)}</span>
                    <span className="index__name">
                      <span className="index__brand mono">{v.brand}</span>
                      <span className="index__model serif">{v.model}</span>
                    </span>
                    <span className="index__meta">
                      <span className="tag">{v.category}</span>
                      <SpecLine v={v} />
                    </span>
                    <span className="index__price">
                      <span className="index__amount serif">{formatNumber(v.price)}</span>
                      <span className="mono dim">MAD / day</span>
                    </span>
                    <span className="index__cta">
                      <span className="index__cta-label">View details</span>
                      <ArrowUpRight />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </section>
  )
}
