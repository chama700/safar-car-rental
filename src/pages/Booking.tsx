import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { CATEGORIES, VEHICLES, vehicleBySlug, vehicleName, type Category, type Vehicle } from '../data/vehicles'
import { locationById } from '../data/locations'
import { useTrip } from '../lib/trip'
import { EXTRAS, addDays, bookingReference, computeQuote, isAvailable, nextAvailable, parseISODate, toISODate, type Quote } from '../lib/booking'
import { DatePicker, LocationPicker } from '../components/ui/Fields'
import { Img } from '../components/ui/Img'
import { Button, ButtonLink } from '../components/ui/Button'
import { EASE, SplitLines } from '../components/ui/Reveal'
import { ArrowLeft, Calendar, Check, Pin } from '../components/ui/Icons'
import { Emblem } from '../components/ui/Logo'
import { SpecLine } from '../components/fleet/Specs'
import { formatDate, formatNumber, pad2, plural } from '../lib/format'
import { useDocumentTitle } from '../lib/hooks'
import { scrollToTop } from '../lib/smooth-scroll'

const STEPS = ['Vehicle', 'Itinerary', 'Extras', 'Details', 'Review'] as const
const TIMES = ['08:00', '09:00', '10:00', '11:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

interface Contact {
  firstName: string
  lastName: string
  email: string
  phone: string
  country: string
  flight: string
  notes: string
  age: boolean
  terms: boolean
}
type Errors = Partial<Record<keyof Contact | 'vehicle' | 'dates', string>>

const EMPTY: Contact = { firstName: '', lastName: '', email: '', phone: '', country: 'Morocco', flight: '', notes: '', age: false, terms: false }

export default function Booking() {
  useDocumentTitle('Book your car')
  const [sp, setSp] = useSearchParams()
  const { trip, setTrip, markSearched } = useTrip()
  const initialVehicle = vehicleBySlug(sp.get('vehicle'))
  const [slug, setSlug] = useState(initialVehicle?.slug ?? '')
  const [step, setStep] = useState(() => {
    const s = Number(sp.get('step'))
    return initialVehicle && s >= 1 && s <= 5 ? s - 1 : initialVehicle ? 1 : 0
  })
  const [dir, setDir] = useState(1)
  const [extras, setExtras] = useState<string[]>(() => (sp.get('extras') ?? 'insurance').split(',').filter((e) => EXTRAS.some((x) => x.id === e)))
  const [times, setTimes] = useState({ pickup: '10:00', dropoff: '10:00' })
  const [contact, setContact] = useState<Contact>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [confirmed, setConfirmed] = useState<{ ref: string; quote: Quote; v: Vehicle } | null>(null)
  const [catFilter, setCatFilter] = useState<Category | 'All'>('All')

  const v = vehicleBySlug(slug)
  const quote = v ? computeQuote(v, { ...trip, extras }) : null
  const available = v ? isAvailable(v, trip.from, trip.to) : true

  useEffect(() => {
    const next = new URLSearchParams()
    if (slug) next.set('vehicle', slug)
    next.set('step', String(step + 1))
    setSp(next, { replace: true, preventScrollReset: true })
  }, [slug, step, setSp])

  const validate = (s: number): Errors => {
    const e: Errors = {}
    if (s === 0 && !v) e.vehicle = 'Please choose a vehicle to continue.'
    if (s === 1) {
      if (!quote || quote.days < 1) e.dates = 'The return date must be after the pickup date.'
      else if (!available) {
        const ff = v && nextAvailable(v, trip.from)
        e.dates = `This car is reserved on these dates${ff ? ` — it is free from ${formatDate(ff)}` : ''}. Adjust your dates or choose another car.`
      }
    }
    if (s === 3) {
      if (!contact.firstName.trim()) e.firstName = 'Required'
      if (!contact.lastName.trim()) e.lastName = 'Required'
      if (!EMAIL_RE.test(contact.email.trim())) e.email = 'Enter a valid email address'
      if (contact.phone.replace(/\D/g, '').length < 8) e.phone = 'Enter a valid phone number'
      if (!contact.age) e.age = `The main driver must be at least ${v?.minAge ?? 21} and hold a licence for 3+ years.`
    }
    if (s === 4 && !contact.terms) e.terms = 'Please accept the rental terms to send your request.'
    return e
  }

  const goTo = (n: number) => {
    if (n > step) {
      for (let s = step; s < n; s++) {
        const e = validate(s)
        if (Object.keys(e).length) {
          setErrors(e)
          if (s !== step) {
            setDir(1)
            setStep(s)
          }
          return
        }
      }
    }
    setErrors({})
    setDir(n > step ? 1 : -1)
    setStep(n)
    scrollToTop(false)
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    if (step < 4) return goTo(step + 1)
    for (let s = 0; s <= 4; s++) {
      const e = validate(s)
      if (Object.keys(e).length) {
        setErrors(e)
        setStep(s)
        return
      }
    }
    if (v && quote) {
      markSearched()
      setConfirmed({ ref: bookingReference(), quote, v })
      scrollToTop(false)
    }
  }

  const vehicles = useMemo(
    () => VEHICLES.filter((x) => catFilter === 'All' || x.category === catFilter).sort((a, b) => b.popularity - a.popularity),
    [catFilter],
  )

  if (confirmed) {
    return <Confirmation data={confirmed} contact={contact} times={times} extras={extras} />
  }

  const setC = (patch: Partial<Contact>) => {
    setContact((c) => ({ ...c, ...patch }))
    const keys = Object.keys(patch) as (keyof Contact)[]
    if (keys.some((k) => errors[k])) setErrors((e) => ({ ...e, ...Object.fromEntries(keys.map((k) => [k, undefined])) }))
  }

  return (
    <section className="booking container">
      <header className="booking__head">
        <span className="eyebrow">Reservation · Step {step + 1} of 5</span>
        <SplitLines as="h1" className="h1" trigger="mount" delay={0.6} lines={['Reserve your', <em key="j">journey.</em>]} />
      </header>

      <LayoutGroup id="steps">
        <ol className="steps" aria-label="Booking progress">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                className={`steps__item${i === step ? ' is-current' : ''}${i < step ? ' is-done' : ''}`}
                onClick={() => goTo(i)}
                aria-current={i === step ? 'step' : undefined}
              >
                <span className="steps__num mono">{i < step ? <Check /> : pad2(i + 1)}</span>
                <span className="steps__label">{s}</span>
                {i === step && <motion.span layoutId="step-line" className="steps__line" transition={{ duration: 0.6, ease: EASE }} />}
              </button>
            </li>
          ))}
        </ol>
      </LayoutGroup>

      <div className="booking__grid">
        <form className="booking__form" onSubmit={submit} noValidate>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {step === 0 && (
                <StepBlock title="Choose your car" note="All prices are per day, insurance and VAT included.">
                  <div className="chips booking__chips">
                    {(['All', ...CATEGORIES] as const).map((c) => (
                      <button type="button" key={c} className={`chip${catFilter === c ? ' is-active' : ''}`} onClick={() => setCatFilter(c)}>
                        {catFilter === c && <motion.span layoutId="bk-chip" className="chip__bg" />}
                        <span className="chip__label">{c}</span>
                      </button>
                    ))}
                  </div>
                  <div className="pickgrid" role="radiogroup" aria-label="Vehicle">
                    {vehicles.map((x) => {
                      const ok = isAvailable(x, trip.from, trip.to)
                      return (
                        <label key={x.slug} className={`pickcar${slug === x.slug ? ' is-on' : ''}`}>
                          <input
                            type="radio"
                            name="vehicle"
                            value={x.slug}
                            checked={slug === x.slug}
                            onChange={() => {
                              setSlug(x.slug)
                              setErrors({})
                            }}
                          />
                          <span className="pickcar__media">
                            <Img id={x.images[0].id} alt="" ratio={0.62} sizes="(max-width: 760px) 90vw, 22vw" widths={[480, 768]} pos={x.images[0].pos} />
                            {!ok && <span className="pickcar__flag mono">Reserved on your dates</span>}
                          </span>
                          <span className="pickcar__body">
                            <span className="mono dim">
                              {x.brand} · {x.category}
                            </span>
                            <span className="pickcar__name serif">{x.model}</span>
                            <SpecLine v={x} />
                            <span className="pickcar__price">
                              <span className="serif">{formatNumber(x.price)}</span> <span className="mono dim">MAD / day</span>
                            </span>
                          </span>
                          <span className="pickcar__check" aria-hidden>
                            <Check />
                          </span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.vehicle && <p className="field__error booking__err">{errors.vehicle}</p>}
                </StepBlock>
              )}

              {step === 1 && (
                <StepBlock title="Where & when" note="Pick up at an airport, a SAFAR lounge, or have the car delivered to your hotel or riad.">
                  <div className="itin">
                    <div className="itin__row">
                      <LocationPicker label="Pickup location" value={trip.pickup} onChange={(id) => setTrip({ pickup: id })} />
                      <DatePicker
                        label="Pickup date"
                        value={trip.from}
                        onChange={(from) => {
                          const f = parseISODate(from)!
                          const t = parseISODate(trip.to)
                          setTrip({ from, ...(t && t <= f ? { to: toISODate(addDays(f, 3)) } : {}) })
                          setErrors({})
                        }}
                      />
                      <TimeSelect label="Pickup time" value={times.pickup} onChange={(t) => setTimes({ ...times, pickup: t })} />
                    </div>
                    <div className="itin__row">
                      <LocationPicker label="Return location" value={trip.dropoff} onChange={(id) => setTrip({ dropoff: id })} />
                      <DatePicker
                        label="Return date"
                        value={trip.to}
                        min={toISODate(addDays(parseISODate(trip.from) ?? new Date(), 1))}
                        onChange={(to) => {
                          setTrip({ to })
                          setErrors({})
                        }}
                      />
                      <TimeSelect label="Return time" value={times.dropoff} onChange={(t) => setTimes({ ...times, dropoff: t })} />
                    </div>
                  </div>
                  <div className="itin__summary">
                    <div>
                      <span className="mono dim">Rental duration</span>
                      <motion.span key={quote?.days} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="serif">
                        {plural(quote?.days ?? 0, 'day')}
                      </motion.span>
                    </div>
                    <div>
                      <span className="mono dim">Availability</span>
                      <span className={available ? 'ok' : 'no'}>{available ? '● Confirmed for your dates' : '● Reserved — see below'}</span>
                    </div>
                    {quote && quote.discountRate > 0 && (
                      <div>
                        <span className="mono dim">Long-rental saving</span>
                        <span className="ok">−{Math.round(quote.discountRate * 100)}% applied</span>
                      </div>
                    )}
                    {quote && quote.oneWay > 0 && (
                      <div>
                        <span className="mono dim">One-way</span>
                        <span>+{formatNumber(quote.oneWay)} MAD transfer</span>
                      </div>
                    )}
                  </div>
                  {errors.dates && <p className="field__error booking__err">{errors.dates}</p>}
                  <p className="booking__hint dim">Savings apply automatically: 10% from 7 days, 15% from 14 days, 25% from 30 days.</p>
                </StepBlock>
              )}

              {step === 2 && (
                <StepBlock title="Tailor your journey" note="Add as much or as little as you like. You can change these until 24 h before pickup.">
                  <div className="extras">
                    {EXTRAS.map((e) => {
                      const on = extras.includes(e.id)
                      return (
                        <label key={e.id} className={`extra${on ? ' is-on' : ''}`}>
                          <input type="checkbox" checked={on} onChange={() => setExtras((x) => (on ? x.filter((i) => i !== e.id) : [...x, e.id]))} />
                          <span className="extra__top">
                            <span className="checkbox__box">
                              <Check />
                            </span>
                            <span className="extra__price mono">
                              +{formatNumber(e.price)} MAD {e.unit === 'day' ? '/ day' : 'once'}
                            </span>
                          </span>
                          <span className="extra__label serif">{e.label}</span>
                          <span className="extra__desc dim">{e.description}</span>
                        </label>
                      )
                    })}
                  </div>
                </StepBlock>
              )}

              {step === 3 && (
                <StepBlock title="Main driver" note="We only use these details to prepare your car and contact you about this reservation.">
                  <div className="form-grid">
                    <TextField id="fn" label="First name" autoComplete="given-name" value={contact.firstName} error={errors.firstName} onChange={(x) => setC({ firstName: x })} />
                    <TextField id="ln" label="Last name" autoComplete="family-name" value={contact.lastName} error={errors.lastName} onChange={(x) => setC({ lastName: x })} />
                    <TextField id="em" label="Email" type="email" autoComplete="email" value={contact.email} error={errors.email} onChange={(x) => setC({ email: x })} />
                    <TextField id="ph" label="Phone (WhatsApp)" type="tel" autoComplete="tel" placeholder="+212 6 00 00 00 00" value={contact.phone} error={errors.phone} onChange={(x) => setC({ phone: x })} />
                    <div className="field">
                      <label className="field__label" htmlFor="ct">
                        Country of residence
                      </label>
                      <select id="ct" className="field__input" value={contact.country} onChange={(e) => setC({ country: e.target.value })}>
                        {['Morocco', 'France', 'Spain', 'United Kingdom', 'United States', 'Germany', 'Italy', 'United Arab Emirates', 'Saudi Arabia', 'Other'].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <TextField id="fl" label="Flight number (optional)" placeholder="e.g. AT 801" value={contact.flight} onChange={(x) => setC({ flight: x })} />
                    <div className="field form-grid__full">
                      <label className="field__label" htmlFor="nt">
                        Requests (optional)
                      </label>
                      <textarea
                        id="nt"
                        className="field__input"
                        placeholder="Child seat age, delivery address, celebration…"
                        value={contact.notes}
                        onChange={(e) => setC({ notes: e.target.value })}
                      />
                    </div>
                    <div className="form-grid__full">
                      <label className="checkbox">
                        <input type="checkbox" checked={contact.age} onChange={(e) => setC({ age: e.target.checked })} aria-describedby={errors.age ? 'age-err' : undefined} />
                        <span className="checkbox__box">
                          <Check />
                        </span>
                        <span>
                          The main driver is at least {v?.minAge ?? 21} years old and has held a driving licence for 3+ years.
                        </span>
                      </label>
                      {errors.age && (
                        <p id="age-err" className="field__error" style={{ marginTop: 8 }}>
                          {errors.age}
                        </p>
                      )}
                    </div>
                  </div>
                </StepBlock>
              )}

              {step === 4 && v && quote && (
                <StepBlock title="Review your request" note="Nothing is charged now. A concierge confirms within 15 minutes, day or night.">
                  <dl className="review">
                    <ReviewRow label="Vehicle" onEdit={() => goTo(0)}>
                      {vehicleName(v)} <span className="dim">· {v.category}</span>
                    </ReviewRow>
                    <ReviewRow label="Pickup" onEdit={() => goTo(1)}>
                      {locationById(trip.pickup)?.label}
                      <span className="dim">
                        {' '}
                        · {formatDate(trip.from, true)}, {times.pickup}
                      </span>
                    </ReviewRow>
                    <ReviewRow label="Return" onEdit={() => goTo(1)}>
                      {locationById(trip.dropoff)?.label}
                      <span className="dim">
                        {' '}
                        · {formatDate(trip.to, true)}, {times.dropoff}
                      </span>
                    </ReviewRow>
                    <ReviewRow label="Extras" onEdit={() => goTo(2)}>
                      {quote.extras.length ? quote.extras.map((e) => e.label).join(', ') : 'None'}
                    </ReviewRow>
                    <ReviewRow label="Driver" onEdit={() => goTo(3)}>
                      {contact.firstName} {contact.lastName} <span className="dim">· {contact.email} · {contact.phone}</span>
                    </ReviewRow>
                  </dl>
                  <label className="checkbox review__terms">
                    <input type="checkbox" checked={contact.terms} onChange={(e) => setC({ terms: e.target.checked })} />
                    <span className="checkbox__box">
                      <Check />
                    </span>
                    <span>
                      I accept the{' '}
                      <Link to="/legal/terms" className="u" target="_blank">
                        rental terms
                      </Link>{' '}
                      and{' '}
                      <Link to="/legal/privacy" className="u" target="_blank">
                        privacy policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.terms && <p className="field__error booking__err">{errors.terms}</p>}
                </StepBlock>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="booking__nav">
            {step > 0 ? (
              <button type="button" className="link" onClick={() => goTo(step - 1)}>
                <ArrowLeft /> Back
              </button>
            ) : (
              <Link to="/fleet" className="link">
                <ArrowLeft /> Browse the fleet
              </Link>
            )}
            <Button type="submit" variant={step === 4 ? 'clay' : 'light'} arrow>
              {step === 4 ? 'Send booking request' : `Continue to ${STEPS[step + 1].toLowerCase()}`}
            </Button>
          </div>
        </form>

        <aside className="summary" aria-label="Booking summary">
          <div className="summary__sticky">
            <AnimatePresence mode="wait">
              {v ? (
                <motion.div key={v.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <div className="summary__media">
                    <Img id={v.images[0].id} alt={v.images[0].alt} ratio={0.62} sizes="(max-width: 1080px) 100vw, 30vw" pos={v.images[0].pos} />
                  </div>
                  <div className="summary__body">
                    <span className="mono dim">
                      {v.brand} · {v.category}
                    </span>
                    <p className="summary__name serif">{v.model}</p>
                    <ul className="summary__trip">
                      <li>
                        <Pin /> {locationById(trip.pickup)?.short} → {locationById(trip.dropoff)?.short}
                      </li>
                      <li>
                        <Calendar /> {formatDate(trip.from)} → {formatDate(trip.to)} · {plural(quote?.days ?? 0, 'day')}
                      </li>
                    </ul>
                    {quote && (
                      <dl className="breakdown summary__bd">
                        <div>
                          <dt>
                            {formatNumber(v.price)} × {plural(quote.days, 'day')}
                          </dt>
                          <dd>{formatNumber(quote.base)}</dd>
                        </div>
                        {quote.discount > 0 && (
                          <div className="breakdown__good">
                            <dt>Long-rental saving</dt>
                            <dd>−{formatNumber(quote.discount)}</dd>
                          </div>
                        )}
                        {quote.extras.map((e) => (
                          <div key={e.id}>
                            <dt>{e.label}</dt>
                            <dd>{formatNumber(e.amount)}</dd>
                          </div>
                        ))}
                        {quote.oneWay > 0 && (
                          <div>
                            <dt>One-way transfer</dt>
                            <dd>{formatNumber(quote.oneWay)}</dd>
                          </div>
                        )}
                        {quote.delivery > 0 && (
                          <div>
                            <dt>Hotel delivery & collection</dt>
                            <dd>{formatNumber(quote.delivery)}</dd>
                          </div>
                        )}
                        <div className="breakdown__total">
                          <dt>Estimated total</dt>
                          <dd>
                            <motion.span key={quote.total} initial={{ opacity: 0.3, y: 6 }} animate={{ opacity: 1, y: 0 }} className="serif">
                              {formatNumber(quote.total)}
                            </motion.span>{' '}
                            <span className="mono">MAD</span>
                          </dd>
                        </div>
                      </dl>
                    )}
                    <p className="summary__note dim">Deposit {formatNumber(v.deposit)} MAD, pre-authorised at handover. Pay on arrival by card or bank transfer.</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="none" className="summary__empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Emblem size={48} />
                  <p className="serif">Your journey begins with a car.</p>
                  <p className="dim">Select a vehicle to see your live quote.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </section>
  )
}

function StepBlock({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div className="stepblock">
      <h2 className="h3">{title}</h2>
      <p className="dim stepblock__note">{note}</p>
      <div className="stepblock__body">{children}</div>
    </div>
  )
}

function TimeSelect({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="pick">
      <span className="pick__label">{label}</span>
      <span className="pick__value">{value}</span>
      <span className="pick__hint">Local time</span>
      <select className="pick__native" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {TIMES.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
    </div>
  )
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  autoComplete?: string
  placeholder?: string
}) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="field__input"
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <span id={`${id}-err`} className="field__error">
          {error}
        </span>
      )}
    </div>
  )
}

function ReviewRow({ label, children, onEdit }: { label: string; children: ReactNode; onEdit: () => void }) {
  return (
    <div className="review__row">
      <dt className="mono dim">{label}</dt>
      <dd>{children}</dd>
      <button type="button" className="review__edit" onClick={onEdit}>
        Edit
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */

function icsDate(iso: string, time: string) {
  return iso.replace(/-/g, '') + 'T' + time.replace(':', '') + '00'
}

function Confirmation({
  data,
  contact,
  times,
}: {
  data: { ref: string; quote: Quote; v: Vehicle }
  contact: Contact
  times: { pickup: string; dropoff: string }
  extras: string[]
}) {
  const { trip } = useTrip()
  const { ref, quote, v } = data
  const pickup = locationById(trip.pickup)
  const dropoff = locationById(trip.dropoff)

  const downloadIcs = () => {
    const body = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//SAFAR//Booking//EN',
      'BEGIN:VEVENT',
      `UID:${ref}@safar`,
      `DTSTART:${icsDate(trip.from, times.pickup)}`,
      `DTEND:${icsDate(trip.to, times.dropoff)}`,
      `SUMMARY:SAFAR — ${vehicleName(v)} (${ref})`,
      `LOCATION:${pickup?.label ?? ''}`,
      `DESCRIPTION:Pickup ${pickup?.label ?? ''} at ${times.pickup}. Return ${dropoff?.label ?? ''} at ${times.dropoff}. Estimated total ${quote.total} MAD.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `SAFAR-${ref}.ics`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const next = [
    { t: 'Within 15 minutes', d: `A concierge confirms availability and sends your voucher to ${contact.email}.` },
    { t: '24 hours before', d: 'We share your handover details and the name of your SAFAR host on WhatsApp.' },
    { t: `${formatDate(trip.from)}, ${times.pickup}`, d: `Your ${v.model} is waiting at ${pickup?.short}, detailed and fuelled.` },
  ]

  return (
    <section className="confirm">
      <div className="confirm__bg">
        <Img id={v.images[0].id} alt="" sizes="100vw" pos={v.images[0].pos} priority />
      </div>
      <div className="container confirm__inner">
        <motion.div className="confirm__badge" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, delay: 0.8, ease: EASE }}>
          <Emblem size={64} animate />
        </motion.div>
        <motion.span className="eyebrow eyebrow--plain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          Request received · Reference {ref}
        </motion.span>
        <SplitLines
          as="h1"
          className="h-display confirm__title"
          trigger="mount"
          delay={1}
          lines={[`Shukran, ${contact.firstName || 'traveller'}.`, <em key="r">The road is yours.</em>]}
        />
        <motion.p className="lead confirm__lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.9, ease: EASE }}>
          Your request for the {vehicleName(v)} has been sent to our concierge team. This is a demonstration — no payment has been taken and no
          email will be sent.
        </motion.p>

        <motion.div className="confirm__grid" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 1, ease: EASE }}>
          <div className="confirm__card">
            <div className="confirm__media">
              <Img id={v.images[1]?.id ?? v.images[0].id} alt={v.images[1]?.alt ?? v.images[0].alt} ratio={0.6} sizes="(max-width: 860px) 100vw, 40vw" pos={v.images[1]?.pos} />
            </div>
            <dl className="confirm__facts">
              <div>
                <dt className="mono dim">Pickup</dt>
                <dd>
                  {pickup?.label}
                  <span className="dim">
                    {formatDate(trip.from, true)} · {times.pickup}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="mono dim">Return</dt>
                <dd>
                  {dropoff?.label}
                  <span className="dim">
                    {formatDate(trip.to, true)} · {times.dropoff}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="mono dim">Duration</dt>
                <dd>{plural(quote.days, 'day')}</dd>
              </div>
              <div>
                <dt className="mono dim">Estimated total</dt>
                <dd>
                  <span className="serif confirm__total">{formatNumber(quote.total)}</span> MAD
                </dd>
              </div>
            </dl>
          </div>

          <div className="confirm__next">
            <p className="mono dim">What happens next</p>
            <ol>
              {next.map((n, i) => (
                <li key={n.t}>
                  <span className="confirm__step mono">{pad2(i + 1)}</span>
                  <span>
                    <span className="confirm__t">{n.t}</span>
                    <span className="dim">{n.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="confirm__btns">
              <Button onClick={downloadIcs} arrow>
                Add to calendar
              </Button>
              <ButtonLink to="/fleet" variant="ghost">
                Explore the fleet
              </ButtonLink>
            </div>
            <Link to="/" className="link confirm__home">
              Back to home
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
