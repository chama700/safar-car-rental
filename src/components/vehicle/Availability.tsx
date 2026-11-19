import { useState } from 'react'
import type { Vehicle } from '../../data/vehicles'
import { addDays, parseISODate, toISODate, today } from '../../lib/booking'
import { useTrip } from '../../lib/trip'

const DAYS = 35
const wk = new Intl.DateTimeFormat('en-GB', { weekday: 'narrow' })
const mon = new Intl.DateTimeFormat('en-GB', { month: 'short' })

/** Five-week availability strip. Click a free day to start, a later day to finish. */
export function Availability({ v }: { v: Vehicle }) {
  const { trip, setTrip, markSearched } = useTrip()
  const [picking, setPicking] = useState<'from' | 'to'>('from')
  const t0 = today()
  const from = parseISODate(trip.from)
  const to = parseISODate(trip.to)

  const booked = (d: Date) => v.booked.some(([s, e]) => d >= addDays(t0, s) && d < addDays(t0, e))

  const days = Array.from({ length: DAYS }, (_, i) => addDays(t0, i))

  const pick = (d: Date) => {
    markSearched()
    if (picking === 'from' || !from || d <= from) {
      setTrip({ from: toISODate(d), to: toISODate(addDays(d, Math.max(1, to && from ? Math.round((to.getTime() - from.getTime()) / 864e5) : 3))) })
      setPicking('to')
    } else {
      setTrip({ to: toISODate(d) })
      setPicking('from')
    }
  }

  return (
    <div className="avail">
      <div className="avail__legend">
        <span>
          <i className="avail__sw avail__sw--free" /> Available
        </span>
        <span>
          <i className="avail__sw avail__sw--booked" /> Reserved
        </span>
        <span>
          <i className="avail__sw avail__sw--sel" /> Your dates
        </span>
        <span className="mono dim avail__hint">{picking === 'from' ? 'Select a pickup day' : 'Now select a return day'}</span>
      </div>
      <ol className="avail__grid">
        {days.map((d) => {
          const isBooked = booked(d)
          const inRange = from && to && d >= from && d < to
          const isEdge = (from && d.getTime() === from.getTime()) || (to && d.getTime() === to.getTime())
          const first = d.getDate() === 1 || d.getTime() === t0.getTime()
          return (
            <li key={d.getTime()}>
              <button
                className={['avail__day', isBooked && 'is-booked', inRange && 'is-range', isEdge && 'is-edge'].filter(Boolean).join(' ')}
                disabled={isBooked}
                onClick={() => pick(d)}
                aria-label={`${d.toDateString()}${isBooked ? ', reserved' : ', available'}`}
                aria-pressed={!!inRange}
              >
                <span className="avail__wk">{wk.format(d)}</span>
                <span className="avail__num">{d.getDate()}</span>
                {first && <span className="avail__mon">{mon.format(d)}</span>}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
