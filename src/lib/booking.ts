import { locationById } from '../data/locations'
import type { Vehicle } from '../data/vehicles'

export interface Extra {
  id: string
  label: string
  description: string
  price: number
  unit: 'day' | 'trip'
}

export const EXTRAS: Extra[] = [
  { id: 'insurance', label: 'Zero-excess cover', description: 'Reduce your liability to 0 MAD, tyres and glass included.', price: 350, unit: 'day' },
  { id: 'chauffeur', label: 'Private chauffeur', description: 'A bilingual professional driver, up to 10 hours per day.', price: 1200, unit: 'day' },
  { id: 'driver', label: 'Additional driver', description: 'Share the wheel with a second named driver.', price: 150, unit: 'day' },
  { id: 'meet', label: 'Airport meet & greet', description: 'Name board in arrivals and escort to your car.', price: 300, unit: 'trip' },
  { id: 'child', label: 'Child seat', description: 'ISOFIX seat fitted for your child’s age and size.', price: 80, unit: 'day' },
  { id: 'wifi', label: '4G Wi-Fi hotspot', description: 'Unlimited data for up to 10 devices across Morocco.', price: 60, unit: 'day' },
  { id: 'sahara', label: 'Sahara kit', description: 'Sand boards, compressor, cool box and satellite messenger.', price: 250, unit: 'day' },
]

export const ONE_WAY_FEE = 900
export const DELIVERY_FEE = 250

export const DAY_MS = 86_400_000

export function toISODate(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function parseISODate(s: string | null | undefined): Date | null {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null
  const [y, m, d] = s.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return Number.isNaN(date.getTime()) ? null : date
}

export function addDays(d: Date, n: number) {
  const c = new Date(d)
  c.setDate(c.getDate() + n)
  return c
}

export function today() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

/** Rental days between two ISO dates (minimum 1). Returns 0 when invalid. */
export function rentalDays(from: string, to: string) {
  const a = parseISODate(from)
  const b = parseISODate(to)
  if (!a || !b) return 0
  const diff = Math.round((b.getTime() - a.getTime()) / DAY_MS)
  return diff >= 1 ? diff : 0
}

export function discountRate(days: number) {
  if (days >= 30) return 0.25
  if (days >= 14) return 0.15
  if (days >= 7) return 0.1
  return 0
}

export interface Quote {
  days: number
  base: number
  discount: number
  discountRate: number
  extras: { id: string; label: string; amount: number }[]
  oneWay: number
  delivery: number
  total: number
}

export function computeQuote(
  vehicle: Vehicle,
  { from, to, pickup, dropoff, extras = [] }: { from: string; to: string; pickup?: string; dropoff?: string; extras?: string[] },
): Quote {
  const days = rentalDays(from, to)
  const base = vehicle.price * days
  const rate = discountRate(days)
  const discount = Math.round(base * rate)
  const extraLines = EXTRAS.filter((e) => extras.includes(e.id)).map((e) => ({
    id: e.id,
    label: e.label,
    amount: e.unit === 'day' ? e.price * Math.max(days, 1) : e.price,
  }))
  const p = locationById(pickup)
  const r = locationById(dropoff)
  const oneWay = p && r && p.city !== r.city ? ONE_WAY_FEE : 0
  const delivery = (p?.type === 'delivery' ? DELIVERY_FEE : 0) + (r?.type === 'delivery' ? DELIVERY_FEE : 0)
  const total = base - discount + extraLines.reduce((s, e) => s + e.amount, 0) + oneWay + delivery
  return { days, base, discount, discountRate: rate, extras: extraLines, oneWay, delivery, total }
}

/** Mock availability: checks the requested window against the vehicle's reserved offsets. */
export function isAvailable(vehicle: Vehicle, from: string, to: string) {
  const a = parseISODate(from)
  const b = parseISODate(to)
  if (!a || !b) return true
  const t0 = today()
  return !vehicle.booked.some(([s, e]) => {
    const bs = addDays(t0, s)
    const be = addDays(t0, e)
    return a < be && b > bs
  })
}

/** Next date (ISO) from which the vehicle is free, after the requested start. */
export function nextAvailable(vehicle: Vehicle, from: string) {
  const a = parseISODate(from) ?? today()
  const t0 = today()
  let latest: Date | null = null
  for (const [s, e] of vehicle.booked) {
    const bs = addDays(t0, s)
    const be = addDays(t0, e)
    if (a >= bs && a < be && (!latest || be > latest)) latest = be
  }
  return latest ? toISODate(latest) : null
}

export function bookingReference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < 6; i++) s += alphabet[Math.floor(Math.random() * alphabet.length)]
  return `SF-${s}`
}
