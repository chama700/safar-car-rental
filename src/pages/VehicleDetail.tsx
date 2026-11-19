import { Link, useParams } from 'react-router'
import { motion } from 'framer-motion'
import { VEHICLES, vehicleBySlug, vehicleName } from '../data/vehicles'
import { Gallery } from '../components/vehicle/Gallery'
import { BookingPanel } from '../components/vehicle/BookingPanel'
import { Availability } from '../components/vehicle/Availability'
import { VehicleCard } from '../components/fleet/VehicleCard'
import { Counter, EASE, Reveal, SplitLines } from '../components/ui/Reveal'
import { ArrowLeft, Bag, Bolt, Check, Door, Fuel, Gauge, Gearbox, Road, Seat, Shield, Star } from '../components/ui/Icons'
import { formatNumber } from '../lib/format'
import { useDocumentTitle } from '../lib/hooks'
import { scrollToEl } from '../lib/smooth-scroll'
import NotFound from './NotFound'

const INCLUDED = [
  'Comprehensive insurance & theft protection',
  'Unlimited roadside assistance, 24/7',
  'Delivery to any SAFAR lounge or airport',
  'Professionally detailed before every rental',
  'Full tank and chilled water on handover',
  'Bilingual concierge on WhatsApp',
]

export default function VehicleDetail() {
  const { slug } = useParams()
  const v = vehicleBySlug(slug)
  useDocumentTitle(v ? vehicleName(v) : 'Vehicle not found')
  if (!v) return <NotFound />

  const related = VEHICLES.filter((x) => x.slug !== v.slug)
    .sort((a, b) => Number(b.category === v.category) - Number(a.category === v.category) || Math.abs(a.price - v.price) - Math.abs(b.price - v.price))
    .slice(0, 3)

  const specs: { icon: JSX.Element; label: string; value: string }[] = [
    { icon: <Gearbox />, label: 'Transmission', value: v.transmission },
    { icon: <Fuel />, label: 'Fuel type', value: v.fuel },
    { icon: <Seat />, label: 'Seats', value: `${v.seats} adults` },
    { icon: <Door />, label: 'Doors', value: String(v.doors) },
    { icon: <Bag />, label: 'Luggage', value: `${v.luggage} large ${v.luggage === 1 ? 'bag' : 'bags'}` },
    { icon: <Bolt />, label: 'Engine', value: v.engine },
    { icon: <Road />, label: 'Drivetrain', value: v.drivetrain },
    { icon: <Gauge />, label: 'Consumption', value: v.consumption },
    { icon: <Shield />, label: 'Deposit', value: `${formatNumber(v.deposit)} MAD` },
  ]

  return (
    <>
      <section className="vd container">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.7, ease: EASE }}>
          <Link to="/fleet" className="vd__back link">
            <ArrowLeft /> The collection
          </Link>
        </motion.div>

        <header className="vd__head">
          <div>
            <Reveal>
              <span className="eyebrow">
                {v.brand} · {v.category} · {v.year}
              </span>
            </Reveal>
            <SplitLines as="h1" className="h1 vd__title" trigger="mount" delay={0.7} lines={[v.model]} />
            <Reveal delay={0.9}>
              <p className="vd__tagline serif">{v.tagline}</p>
            </Reveal>
          </div>
          <Reveal delay={1} className="vd__meta">
            <span className="vd__rating">
              <Star /> {v.rating.toFixed(2)} <span className="dim">· {v.trips} journeys</span>
            </span>
            <span className="tag">{v.color}</span>
          </Reveal>
        </header>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.75, ease: EASE }}>
          <Gallery images={v.images} name={vehicleName(v)} />
        </motion.div>

        <div className="vd__body">
          <div className="vd__main">
            <ul className="vd__figures">
              {[
                { v: v.power, s: ' hp', l: 'Power' },
                { v: v.acceleration, s: ' s', l: '0 – 100 km/h', d: 1 },
                { v: v.topSpeed, s: '', l: 'Top speed, km/h' },
                { v: v.torque, s: ' Nm', l: 'Torque' },
              ].map((f, i) => (
                <Reveal as="li" key={f.l} delay={i * 0.06}>
                  <span className="serif vd__fig">
                    <Counter value={f.v} decimals={f.d ?? 0} suffix={f.s} />
                  </span>
                  <span className="mono dim">{f.l}</span>
                </Reveal>
              ))}
            </ul>

            <Reveal className="vd__section">
              <h2 className="vd__h">The car</h2>
              <div className="vd__desc">
                {v.description.map((p, i) => (
                  <p key={i} className={i === 0 ? 'vd__lead' : ''}>
                    {p}
                  </p>
                ))}
              </div>
              <ul className="vd__highlights">
                {v.highlights.map((h) => (
                  <li key={h}>
                    <span className="vd__hl-dot" /> {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="vd__section">
              <h2 className="vd__h">Specifications</h2>
              <dl className="vd__specs">
                {specs.map((s) => (
                  <div key={s.label}>
                    <dt>
                      {s.icon}
                      {s.label}
                    </dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="vd__section">
              <h2 className="vd__h">Availability</h2>
              <Availability v={v} />
            </Reveal>

            <Reveal className="vd__section">
              <h2 className="vd__h">Comfort & technology</h2>
              <ul className="vd__features">
                {v.features.map((f) => (
                  <li key={f}>
                    <Check /> {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="vd__section vd__included">
              <h2 className="vd__h">Included with every rental</h2>
              <ul>
                {INCLUDED.map((x) => (
                  <li key={x}>
                    <Check /> {x}
                  </li>
                ))}
              </ul>
              <p className="dim vd__terms">
                {v.kmPerDay} km per day included (extra km 3 MAD). Minimum driver age {v.minAge}, licence held for 3+ years.
              </p>
            </Reveal>
          </div>

          <aside className="vd__aside" aria-label="Reserve this car">
            <div className="vd__sticky">
              <BookingPanel v={v} />
            </div>
          </aside>
        </div>
      </section>

      <section className="related section">
        <div className="container">
          <div className="related__head">
            <SplitLines as="h2" className="h2" lines={['You may also', <em key="l">like.</em>]} />
            <Link to="/fleet" className="link">
              Full collection
            </Link>
          </div>
          <div className="related__grid">
            {related.map((r, i) => (
              <VehicleCard key={r.slug} v={r} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="mbar">
        <div>
          <span className="serif">{formatNumber(v.price)}</span> <span className="mono dim">MAD / day</span>
        </div>
        <button className="btn btn--clay btn--sm" onClick={() => scrollToEl('#reserve', -80)}>
          <span className="btn__label">
            <span>Reserve</span>
            <span aria-hidden>Reserve</span>
          </span>
        </button>
      </div>
    </>
  )
}
