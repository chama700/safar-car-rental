import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, LayoutGroup, motion, useScroll, useTransform } from 'framer-motion'
import {
  BRANDS,
  CATEGORIES,
  CATEGORY_NOTES,
  PRICE_MAX,
  PRICE_MIN,
  VEHICLES,
  type Category,
  type Fuel,
  type Transmission,
} from '../data/vehicles'
import { VehicleCard } from '../components/fleet/VehicleCard'
import { RangeSlider } from '../components/fleet/RangeSlider'
import { Img } from '../components/ui/Img'
import { EASE, Reveal, SplitLines } from '../components/ui/Reveal'
import { Check, Close, Search, Sliders } from '../components/ui/Icons'
import { DatePicker, LocationPicker } from '../components/ui/Fields'
import { useTrip, sanitizeTrip } from '../lib/trip'
import { addDays, isAvailable, nextAvailable, parseISODate, rentalDays, toISODate } from '../lib/booking'
import { useDocumentTitle, useIsMobile, useScrollLock } from '../lib/hooks'
import { plural } from '../lib/format'
import { scrollToEl } from '../lib/smooth-scroll'

type Sort = 'popular' | 'price-asc' | 'price-desc' | 'power'
const SORTS: { id: Sort; label: string }[] = [
  { id: 'popular', label: 'Most popular' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'power', label: 'Most powerful' },
]
const FUELS: Fuel[] = ['Petrol', 'Diesel', 'Hybrid']

interface Filters {
  q: string
  cats: Category[]
  brands: string[]
  price: [number, number]
  trans: Transmission | 'Any'
  fuels: Fuel[]
  sort: Sort
  avail: boolean
}

const list = (v: string | null) => (v ? v.split(',').filter(Boolean) : [])

function readFilters(sp: URLSearchParams): Filters {
  const min = Number(sp.get('min')) || PRICE_MIN
  const max = Number(sp.get('max')) || PRICE_MAX
  const sort = sp.get('sort') as Sort
  const trans = sp.get('trans') as Transmission
  const catParam = list(sp.get('category')).map((c) => CATEGORIES.find((x) => x.toLowerCase() === c.toLowerCase()))
  return {
    q: sp.get('q') ?? '',
    cats: catParam.filter(Boolean) as Category[],
    brands: list(sp.get('brand')).filter((b) => BRANDS.includes(b)),
    price: [Math.max(PRICE_MIN, min), Math.min(PRICE_MAX, max)],
    trans: trans === 'Automatic' || trans === 'Manual' ? trans : 'Any',
    fuels: list(sp.get('fuel')).filter((f): f is Fuel => FUELS.includes(f as Fuel)),
    sort: SORTS.some((s) => s.id === sort) ? sort : 'popular',
    avail: sp.get('avail') === '1',
  }
}

function writeFilters(f: Filters) {
  const sp = new URLSearchParams()
  if (f.q) sp.set('q', f.q)
  if (f.cats.length) sp.set('category', f.cats.join(',').toLowerCase())
  if (f.brands.length) sp.set('brand', f.brands.join(','))
  if (f.price[0] !== PRICE_MIN) sp.set('min', String(f.price[0]))
  if (f.price[1] !== PRICE_MAX) sp.set('max', String(f.price[1]))
  if (f.trans !== 'Any') sp.set('trans', f.trans)
  if (f.fuels.length) sp.set('fuel', f.fuels.join(','))
  if (f.sort !== 'popular') sp.set('sort', f.sort)
  if (f.avail) sp.set('avail', '1')
  return sp
}

const DEFAULTS: Filters = {
  q: '',
  cats: [],
  brands: [],
  price: [PRICE_MIN, PRICE_MAX],
  trans: 'Any',
  fuels: [],
  sort: 'popular',
  avail: false,
}

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

