import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CITIES } from '../data/locations'
import { EASE, Reveal, SplitLines } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { ArrowUpRight, Check, Clock, Mail, Phone, Pin } from '../components/ui/Icons'
import { Img } from '../components/ui/Img'
import { pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/hooks'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const SUBJECTS = ['A new reservation', 'An existing booking', 'Road trip packages', 'Chauffeur service', 'Business & long-term rental', 'Something else']

interface Form {
  name: string
  email: string
  phone: string
  subject: string
  city: string
  message: string
}

export default function Contact() {
  useDocumentTitle('Contact')
  const [form, setForm] = useState<Form>({ name: '', email: '', phone: '', subject: SUBJECTS[0], city: 'casablanca', message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})
  const [sent, setSent] = useState(false)

  const set = (p: Partial<Form>) => {
    setForm((f) => ({ ...f, ...p }))
    setErrors((e) => ({ ...e, ...Object.fromEntries(Object.keys(p).map((k) => [k, undefined])) }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (form.name.trim().length < 2) errs.name = 'Please tell us your name'
    if (!EMAIL_RE.test(form.email.trim())) errs.email = 'Enter a valid email address'
    if (form.message.trim().length < 10) errs.message = 'A few more words, please (10+ characters)'
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setSent(true)
  }

  return (
    <>
      <section className="contact container">
        <div className="contact__intro">
          <Reveal>
            <span className="eyebrow">Contact · Concierge 24/7</span>
          </Reveal>
          <SplitLines as="h1" className="h-display contact__title" trigger="mount" delay={0.6} lines={['Let’s talk', <em key="r">roads.</em>]} />
          <Reveal delay={0.8}>
            <p className="lead">
              Planning a single airport transfer or a three-week grand tour? Our concierge replies within minutes, in Arabic, French or
              English.
            </p>
          </Reveal>
          <Reveal delay={0.9} className="contact__methods">
            <a href="tel:+212520000110" className="cmethod">
              <Phone />
              <span>
                <span className="mono dim">Call</span>
                <span className="cmethod__v">+212 5 20 00 01 10</span>
              </span>
              <ArrowUpRight className="cmethod__arrow" />
            </a>
            <a href="https://wa.me/212520000110" target="_blank" rel="noreferrer" className="cmethod">
              <Clock />
              <span>
                <span className="mono dim">WhatsApp · avg. reply 4 min</span>
                <span className="cmethod__v">Message the concierge</span>
              </span>
              <ArrowUpRight className="cmethod__arrow" />
            </a>
            <a href="mailto:concierge@safar-maroc.com" className="cmethod">
              <Mail />
              <span>
                <span className="mono dim">Email</span>
                <span className="cmethod__v">concierge@safar-maroc.com</span>
              </span>
              <ArrowUpRight className="cmethod__arrow" />
            </a>
          </Reveal>
        </div>

        <motion.div className="contact__panel" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.8, ease: EASE }}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="ok" className="contact__done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} role="status">
                <span className="contact__check">
                  <Check />
                </span>
                <p className="serif">Shukran, {form.name.split(' ')[0]}.</p>
                <p className="dim">
                  Your message is with our {CITIES.find((c) => c.id === form.city)?.name} team. Expect a reply at {form.email} within the hour.
                  (This is a demo — nothing was actually sent.)
                </p>
                <button className="link" onClick={() => { setSent(false); setForm({ ...form, message: '' }) }}>
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate className="contact__form" exit={{ opacity: 0, y: -20 }}>
                <p className="contact__form-title serif">Write to us</p>
                <div className="form-grid">
                  <div className="field">
                    <label className="field__label" htmlFor="c-name">Full name</label>
                    <input id="c-name" className="field__input" autoComplete="name" value={form.name} aria-invalid={!!errors.name} onChange={(e) => set({ name: e.target.value })} />
                    {errors.name && <span className="field__error">{errors.name}</span>}
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor="c-email">Email</label>
                    <input id="c-email" type="email" className="field__input" autoComplete="email" value={form.email} aria-invalid={!!errors.email} onChange={(e) => set({ email: e.target.value })} />
                    {errors.email && <span className="field__error">{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor="c-phone">Phone (optional)</label>
                    <input id="c-phone" type="tel" className="field__input" autoComplete="tel" value={form.phone} onChange={(e) => set({ phone: e.target.value })} />
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor="c-city">Nearest city</label>
                    <select id="c-city" className="field__input" value={form.city} onChange={(e) => set({ city: e.target.value })}>
                      {CITIES.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <fieldset className="field form-grid__full contact__subjects">
                    <legend className="field__label">I’d like to discuss</legend>
                    <div className="chips">
                      {SUBJECTS.map((s) => (
                        <button type="button" key={s} aria-pressed={form.subject === s} className={`chip${form.subject === s ? ' is-active' : ''}`} onClick={() => set({ subject: s })}>
                          {form.subject === s && <motion.span layoutId="subj" className="chip__bg" />}
                          <span className="chip__label">{s}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div className="field form-grid__full">
                    <label className="field__label" htmlFor="c-message">Message</label>
                    <textarea id="c-message" className="field__input" placeholder="Dates, cities, number of travellers, the car you dream of…" value={form.message} aria-invalid={!!errors.message} onChange={(e) => set({ message: e.target.value })} />
                    {errors.message && <span className="field__error">{errors.message}</span>}
                  </div>
                </div>
                <Button type="submit" variant="clay" arrow>
                  Send message
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="locations section">
        <div className="container">
          <div className="locations__head">
            <Reveal>
              <span className="eyebrow">Six cities · Six airports</span>
            </Reveal>
            <SplitLines as="h2" className="h1" lines={['Find us', <em key="a">across Morocco.</em>]} />
          </div>
          <ul className="locations__list">
            {CITIES.map((c, i) => (
              <Reveal as="li" key={c.id} delay={(i % 3) * 0.08} className="loc">
                <div id={c.id} className="loc__anchor" />
                <span className="loc__num mono">{pad2(i + 1)}</span>
                <span className="loc__city serif">{c.name}</span>
                <span className="loc__row">
                  <Pin /> {c.showroom}
                </span>
                <span className="loc__row">
                  <span className="loc__code mono">{c.airport.code}</span> {c.airport.name}
                </span>
                <span className="loc__row">
                  <Clock /> {c.hours}
                </span>
                <a className="loc__row loc__phone" href={`tel:${c.phone.replace(/\s/g, '')}`}>
                  <Phone /> {c.phone}
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="contact-strip">
        <Img id="photo-1762538190632-0a87a28e12c1" alt="Blue stairs in the medina of Chefchaouen" sizes="100vw" />
        <div className="contact-strip__shade" />
        <p className="serif contact-strip__q container">“Travel, and you will find a new road with every turn.” <span className="mono">— Moroccan proverb</span></p>
      </section>
    </>
  )
}
