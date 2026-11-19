import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from './Icons'

type Variant = 'light' | 'ghost' | 'clay' | 'dark'

interface CommonProps {
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  size?: 'md' | 'sm'
  block?: boolean
  className?: string
}

function classes({ variant = 'light', size = 'md', block, className }: CommonProps) {
  return ['btn', variant !== 'light' && `btn--${variant}`, size === 'sm' && 'btn--sm', block && 'btn--block', className]
    .filter(Boolean)
    .join(' ')
}

/** Label rolls vertically on hover while a fill sweeps up from below. */
function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="btn__label">
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
      {arrow && <ArrowRight className="btn__arrow" />}
    </>
  )
}

export function ButtonLink(props: CommonProps & { to: string; state?: unknown; onClick?: () => void; 'aria-label'?: string }) {
  const { to, state, onClick, children, arrow } = props
  return (
    <Link to={to} state={state} onClick={onClick} className={classes(props)} aria-label={props['aria-label']}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  )
}

export function Button(props: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const { children, arrow, variant: _v, size: _s, block: _b, className: _c, ...rest } = props
  return (
    <button {...rest} className={classes(props)}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}