export default function Fleet() {
  useDocumentTitle('Our Fleet')
  const [sp, setSp] = useSearchParams()
  const { trip, setTrip, searched, markSearched } = useTrip()
  const [f, setF] = useState<Filters>(() => readFilters(sp))
  const upd = (fn: (f: Filters) => Partial<Filters>) => setF((x) => ({ ...x, ...fn(x) }))
  const [drawer, setDrawer] = useState(false)
  const isMobile = useIsMobile()
  useScrollLock(drawer && isMobile)

  // Arriving from the hero search: adopt the trip from the URL, then tidy the URL.
  useEffect(() => {
    if (sp.get('from') || sp.get('pickup')) {
      const t = sanitizeTrip({
        from: sp.get('from') ?? undefined,
        to: sp.get('to') ?? undefined,
        pickup: sp.get('pickup') ?? undefined,
        dropoff: sp.get('dropoff') ?? undefined,
      })
      setTrip(t)
      markSearched()
      setF((x) => ({ ...x, avail: true }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setSp(writeFilters(f), { replace: true, preventScrollReset: true })
  }, [f, setSp])

  const days = rentalDays(trip.from, trip.to)

  const results = useMemo(() => {
    const q = f.q.trim().toLowerCase()
    const out = VEHICLES.filter((v) => {
      if (q && !`${v.brand} ${v.model} ${v.category} ${v.fuel} ${v.transmission}`.toLowerCase().includes(q)) return false
      if (f.cats.length && !f.cats.includes(v.category)) return false
      if (f.brands.length && !f.brands.includes(v.brand)) return false
      if (v.price < f.price[0] || v.price > f.price[1]) return false
      if (f.trans !== 'Any' && v.transmission !== f.trans) return false
      if (f.fuels.length && !f.fuels.includes(v.fuel)) return false
      if (f.avail && searched && !isAvailable(v, trip.from, trip.to)) return false
      return true
    })
    const sorters: Record<Sort, (a: (typeof out)[0], b: (typeof out)[0]) => number> = {
      popular: (a, b) => b.popularity - a.popularity,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      power: (a, b) => b.power - a.power,
    }
    return [...out].sort(sorters[f.sort])
  }, [f, trip.from, trip.to, searched])

  const activeCount =
    (f.q ? 1 : 0) +
    f.cats.length +
    f.brands.length +
    (f.price[0] !== PRICE_MIN || f.price[1] !== PRICE_MAX ? 1 : 0) +
    (f.trans !== 'Any' ? 1 : 0) +
    f.fuels.length +
    (f.avail ? 1 : 0)

  const count = (pred: (v: (typeof VEHICLES)[0]) => boolean) => VEHICLES.filter(pred).length

  // Header parallax
  const head = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: head, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  const filters = (
    <div className="filters">
      <div className="filters__group">
        <label className="filters__label" htmlFor="fleet-q">
          Search
        </label>
        <div className="search">
          <Search aria-hidden />
          <input
            id="fleet-q"
            type="search"
            placeholder="Model, brand, fuel…"
            value={f.q}
            onChange={(e) => upd(() => ({ q: e.target.value }))}
          />
          {f.q && (
            <button onClick={() => upd(() => ({ q: '' }))} aria-label="Clear search">
              <Close />
            </button>
          )}
        </div>
      </div>

      <fieldset className="filters__group">
        <legend className="filters__label">Category</legend>
        <div className="filters__cats">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={f.cats.includes(c)}
              className={`fcat${f.cats.includes(c) ? ' is-on' : ''}`}
              onClick={() => upd((f) => ({ cats: toggle(f.cats, c) }))}
            >
              <span>{c}</span>
              <span className="mono">{count((v) => v.category === c)}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="filters__group">
        <legend className="filters__label">Daily price</legend>
        <RangeSlider label="Daily price" min={PRICE_MIN} max={PRICE_MAX} step={50} value={f.price} onChange={(price) => upd(() => ({ price }))} />
      </fieldset>

      <fieldset className="filters__group">
        <legend className="filters__label">Transmission</legend>
        <LayoutGroup id="trans">
          <div className="seg" role="radiogroup" aria-label="Transmission">
            {(['Any', 'Automatic', 'Manual'] as const).map((t) => (
              <button key={t} role="radio" aria-checked={f.trans === t} className={f.trans === t ? 'is-on' : ''} onClick={() => upd(() => ({ trans: t }))}>
                {f.trans === t && <motion.span layoutId="seg-bg" className="seg__bg" transition={{ duration: 0.45, ease: EASE }} />}
                <span>{t}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </fieldset>

      <fieldset className="filters__group">
        <legend className="filters__label">Fuel type</legend>
        <div className="filters__checks">
          {FUELS.map((fu) => (
            <label key={fu} className="checkbox">
              <input type="checkbox" checked={f.fuels.includes(fu)} onChange={() => upd((f) => ({ fuels: toggle(f.fuels, fu) }))} />
              <span className="checkbox__box">
                <Check />
              </span>
              <span className="checkbox__text">
                {fu} <span className="mono dim">{count((v) => v.fuel === fu)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="filters__group">
        <legend className="filters__label">Brand</legend>
        <div className="filters__checks filters__checks--cols">
          {BRANDS.map((b) => (
            <label key={b} className="checkbox">
              <input type="checkbox" checked={f.brands.includes(b)} onChange={() => upd((f) => ({ brands: toggle(f.brands, b) }))} />
              <span className="checkbox__box">
                <Check />
              </span>
              <span className="checkbox__text">
                {b} <span className="mono dim">{count((v) => v.brand === b)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <button className="filters__reset link" onClick={() => setF((x) => ({ ...DEFAULTS, sort: x.sort }))} disabled={!activeCount}>
        Reset all filters
      </button>
    </div>
  )

  return (
    <>
      <header ref={head} className="phead phead--fleet">
        <motion.div className="phead__img" style={{ y: imgY }}>
          <Img id="photo-1701806244887-391677f29718" alt="White Porsche 911 GT3 RS on a desert road beneath snow-capped mountains" priority pos="50% 62%" />
        </motion.div>
        <div className="phead__shade" />
        <div className="container phead__inner">
          <Reveal>
            <span className="eyebrow">Our Fleet · {VEHICLES.length} automobiles</span>
          </Reveal>
          <SplitLines as="h1" className="h-display phead__title" trigger="mount" delay={0.6} lines={['The', <em key="c">collection.</em>]} />
          <Reveal delay={0.8} className="phead__row">
            <p className="lead">
              Five families, one standard. Every vehicle is under three years old, fully insured and delivered anywhere in Morocco.
            </p>
            <ul className="phead__cats">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <button
                    onClick={() => {
                      upd(() => ({ cats: [c] }))
                      scrollToEl('#results')
                    }}
                  >
                    <span className="serif">{c}</span>
                    <span className="mono dim">{CATEGORY_NOTES[c]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </header>

      {/* Trip bar */}
      <section className="tripbar" aria-label="Your trip">
        <div className="container tripbar__inner">
          <LocationPicker label="Pickup" value={trip.pickup} onChange={(id) => setTrip({ pickup: id })} />
          <LocationPicker label="Return" value={trip.dropoff} onChange={(id) => setTrip({ dropoff: id })} />
          <DatePicker
            label="From"
            value={trip.from}
            onChange={(from) => {
              const fd = parseISODate(from)!
              const td = parseISODate(trip.to)
              setTrip({ from, ...(td && td <= fd ? { to: toISODate(addDays(fd, 3)) } : {}) })
              markSearched()
            }}
          />
          <DatePicker
            label="Until"
            value={trip.to}
            min={toISODate(addDays(parseISODate(trip.from) ?? new Date(), 1))}
            onChange={(to) => {
              setTrip({ to })
              markSearched()
            }}
          />
          <label className={`tripbar__avail${f.avail ? ' is-on' : ''}`}>
            <input
              type="checkbox"
              checked={f.avail}
              onChange={(e) => {
                upd(() => ({ avail: e.target.checked }))
                if (e.target.checked) markSearched()
              }}
            />
            <span className="qb__switch" aria-hidden />
            <span>
              <span className="tripbar__days serif">{plural(days, 'day')}</span>
              <span className="mono dim">Available only</span>
            </span>
          </label>
        </div>
      </section>

      <section id="results" className="fleet container">
        <aside className="fleet__aside" aria-label="Filters">
          <div className="fleet__aside-inner">{filters}</div>
        </aside>

        <div className="fleet__main">
          <div className="toolbar">
            <p className="toolbar__count" aria-live="polite">
              <span className="serif">{results.length}</span>
              <span className="dim">of {VEHICLES.length} vehicles{f.avail && searched ? ' available for your dates' : ''}</span>
            </p>
            <div className="toolbar__right">
              <button className="toolbar__filters" onClick={() => setDrawer(true)}>
                <Sliders /> Filters {activeCount > 0 && <span className="toolbar__badge">{activeCount}</span>}
              </button>
              <label className="sort">
                <span className="visually-hidden">Sort by</span>
                <select value={f.sort} onChange={(e) => upd(() => ({ sort: e.target.value as Sort }))}>
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {activeCount > 0 && (
            <ul className="activef" aria-label="Active filters">
              {f.q && <ActiveChip label={`“${f.q}”`} onClear={() => upd(() => ({ q: '' }))} />}
              {f.cats.map((c) => (
                <ActiveChip key={c} label={c} onClear={() => upd((f) => ({ cats: toggle(f.cats, c) }))} />
              ))}
              {f.brands.map((b) => (
                <ActiveChip key={b} label={b} onClear={() => upd((f) => ({ brands: toggle(f.brands, b) }))} />
              ))}
              {(f.price[0] !== PRICE_MIN || f.price[1] !== PRICE_MAX) && (
                <ActiveChip label={`${f.price[0]}–${f.price[1]} MAD`} onClear={() => upd(() => ({ price: [PRICE_MIN, PRICE_MAX] }))} />
              )}
              {f.trans !== 'Any' && <ActiveChip label={f.trans} onClear={() => upd(() => ({ trans: 'Any' }))} />}
              {f.fuels.map((fu) => (
                <ActiveChip key={fu} label={fu} onClear={() => upd((f) => ({ fuels: toggle(f.fuels, fu) }))} />
              ))}
              {f.avail && <ActiveChip label="Available for my dates" onClear={() => upd(() => ({ avail: false }))} />}
            </ul>
          )}

          <motion.div layout className="grid">
            <AnimatePresence>
              {results.map((v, i) => (
                <VehicleCard
                  key={v.slug}
                  v={v}
                  index={i}
                  wide={!isMobile && results.length > 2 && (i === 0 || i === 7)}
                  days={searched ? days : 0}
                  available={isAvailable(v, trip.from, trip.to)}
                  freeFrom={nextAvailable(v, trip.from)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {results.length === 0 && (
              <motion.div className="empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="serif">No car matches — yet.</p>
                <p className="dim">Try widening the price range or removing a filter. Our concierge can also source a specific model on request.</p>
                <button className="btn btn--sm" onClick={() => setF(DEFAULTS)}>
                  <span className="btn__label">
                    <span>Reset filters</span>
                    <span aria-hidden>Reset filters</span>
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="drawer__scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.div
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.6, ease: EASE }}
              data-lenis-prevent
            >
              <div className="drawer__head">
                <span className="serif">Filters</span>
                <button onClick={() => setDrawer(false)} aria-label="Close filters">
                  <Close />
                </button>
              </div>
              <div className="drawer__body">{filters}</div>
              <div className="drawer__foot">
                <button className="btn btn--block" onClick={() => setDrawer(false)}>
                  <span className="btn__label">
                    <span>Show {results.length} cars</span>
                    <span aria-hidden>Show {results.length} cars</span>
                  </span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function ActiveChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <motion.li layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
      <button className="activef__chip" onClick={onClear} aria-label={`Remove filter ${label}`}>
        {label} <Close />
      </button>
    </motion.li>
  )
}
