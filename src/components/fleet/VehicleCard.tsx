import { Link } from 'react-router'
import { motion } from 'framer-motion'
import type { Vehicle } from '../../data/vehicles'
import { Img } from '../ui/Img'
import { SpecLine } from './Specs'
import { formatDate, formatNumber } from '../../lib/format'
import { ArrowUpRight, Star } from '../ui/Icons'
import { EASE } from '../ui/Reveal'

interface Props {
  v: Vehicle
  wide?: boolean
  days?: number
  available?: boolean
  freeFrom?: string | null
  index?: number
}

/** Fleet card. Hovering swaps to the second photograph with a slow zoom. */
export function VehicleCard({ v, wide, days = 0, available = true, freeFrom, index = 0 }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
      transition={{ duration: 0.7, ease: EASE, delay: Math.min(index, 8) * 0.05 }}
      className={['vcard', wide && 'vcard--wide', !available && 'vcard--booked'].filter(Boolean).join(' ')}
    >
      <Link to={`/fleet/${v.slug}`} className="vcard__link" aria-label={`${v.brand} ${v.model} — view details`}>
        <div className="vcard__media">
          <Img
            id={v.images[0].id}
            alt={v.images[0].alt}
            ratio={wide ? 0.62 : 0.72}
            sizes={wide ? '(max-width: 860px) 100vw, 50vw' : '(max-width: 860px) 100vw, (max-width: 1280px) 50vw, 26vw'}
            pos={v.images[0].pos}
            className="vcard__img"
          />
          {v.images[1] && (
            <Img
              id={v.images[1].id}
              alt=""
              ratio={wide ? 0.62 : 0.72}
              sizes={wide ? '(max-width: 860px) 100vw, 50vw' : '(max-width: 860px) 100vw, (max-width: 1280px) 50vw, 26vw'}
              pos={v.images[1].pos}
              className="vcard__img vcard__img--alt"
            />
          )}
          <span className="vcard__badges">
            <span className="tag tag--solid">{v.category}</span>
            {days > 0 && (
              <span className={`tag tag--status${available ? ' is-ok' : ' is-no'}`}>
                {available ? 'Available' : freeFrom ? `Free from ${formatDate(freeFrom)}` : 'Reserved'}
              </span>
            )}
          </span>
          <span className="vcard__rating">
            <Star /> {v.rating.toFixed(2)}
          </span>
        </div>
        <div className="vcard__body">
          <div className="vcard__title">
            <span className="mono dim">{v.brand}</span>
            <h3 className="serif">{v.model}</h3>
            {wide && <p className="vcard__tagline">{v.tagline}</p>}
          </div>
          <SpecLine v={v} />
          <div className="vcard__foot">
            <div className="vcard__price">
              <span className="serif">{formatNumber(v.price)}</span>
              <span className="mono dim">MAD / day</span>
              {days > 0 && (
                <span className="vcard__total">
                  {formatNumber(v.price * days)} MAD for {days} {days === 1 ? 'day' : 'days'}
                </span>
              )}
            </div>
            <span className="vcard__cta">
              View details <ArrowUpRight />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
