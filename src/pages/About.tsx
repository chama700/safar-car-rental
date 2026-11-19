import { PageHeader } from '../components/layout/PageHeader'
import { Img } from '../components/ui/Img'
import { Counter, Reveal, SplitLines } from '../components/ui/Reveal'
import { ButtonLink } from '../components/ui/Button'
import { Emblem } from '../components/ui/Logo'
import { STATS } from '../data/content'
import { useDocumentTitle } from '../lib/hooks'

const TIMELINE = [
  { y: '2014', t: 'Three cars and a promise', d: 'Founded in Marrakech by two friends with a Land Cruiser, a Mercedes and a borrowed office in Guéliz.' },
  { y: '2017', t: 'The Corniche lounge', d: 'Our Casablanca lounge opens on the Atlantic, along with 24-hour airport delivery at Mohammed V.' },
  { y: '2019', t: 'Into the Sahara', d: 'The first Sahara Escape package — Marrakech to Merzouga through the Dadès and Todra gorges.' },
  { y: '2022', t: 'North & south', d: 'Tangier and Agadir join the network, opening the great Atlantic coastal drive end to end.' },
  { y: '2024', t: 'Six cities', d: 'Rabat and Fes complete our map. The collection grows to include the 911 GT3 and the G 63.' },
  { y: '2026', t: 'Twelve thousand journeys', d: 'Still independent, still obsessive about the details, still answering the phone at 3 a.m.' },
]

const VALUES = [
  { ar: 'ضيافة', t: 'Diyafa', s: 'Hospitality', d: 'Moroccan hospitality is our operating manual. Every guest is received as one would be received at home.' },
  { ar: 'إتقان', t: 'Itqan', s: 'Mastery', d: 'The pursuit of perfection in craft — from how a car is detailed to how an invoice is written.' },
  { ar: 'أمانة', t: 'Amana', s: 'Trust', d: 'Transparent prices, honest advice, and the discretion our guests can rely on without asking.' },
]

const PALETTE = [
  { n: 'Nuit', h: '#0C0B0A', c: 'var(--ink)' },
  { n: 'Sable', h: '#E9DFCD', c: 'var(--sand)', dark: true },
  { n: 'Terre', h: '#B5502E', c: 'var(--clay)' },
  { n: 'Laiton', h: '#C9A26B', c: 'var(--brass)', dark: true },
  { n: 'Majorelle', h: '#3B4FD8', c: 'var(--majorelle)' },
]

export default function About() {
  useDocumentTitle('About Us')
  return (
    <>
      <PageHeader
        eyebrow="About SAFAR · سفر"
        lines={['A journey,', <em key="n">not a rental.</em>]}
        image="photo-1580814488128-5880a40726be"
        alt="Courtyard of the Bahia Palace in Marrakech"
        pos="50% 60%"
      >
        <p className="lead">
          SAFAR means journey in Arabic. We are a small, independent Moroccan house that believes the way you travel shapes everything you
          remember.
        </p>
      </PageHeader>

      <section className="story section">
        <div className="container story__grid">
          <div className="story__text">
            <Reveal>
              <span className="eyebrow">Our story</span>
            </Reveal>
            <SplitLines as="h2" className="h1" lines={['Born in Marrakech,', <em key="r">raised on the road.</em>]} />
            <Reveal delay={0.1}>
              <p className="story__lead serif">
                We started SAFAR because we were tired of watching travellers begin the most beautiful drives on earth at a car-hire counter.
              </p>
              <p className="dim">
                Today our collection numbers seventeen exceptional automobiles across six cities. We still personally inspect every car, still
                design every road trip ourselves, and still believe the best service is the one you barely notice — until you need it.
              </p>
            </Reveal>
          </div>
          <div className="story__media">
            <Reveal className="story__img story__img--a">
              <Img id="photo-1624804823268-7d5454caa8c8" alt="Palm-fringed riad pool at dusk" ratio={1.25} sizes="(max-width: 860px) 70vw, 28vw" />
            </Reveal>
            <Reveal className="story__img story__img--b" delay={0.15}>
              <Img id="photo-1662009867642-933d25d401fe" alt="Camel caravan crossing the Sahara dunes at sunset" ratio={1.3} sizes="(max-width: 860px) 60vw, 22vw" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="timeline section theme-light">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Milestones</span>
          </Reveal>
          <ol className="timeline__list">
            {TIMELINE.map((m, i) => (
              <Reveal as="li" key={m.y} delay={(i % 3) * 0.08} className="timeline__item">
                <span className="timeline__year serif">{m.y}</span>
                <span className="timeline__t">{m.t}</span>
                <p className="dim">{m.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="values section">
        <div className="container">
          <div className="values__head">
            <Reveal>
              <span className="eyebrow">What we stand for</span>
            </Reveal>
            <SplitLines as="h2" className="h1" lines={['Three words', <em key="w">we live by.</em>]} />
          </div>
          <ul className="values__list">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 0.1} className="value">
                <span className="value__ar" lang="ar">
                  {v.ar}
                </span>
                <span className="value__t serif">
                  {v.t} <em>— {v.s}</em>
                </span>
                <p className="dim">{v.d}</p>
              </Reveal>
            ))}
          </ul>
          <ul className="stats about__stats">
            {STATS.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.08} className="stats__item">
                <span className="stats__value serif">
                  <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
                </span>
                <span className="stats__label">{s.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="identity section">
        <div className="container identity__grid">
          <div className="identity__mark">
            <Reveal className="identity__emblem">
              <Emblem size={220} animate />
            </Reveal>
          </div>
          <div>
            <Reveal>
              <span className="eyebrow">The SAFAR mark</span>
            </Reveal>
            <SplitLines as="h2" className="h2" lines={['A star, a horizon,', <em key="r">a road.</em>]} />
            <Reveal delay={0.1}>
              <p className="dim identity__copy">
                Our emblem interlaces two squares into the eight-pointed star found in zellige across the kingdom. A single terracotta line —
                the horizon, the road ahead — runs straight through it. The palette is drawn from Moroccan dusk: the night sky, desert sand,
                the earth of Marrakech’s walls, burnished brass lanterns and a single touch of Majorelle blue.
              </p>
            </Reveal>
            <ul className="palette">
              {PALETTE.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 0.06} className={`swatch${p.dark ? ' swatch--light' : ''}`}>
                  <span className="swatch__chip" style={{ background: p.c }} />
                  <span className="serif">{p.n}</span>
                  <span className="mono dim">{p.h}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal className="type-spec" delay={0.1}>
              <div>
                <span className="serif type-spec__big">Aa</span>
                <span className="mono dim">Montserrat Light — display</span>
              </div>
              <div>
                <span className="type-spec__big type-spec__sans">Aa</span>
                <span className="mono dim">Open Sans — reading text</span>
              </div>
              <div>
                <span className="type-spec__big" style={{ fontFamily: 'var(--mono)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Aa
                </span>
                <span className="mono dim">Montserrat Semibold — labels</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="about-cta section theme-light">
        <div className="container about-cta__inner">
          <SplitLines as="h2" className="h-display" lines={['Let us plan', <em key="y">your road.</em>]} />
          <Reveal delay={0.1} className="about-cta__btns">
            <ButtonLink to="/booking" variant="dark" arrow>
              Book a car
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              Talk to us
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  )
}
