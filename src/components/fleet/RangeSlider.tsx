import { formatNumber } from '../../lib/format'

interface Props {
  min: number
  max: number
  step?: number
  value: [number, number]
  onChange: (v: [number, number]) => void
  label: string
}

/** Two native range inputs stacked on one track — accessible and keyboard-friendly. */
export function RangeSlider({ min, max, step = 50, value, onChange, label }: Props) {
  const [lo, hi] = value
  const pct = (n: number) => ((n - min) / (max - min)) * 100
  return (
    <div className="range">
      <div className="range__values">
        <span>
          {formatNumber(lo)} <small>MAD</small>
        </span>
        <span>
          {formatNumber(hi)} <small>MAD</small>
        </span>
      </div>
      <div className="range__track">
        <span className="range__fill" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          aria-label={`${label} minimum`}
          onChange={(e) => onChange([Math.min(Number(e.target.value), hi - step), hi])}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          aria-label={`${label} maximum`}
          onChange={(e) => onChange([lo, Math.max(Number(e.target.value), lo + step)])}
        />
      </div>
    </div>
  )
}
