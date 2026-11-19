import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES } from '../data/content'
import { PageHeader } from '../components/layout/PageHeader'
import { Img } from '../components/ui/Img'
import { EASE, Reveal, SplitLines } from '../components/ui/Reveal'
import { ButtonLink } from '../components/ui/Button'
import { Check, Plus } from '../components/ui/Icons'
import { pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/hooks'
import { scrollToEl } from '../lib/smooth-scroll'

const PROCESS = [
  { t: 'Choose', d: 'Pick your car and dates online, or simply message our concierge with your plans.' },
  { t: 'Confirm', d: 'We confirm availability within 15 minutes and send a digital voucher — no payment upfront.' },
  { t: 'Receive', d: 'Your car is delivered to the terminal, lounge, hotel or riad door, detailed and fuelled.' },
  { t: 'Return', d: 'Leave it at any SAFAR city. No fuel games, no queues — just a handshake and a receipt.' },
]

const PACKAGES = [
  {
    name: 'Sahara Escape',
    days: '5 days · 4 nights',
    route: 'Marrakech → Tizi n’Tichka → Dadès → Merzouga → Marrakech',
    price: '14,900',
    car: 'Toyota Land Cruiser 300',
    image: 'photo-1662009867642-933d25d401fe',
  },
  {
    name: 'Atlas & Kasbahs',
    days: '4 days · 3 nights',
    route: 'Marrakech → Imlil → Aït Benhaddou → Ouarzazate → Marrakech',
    price: '18,500',
    car: 'Range Rover Autobiography',
    image: 'photo-1565458901745-4c797b564f73',
  },
  {
    name: 'Atlantic Grand Tour',
    days: '6 days · 5 nights',
    route: 'Tangier → Rabat → Casablanca → Essaouira → Agadir',
    price: '29,800',
    car: 'Porsche 911 Carrera S',
    image: 'photo-1536868313473-7480e7c169f8',
  },
]

const FAQ = [
  { q: 'What do I need to rent a car in Morocco?', a: 'A valid driving licence held for at least three years, a passport or national ID, and a credit card for the security deposit. International licences are recommended for non-Latin-script licences.' },
  { q: 'Is insurance included in the price?', a: 'Yes. Every rate includes comprehensive insurance, theft protection and 24/7 roadside assistance. You can reduce your excess to zero with our Zero-excess cover.' },
  { q: 'Can I pick up in one city and return in another?', a: 'Absolutely. One-way rentals between any two SAFAR cities carry a single transfer fee of 900 MAD, shown transparently in your quote.' },
  { q: 'Do you deliver to riads inside the medina?', a: 'Cars cannot enter most medinas, so we hand over at the nearest gate and a porter brings your luggage. Our concierge coordinates everything with your riad.' },
  { q: 'Can I drive to the desert in a sports car?', a: 'The roads to Merzouga are fully paved and beautiful in a 911. For off-piste dune access, we recommend the Land Cruiser or Duster 4x4, or our guided desert transfers.' },
  { q: 'How does cancellation work?', a: 'Cancel free of charge up to 48 hours before pickup. Within 48 hours, one rental day is retained. Date changes are always free, subject to availability.' },
]

export default function Services() {
  useDocumentTitle('Services')
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <PageHeader
        eyebrow="Services · Beyond the keys"
        lines={['Every detail,', <em key="h">handled.</em>]}
        image="photo-1566418435844-de31659bfcc3"
        alt="Winding mountain road through the High Atlas"
        pos="50% 55%"
      >
        <p className="lead">
          From the moment your flight lands to the last kilometre of your journey, our concierge team takes care of everything around the
          drive.
        </p>
        <ul className="phead__links">
          {SERVICES.map((s, i) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToEl(`#${s.slug}`)
                }}
              >
                <span className="mono dim">{pad2(i + 1)}</span> {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="services container">
        {SERVICES.map((s, i) => (
          <article key={s.slug} id={s.slug} className={`service${i % 2 ? ' service--flip' : ''}`}>
            <Reveal className="service__media">
              <Img id={s.image} alt={s.title} ratio={0.75} sizes="(max-width: 860px) 100vw, 55vw" pos={s.pos} />
              <span className="service__num serif">{pad2(i + 1)}</span>
            </Reveal>
            <div className="service__text">
              <Reveal>
                <span className="eyebrow">{s.price}</span>
              </Reveal>
              <SplitLines as="h2" className="h2 service__title" lines={[s.title]} />
              <Reveal delay={0.1}>
                <p className="service__short serif">{s.short}</p>
                <p className="dim service__copy">{s.copy}</p>
                <ul className="service__points">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Check /> {p}
                    </li>
                  ))}
                </ul>
                <div className="service__ctas">
                  <ButtonLink to={s.slug === 'business' || s.slug === 'long-term' ? '/contact' : '/booking'} arrow>
                    {s.slug === 'business' || s.slug === 'long-term' ? 'Request a proposal' : 'Book with this service'}
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <section className="process section theme-light">
        <div className="container">
          <div className="process__head">
            <Reveal>
              <span className="eyebrow">How it works</span>
            </Reveal>
            <SplitLines as="h2" className="h1" lines={['Four steps.', <em key="z">Zero friction.</em>]} />
          </div>
          <ol className="process__list">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.08}>
                <span className="process__num serif">{pad2(i + 1)}</span>
                <span className="process__t h3">{p.t}</span>
                <p className="dim">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="road-trips" className="packages section">
        <div className="container">
          <div className="packages__head">
            <div>
              <Reveal>
                <span className="eyebrow">Road trip packages</span>
              </Reveal>
              <SplitLines as="h2" className="h1" lines={['Journeys,', <em key="c">curated.</em>]} />
            </div>
            <Reveal delay={0.1}>
              <p className="lead">Car, hand-picked stays, offline route book and satellite support — one price, per couple.</p>
            </Reveal>
          </div>
          <div className="packages__grid">
            {PACKAGES.map((p, i) => (
              <Reveal as="article" key={p.name} className="pkg" delay={i * 0.1}>
                <div className="pkg__media">
                  <Img id={p.image} alt={p.name} ratio={1.2} sizes="(max-width: 860px) 100vw, 33vw" />
                  <span className="pkg__days mono">{p.days}</span>
                </div>
                <div className="pkg__body">
                  <h3 className="serif pkg__name">{p.name}</h3>
                  <p className="dim pkg__route">{p.route}</p>
                  <p className="pkg__car mono">With {p.car}</p>
                  <div className="pkg__foot">
                    <span>
                      <span className="mono dim">From</span> <span className="serif pkg__price">{p.price}</span> <span className="mono dim">MAD</span>
                    </span>
                    <ButtonLink to="/contact" size="sm" variant="ghost">
                      Enquire
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="faq section">
        <div className="container faq__grid">
          <div>
            <Reveal>
              <span className="eyebrow">Questions</span>
            </Reveal>
            <SplitLines as="h2" className="h1" lines={['Good to', <em key="k">know.</em>]} />
            <Reveal delay={0.1}>
              <p className="lead faq__lead">Can’t find your answer? Our concierge replies on WhatsApp in minutes, day and night.</p>
              <ButtonLink to="/contact" variant="ghost" arrow>
                Ask the concierge
              </ButtonLink>
            </Reveal>
          </div>
          <ul className="faq__list">
            {FAQ.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                  <h3>
                    <button aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                      <span>{f.q}</span>
                      <Plus />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        role="region"
                        aria-labelledby={`faq-q-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="faq__a"
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
