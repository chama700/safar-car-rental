import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { DatePicker, LocationPicker } from '../ui/Fields'
import { useTrip } from '../../lib/trip'
import { addDays, parseISODate, rentalDays, toISODate } from '../../lib/booking'
import { ArrowRight } from '../ui/Icons'
import { plural } from '../../lib/format'

/** The hero search: four pickers and a submit that hands the trip to the fleet page. */
export function QuickBooking({ className }: { className?: string }) {
  const { trip, setTrip, markSearched } = useTrip()
  const navigate = useNavigate()
  const [sameReturn, setSameReturn] = useState(trip.pickup === trip.dropoff)
  const days = rentalDays(trip.from, trip.to)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    markSearched()
    navigate(`/fleet?from=${trip.from}&to=${trip.to}&pickup=${trip.pickup}&dropoff=${trip.dropoff}#results`)
  }

  return (
    <form className={['qb', className].filter(Boolean).join(' ')} onSubmit={submit} aria-label="Find a car">
      <div className="qb__head">
        <span className="qb__title">Reserve your journey</span>
        <label className="qb__toggle">
          <input
            type="checkbox"
            checked={sameReturn}
            onChange={(e) => {
              setSameReturn(e.target.checked)
              if (e.target.checked) setTrip({ dropoff: trip.pickup })
            }}
          />
          <span className="qb__switch" aria-hidden />
          Return to same location
        </label>
      </div>
      <div className={`qb__grid${sameReturn ? ' qb__grid--same' : ''}`}>
        <LocationPicker
          label="Pickup location"
          value={trip.pickup}
          onChange={(id) => setTrip(sameReturn ? { pickup: id, dropoff: id } : { pickup: id })}
        />
        <AnimatePresence initial={false}>
          {!sameReturn && (
            <motion.div
              className="qb__cell"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <LocationPicker label="Return location" value={trip.dropoff} onChange={(id) => setTrip({ dropoff: id })} />
            </motion.div>
          )}
        </AnimatePresence>
        <DatePicker
          label="Pickup date"
          value={trip.from}
          onChange={(from) => {
            const f = parseISODate(from)!
            const t = parseISODate(trip.to)
            setTrip({ from, ...(t && t <= f ? { to: toISODate(addDays(f, 3)) } : {}) })
          }}
        />
        <DatePicker
          label="Return date"
          value={trip.to}
          min={toISODate(addDays(parseISODate(trip.from) ?? new Date(), 1))}
          onChange={(to) => setTrip({ to })}
        />
        <button type="submit" className="qb__submit">
          <span className="qb__days">
            <motion.span key={days} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              {plural(days, 'day')}
            </motion.span>
          </span>
          <span className="qb__submit-label">
            Search available cars <ArrowRight />
          </span>
        </button>
      </div>
    </form>
  )
}
