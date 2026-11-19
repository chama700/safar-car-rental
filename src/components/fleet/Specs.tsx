import type { Vehicle } from '../../data/vehicles'
import { Fuel, Gearbox, Seat } from '../ui/Icons'

/** Compact transmission / fuel / seats line used across cards and lists. */
export function SpecLine({ v, className }: { v: Vehicle; className?: string }) {
  return (
    <ul className={['specline', className].filter(Boolean).join(' ')}>
      <li>
        <Gearbox aria-hidden />
        <span className="visually-hidden">Transmission: </span>
        {v.transmission}
      </li>
      <li>
        <Fuel aria-hidden />
        <span className="visually-hidden">Fuel: </span>
        {v.fuel}
      </li>
      <li>
        <Seat aria-hidden />
        {v.seats} seats
      </li>
    </ul>
  )
}
