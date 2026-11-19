import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
}

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
)
export const ArrowLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M21 12H4M10 6l-6 6 6 6" />
  </svg>
)
export const ArrowUpRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)
export const ArrowDown = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3v17M6 14l6 6 6-6" />
  </svg>
)
export const Check = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
)
export const Close = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
)
export const Plus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4v16M4 12h16" />
  </svg>
)
export const Minus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 12h16" />
  </svg>
)
export const ChevronDown = (p: P) => (
  <svg {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)
export const Search = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </svg>
)
export const Sliders = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="10" cy="17" r="2" />
  </svg>
)
export const Pin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </svg>
)
export const Calendar = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
)
export const Seat = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 3h5l1 10H8L7 3ZM8 13l-1 4h11l-1-4M9 17v4M16 17v4" />
  </svg>
)
export const Gearbox = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="6" cy="5" r="1.6" />
    <circle cx="12" cy="5" r="1.6" />
    <circle cx="18" cy="5" r="1.6" />
    <circle cx="6" cy="19" r="1.6" />
    <circle cx="12" cy="19" r="1.6" />
    <path d="M6 6.6v10.8M12 6.6v10.8M18 6.6V12H6" />
  </svg>
)
export const Fuel = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 21V4h10v17M2.5 21h13M4 10h10M14 8l3.5 2.5V17a1.5 1.5 0 0 0 3 0V8L18 5.5" />
  </svg>
)
export const Bag = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="7" width="16" height="13" />
    <path d="M9 7V4h6v3M9 11v5M15 11v5" />
  </svg>
)
export const Gauge = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.5 17a8.5 8.5 0 1 1 17 0" />
    <path d="m12 17 4.5-5.5" />
  </svg>
)
export const Bolt = (p: P) => (
  <svg {...base} {...p}>
    <path d="M13 2 5 13.5h6L10 22l8-11.5h-6L13 2Z" />
  </svg>
)
export const Door = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 20V9l6-5h8v16H5ZM5 11h14M15 14h2" />
  </svg>
)
export const Road = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8 3 4 21M16 3l4 18M12 4v3M12 10.5v3M12 17v3" />
  </svg>
)
export const Shield = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3 4.5 6v6c0 4.4 3.2 7.6 7.5 9 4.3-1.4 7.5-4.6 7.5-9V6L12 3Z" />
    <path d="m8.5 12 2.5 2.5L16 9.5" />
  </svg>
)
export const Clock = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5l3.5 2" />
  </svg>
)
export const Phone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 3.5h4l1.5 4.5-2.5 1.5a11 11 0 0 0 6.5 6.5l1.5-2.5 4.5 1.5v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
  </svg>
)
export const Mail = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" />
    <path d="m3 6 9 7 9-7" />
  </svg>
)
export const Star = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="m12 2.8 2.7 6 6.5.6-4.9 4.4 1.4 6.4L12 16.9l-5.7 3.3 1.4-6.4-4.9-4.4 6.5-.6L12 2.8Z" />
  </svg>
)
export const Expand = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
)
export const Menu = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 8h18M3 16h18" />
  </svg>
)
