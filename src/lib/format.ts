import { parseISODate } from './booking'

const mad = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** 12 400 → "12,400" */
export const formatNumber = (n: number) => mad.format(n)
export const formatMAD = (n: number) => `${mad.format(n)} MAD`

const dateFmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
const dateLong = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export function formatDate(iso: string, long = false) {
  const d = parseISODate(iso)
  if (!d) return ''
  return (long ? dateLong : dateFmt).format(d)
}

export const pad2 = (n: number) => String(n).padStart(2, '0')

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
