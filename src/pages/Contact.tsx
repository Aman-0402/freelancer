import { type FormEvent, useState } from 'react'
import { CopyEmail } from '../components/CopyEmail'
import { PageHeader } from '../components/PageHeader'
import { buildMailto } from '../mailto'
import { PROFILE } from '../content/profile'
import { usePageMeta } from '../usePageMeta'

const REASONS = [
  { title: 'Build a product', text: 'SaaS, marketplace, web app or website — tell me the idea and the timeline.' },
  { title: 'Train a team', text: 'Workshops or full programs in full stack, Generative AI, ML or cloud.' },
  { title: 'Add AI to your product', text: 'LLM features, automations and assistants that fit your stack.' },
]

const TIMELINES = ['As soon as possible', 'Within a month', '1–3 months', 'Just exploring']

export default function Contact() {
  usePageMeta('Contact', `Contact ${PROFILE.name} about a project or a training program.`)
  const links = [
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'LeetCode', href: PROFILE.links.leetcode },
  ].filter((l) => l.href)
  const [topic, setTopic] = useState(REASONS[0].title)

  // No backend: the brief opens in the visitor's own mail app, ready to send.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (k: string) => String(data.get(k) ?? '')
    window.location.href = buildMailto(PROFILE.email, { name: field('name'), topic, timeline: field('timeline'), message: field('message') })
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s work together">
        <p>Based in {PROFILE.location} · working with clients and institutions everywhere.</p>
      </PageHeader>
      <section className="section">
        <div className="cards cards-3">
          {REASONS.map((r) => (
            <article key={r.title} className="card card-plain reveal">
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section contact-grid">
        <form className="card brief reveal" onSubmit={onSubmit}>
          <h2>Send a quick brief</h2>
          <fieldset className="brief-topics">
            <legend>I want to</legend>
            {REASONS.map((r) => (
              <label key={r.title} className={topic === r.title ? 'is-on' : undefined}>
                <input type="radio" name="topic" value={r.title} checked={topic === r.title} onChange={() => setTopic(r.title)} />
                {r.title}
              </label>
            ))}
          </fieldset>
          <div className="brief-row">
            <label>
              Your name
              <input name="name" autoComplete="name" placeholder="Riya Sharma" />
            </label>
            <label>
              Timeline
              <select name="timeline" defaultValue={TIMELINES[1]}>
                {TIMELINES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            What are you building?
            <textarea name="message" rows={5} required placeholder="A few lines about the product, the team or the idea." />
          </label>
          <button type="submit" className="btn btn-primary btn-lg">
            Open in my email app →
          </button>
          <p className="brief-note">Opens your mail app with this filled in. Nothing is stored on this site.</p>
        </form>

        <aside className="contact-side reveal">
          <p className="cta-eyebrow">Or write directly</p>
          <a className="footer-mail contact-mail" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <p>I usually reply within a day.</p>
          <CopyEmail />
          <p className="cta-eyebrow contact-call">Or call / WhatsApp</p>
          <a className="footer-mail contact-mail" href={`tel:${PROFILE.phone.tel}`}>
            {PROFILE.phone.display}
          </a>
          <a className="btn btn-ghost contact-wa" href={PROFILE.phone.whatsapp} target="_blank" rel="noopener noreferrer">
            Message on WhatsApp ↗
          </a>
          {links.length > 0 && (
            <ul className="social">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </section>
    </>
  )
}
