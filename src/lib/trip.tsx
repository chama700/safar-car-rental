import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { addDays, parseISODate, toISODate, today } from './booking'
import { locationById } from '../data/locations'

/** The traveller's search: where and when. Shared by the hero search, fleet, details and checkout. */
export interface Trip {
  pickup: string
  dropoff: string
  from: string
  to: string
}

interface TripContextValue {
  trip: Trip
  setTrip: (patch: Partial<Trip>) => void
  /** true once the visitor actively searched, so we can show availability */
  searched: boolean
  markSearched: () => void
}

const STORAGE_KEY = 'safar.trip.v1'

export function defaultTrip(): Trip {
  const t = today()
  return {
    pickup: 'marrakech-airport',
    dropoff: 'marrakech-airport',
    from: toISODate(addDays(t, 3)),
    to: toISODate(addDays(t, 7)),
  }
}

/** Ensure dates are in the future and the return follows the pickup. */
export function sanitizeTrip(t: Partial<Trip>): Trip {
  const d = defaultTrip()
  const min = today()
  let from = parseISODate(t.from)
  if (!from || from < min) from = parseISODate(d.from)!
  let to = parseISODate(t.to)
  if (!to || to <= from) to = addDays(from, Math.max(1, 4))
  return {
    pickup: locationById(t.pickup) ? t.pickup! : d.pickup,
    dropoff: locationById(t.dropoff) ? t.dropoff! : locationById(t.pickup) ? t.pickup! : d.dropoff,
    from: toISODate(from),
    to: toISODate(to),
  }
}

function load(): { trip: Trip; searched: boolean } {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return { trip: sanitizeTrip(parsed.trip ?? {}), searched: !!parsed.searched }
    }
  } catch {
    /* storage unavailable — fall back to defaults */
  }
  return { trip: defaultTrip(), searched: false }
}

const TripContext = createContext<TripContextValue | null>(null)

export function TripProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  const setTrip = useCallback((patch: Partial<Trip>) => {
    setState((s) => {
      const next = { ...s.trip, ...patch }
      // keep return after pickup
      const f = parseISODate(next.from)
      const t = parseISODate(next.to)
      if (f && t && t <= f) next.to = toISODate(addDays(f, 1))
      return { ...s, trip: next }
    })
  }, [])

  const markSearched = useCallback(() => setState((s) => ({ ...s, searched: true })), [])

  const value = useMemo(
    () => ({ trip: state.trip, setTrip, searched: state.searched, markSearched }),
    [state, setTrip, markSearched],
  )
  return <TripContext.Provider value={value}>{children}</TripContext.Provider>
}

export function useTrip() {
  const ctx = useContext(TripContext)
  if (!ctx) throw new Error('useTrip must be used within TripProvider')
  return ctx
}
