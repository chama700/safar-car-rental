import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import type { Vehicle } from '../../data/vehicles'
import { useTrip } from '../../lib/trip'
import { EXTRAS, addDays, computeQuote, isAvailable, nextAvailable, parseISODate, toISODate } from '../../lib/booking'
import { DatePicker, LocationPicker } from '../ui/Fields'
import { Check } from '../ui/Icons'
import { formatDate, formatNumber, plural } from '../../lib/format'
import { Button } from '../ui/Button'
import { EASE } from '../ui/Reveal'

export function BookingPanel({ v }: { v: Vehicle }) {
  const { trip, setTrip, markSearched } = useTrip()
  const [extras, setExtras] = useState<string[]>(['insurance'])
  const navigate = useNavigate()
  const q = computeQuote(v, { ...trip, extras })
  const available = isAvailable(v, trip.from, trip.to)
  const freeFrom = nextAvailable(v, trip.from)
  const panelExtras = EXTRAS.filter((e) => e.id !== 'sahara' || v.category === 'SUV' || v.slug === 'dacia-duster')

  const reserve = () => {
    markSearched()
    navigate(`/booking?vehicle=${v.slug}&extras=${extras.join(',')}&step=2`)
  }

  return (
    <div className="bpanel" id="reserve">
      <div className="bpanel__head">
        <div>
          <span className="bpanel__price serif">{formatNumber(v.price)}</span>
          <span className="mono dim"> MAD / day</span>
        </div>
        <span className="mono dim">All-inclusive · VAT incl.</span>
      </div>

      <div className="bpanel__fields">
        <LocationPicker label="Pickup" value={trip.pickup} onChange={(id) => setTrip({ pickup: id })} />
        <LocationPicker label="Return" value={trip.dropoff} onChange={(id) => setTrip({ dropoff: id })} />
        <DatePicker
          label="From"
          value={trip.from}
          onChange={(from) => {
            const f = parseISODate(from)!
            const t = parseISODate(trip.to)
            setTrip({ from, ...(t && t <= f ? { to: toISODate(addDays(f, 3)) } : {}) })
          }}
        />
        <DatePicker label="Until" value={trip.to} min={toISODate(addDays(parseISODate(trip.from) ?? new Date(), 1))} onChange={(to) => setTrip({ to })} />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={available ? 'ok' : 'no'}
          className={`bpanel__status${available ? ' is-ok' : ' is-no'}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35 }}
          role="status"
        >
          <span className="bpanel__dot" />
          {available
            ? `Available · ${plural(q.days, 'day')}, ${formatDate(trip.from)} → ${formatDate(trip.to)}`
            : `Reserved on these dates${freeFrom ? ` — free from ${formatDate(freeFrom)}` : ''}`}
          {!available && freeFrom && (
            <button
              type="button"
              className="bpanel__shift"
              onClick={() => setTrip({ from: freeFrom, to: toISODate(addDays(parseISODate(freeFrom)!, Math.max(1, q.days))) })}
            >
              Shift my dates
            </button>
          )}
        </motion.p>
      </AnimatePresence>

      <fieldset className="bpanel__extras">
        <legend className="filters__label">Optional services</legend>
        {panelExtras.map((e) => (
          <label key={e.id} className="checkbox bpanel__extra">
            <input
              type="checkbox"
              checked={extras.includes(e.id)}
              onChange={() => setExtras((x) => (x.includes(e.id) ? x.filter((i) => i !== e.id) : [...x, e.id]))}
            />
            <span className="checkbox__box">
              <Check />
            </span>
            <span className="bpanel__extra-text">
              <span>{e.label}</span>
              <span className="mono dim">
                +{formatNumber(e.price)} {e.unit === 'day' ? '/ day' : 'once'}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <dl className="breakdown">
        <div>
          <dt>
            {formatNumber(v.price)} × {plural(q.days, 'day')}
          </dt>
          <dd>{formatNumber(q.base)}</dd>
        </div>
        <AnimatePresence initial={false}>
          {q.discount > 0 && (
            <motion.div key="disc" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="breakdown__good">
              <dt>Long-rental saving ({Math.round(q.discountRate * 100)}%)</dt>
              <dd>−{formatNumber(q.discount)}</dd>
            </motion.div>
          )}
          {q.extras.map((e) => (
            <motion.div key={e.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              <dt>{e.label}</dt>
              <dd>{formatNumber(e.amount)}</dd>
            </motion.div>
          ))}
          {q.oneWay > 0 && (
            <motion.div key="oneway" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <dt>One-way transfer</dt>
              <dd>{formatNumber(q.oneWay)}</dd>
            </motion.div>
          )}
          {q.delivery > 0 && (
            <motion.div key="deliv" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <dt>Hotel delivery & collection</dt>
              <dd>{formatNumber(q.delivery)}</dd>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="breakdown__total">
          <dt>Estimated total</dt>
          <dd>
            <motion.span key={q.total} initial={{ opacity: 0.3, y: 6 }} animate={{ opacity: 1, y: 0 }} className="serif">
              {formatNumber(q.total)}
            </motion.span>{' '}
            <span className="mono">MAD</span>
          </dd>
        </div>
      </dl>

      <Button variant="clay" block arrow onClick={reserve} disabled={!available || q.days < 1}>
        {available ? 'Reserve this car' : 'Unavailable for these dates'}
      </Button>
      <p className="bpanel__note dim">Free cancellation up to 48 h before pickup. Deposit of {formatNumber(v.deposit)} MAD pre-authorised at handover.</p>
    </div>
  )
}
