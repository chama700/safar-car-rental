import { Link, useParams } from 'react-router'
import { Reveal, SplitLines } from '../components/ui/Reveal'
import { useDocumentTitle } from '../lib/hooks'
import NotFound from './NotFound'

const DOCS: Record<string, { title: string; updated: string; sections: { h: string; p: string }[] }> = {
  terms: {
    title: 'Rental terms',
    updated: '1 November 2026',
    sections: [
      { h: 'Eligibility', p: 'The main driver must meet the minimum age shown for each vehicle (21 to 30 years) and have held a full driving licence for at least three years. A passport or national identity card is required at handover.' },
      { h: 'Rates & inclusions', p: 'Daily rates include comprehensive insurance, theft protection, VAT, roadside assistance and the daily mileage stated on each vehicle page. Additional kilometres are charged at 3 MAD per km.' },
      { h: 'Deposit', p: 'A refundable security deposit is pre-authorised on a credit card at handover. The amount depends on the vehicle and is released within 7 working days of return.' },
      { h: 'Cancellation & changes', p: 'Reservations can be cancelled free of charge up to 48 hours before pickup. Within 48 hours, one rental day is retained. Date changes are free, subject to availability.' },
      { h: 'Fuel & condition', p: 'Vehicles are delivered with a full tank and should be returned full. If not, refuelling is charged at pump price with no service fee. Smoking is not permitted in any vehicle.' },
      { h: 'Territory', p: 'Vehicles may be driven anywhere on paved roads within the Kingdom of Morocco. Off-piste driving is only permitted in 4x4 vehicles, and cross-border travel is not permitted.' },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    updated: '1 November 2026',
    sections: [
      { h: 'What we collect', p: 'Your name, contact details, driving licence information and booking preferences — only what we need to prepare your vehicle and contact you about your reservation.' },
      { h: 'How we use it', p: 'To manage your booking, provide assistance during your rental and, if you opt in, send our seasonal newsletter. We never sell your data.' },
      { h: 'Retention', p: 'Booking records are kept for the period required by Moroccan accounting law. You may request access to, correction or deletion of your personal data at any time.' },
      { h: 'Your rights', p: 'Under Moroccan law 09-08 on the protection of personal data, you may exercise your rights by writing to our concierge team.' },
    ],
  },
  cookies: {
    title: 'Cookie policy',
    updated: '1 November 2026',
    sections: [
      { h: 'Essential storage', p: 'This website stores your current trip search (locations and dates) in your browser’s session storage so it follows you from page to page. It is deleted when you close the tab.' },
      { h: 'No tracking', p: 'This demonstration site uses no advertising cookies, analytics trackers or third-party profiling.' },
      { h: 'Photography', p: 'Images are served by the Unsplash CDN, which may log standard request information such as your IP address.' },
    ],
  },
}

export default function Legal() {
  const { doc = '' } = useParams()
  const d = DOCS[doc]
  useDocumentTitle(d?.title ?? 'Not found')
  if (!d) return <NotFound />
  return (
    <section className="legal container">
      <div className="legal__head">
        <Reveal>
          <span className="eyebrow">Legal · Updated {d.updated}</span>
        </Reveal>
        <SplitLines as="h1" className="h1" trigger="mount" delay={0.6} lines={[d.title]} />
        <nav className="legal__nav" aria-label="Legal documents">
          {Object.entries(DOCS).map(([k, v]) => (
            <Link key={k} to={`/legal/${k}`} className={k === doc ? 'is-active' : ''}>
              {v.title}
            </Link>
          ))}
        </nav>
      </div>
      <div className="legal__body">
        <p className="legal__note dim">SAFAR is a fictional brand created for a portfolio project. These terms are illustrative only.</p>
        {d.sections.map((s, i) => (
          <Reveal key={s.h} className="legal__section" delay={i * 0.04}>
            <h2 className="serif">{s.h}</h2>
            <p className="dim">{s.p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
