import { useId, useRef, type ReactNode } from 'react'
import { CITIES, LOCATIONS, locationById } from '../../data/locations'
import { formatDate } from '../../lib/format'
import { addDays, parseISODate, toISODate, today } from '../../lib/booking'
import { Calendar, ChevronDown, Pin } from './Icons'

/**
 * Premium-looking trigger with a transparent native control layered on top.
 * We keep the native <select>/<input type=date> for accessibility and for the
 * excellent mobile pickers, while the visible layer carries the brand styling.
 */
interface ShellProps {
  label: string
  value: ReactNode
  hint?: ReactNode
  icon?: ReactNode
  children: ReactNode
  className?: string
}

function Shell({ label, value, hint, icon, children, className }: ShellProps) {
  return (
    <div className={['pick', className].filter(Boolean).join(' ')}>
      <span className="pick__label">
        {icon}
        {label}
      </span>
      <span className="pick__value">{value}</span>
      {hint && <span className="pick__hint">{hint}</span>}
      {children}
    </div>
  )
}

export function LocationPicker({
  label,
  value,
  onChange,
  className,
}: {
  label: string
  value: string
  onChange: (id: string) => void
  className?: string
}) {
  const id = useId()
  const loc = locationById(value)
  const city = CITIES.find((c) => c.id === loc?.city)
  const typeLabel = loc?.type === 'airport' ? `${city?.airport.code} · Airport` : loc?.type === 'delivery' ? 'Hotel / riad delivery' : 'SAFAR Lounge'
  return (
    <Shell
      className={className}
      label={label}
      icon={<Pin className="pick__icon" />}
      value={
        <>
          {city?.name ?? 'Select'}
          <ChevronDown className="pick__chev" />
        </>
      }
      hint={typeLabel}
    >
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <select id={id} className="pick__native" value={value} onChange={(e) => onChange(e.target.value)}>
        {CITIES.map((c) => (
          <optgroup key={c.id} label={c.name}>
            {LOCATIONS.filter((l) => l.city === c.id).map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </Shell>
  )
}

export function DatePicker({
  label,
  value,
  onChange,
  min,
  className,
}: {
  label: string
  value: string
  onChange: (iso: string) => void
  min?: string
  className?: string
}) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const d = parseISODate(value)
  const minDate = min ?? toISODate(today())
  return (
    <Shell
      className={className}
      label={label}
      icon={<Calendar className="pick__icon" />}
      value={d ? formatDate(value) : 'Select date'}
      hint={d ? `${d.getFullYear()} · 10:00` : undefined}
    >
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        type="date"
        className="pick__native"
        value={value}
        min={minDate}
        max={toISODate(addDays(today(), 365))}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        onClick={() => {
          try {
            ref.current?.showPicker?.()
          } catch {
            /* some browsers disallow showPicker outside user gestures */
          }
        }}
      />
    </Shell>
  )
}
