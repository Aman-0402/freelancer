import { type CSSProperties, type FormEvent, lazy, Suspense, useEffect, useState } from 'react'
import { CopyEmail } from '../components/CopyEmail'
import { SplitTitle } from '../components/SplitTitle'
import { PROFILE } from '../content/profile'
import { localTime } from '../localTime'
import { buildMailto } from '../mailto'
import { usePageMeta } from '../usePageMeta'
import { use3D } from '../scene/use3D'

const PlaneScene = lazy(() => import('../scene/PlaneScene'))

const REASONS = [
  { title: 'Build a product', text: 'SaaS, marketplace, web app or website — tell me the idea and the timeline.', icon: '◆', accent: ['#6d5dfc', '#22d3ee'] },
  { title: 'Train a team', text: 'Workshops or full programs in full stack, Generative AI, ML or cloud.', icon: '❖', accent: ['#f59e0b', '#ef4444'] },
  { title: 'Add AI to your product', text: 'LLM features, automations and assistants that fit your stack.', icon: '✦', accent: ['#a855f7', '#22c55e'] },
]

/** "It's 4:02 PM here", ticking every half minute. */
function useLocalTime() {
  const [now, setNow] = useState(() => localTime(new Date(), 'Asia/Kolkata'))
  useEffect(() => {
    const id = window.setInterval(() => setNow(localTime(new Date(), 'Asia/Kolkata')), 30_000)
    return () => clearInterval(id)
  }, [])
  return now
}

const TIMELINES = ['As soon as possible', 'Within a month', '1–3 months', 'Just exploring']

export default function Contact() {
  usePageMeta('Contact', `Contact ${PROFILE.name} about a project or a training program.`)
  const links = [
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'LeetCode', href: PROFILE.links.leetcode },
  ].filter((l) => l.href)
  const [topic, setTopic] = useState(REASONS[0].title)
  const webgl = use3D()
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const clock = useLocalTime()

  const choose = (title: string) => {
    setTopic(title)
    const smooth = !reducedMotion
    document.getElementById('brief')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    window.setTimeout(() => document.querySelector<HTMLTextAreaElement>('#brief textarea')?.focus({ preventScroll: true }), smooth ? 700 : 0)
  }

  // No backend: the brief opens in the visitor's own mail app, ready to send.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (k: string) => String(data.get(k) ?? '')
    window.location.href = buildMailto(PROFILE.email, { name: field('name'), topic, timeline: field('timeline'), message: field('message') })
  }

  return (
    <div className="work-page">
      <header className="work-hero contact-hero">
        <div className="page-header-stars" aria-hidden />
        <div className="work-hero-aurora" aria-hidden />
        {webgl && (
          <Suspense fallback={null}>
            <PlaneScene reducedMotion={reducedMotion} />
          </Suspense>
        )}
        <div className="work-hero-veil" aria-hidden />
        <div className="work-hero-inner">
          <p className={`contact-status reveal${clock.awake ? ' is-awake' : ''}`}>
            <span className="contact-dot" aria-hidden />
            {clock.awake ? 'Available now' : 'Off for the night'} · {clock.text} in Vadodara
          </p>
          <SplitTitle
            title="Let’s build"
            className="work-title"
            sheen={false}
            label="Let’s build something"
            after={
              <>
                {' '}
                <span className="work-title-accent" aria-hidden>
                  something
                </span>
              </>
            }
          />
          <p className="svc-hero-sub reveal">Send a brief, call, or WhatsApp. I reply within a day.</p>
          <div className="contact-quick reveal">
            <a href={`tel:${PROFILE.phone.tel}`} className="cta-chip">
              <span aria-hidden>☎</span> {PROFILE.phone.display}
            </a>
            <a href={PROFILE.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="cta-chip cta-chip-wa">
              <span aria-hidden>●</span> WhatsApp
            </a>
            <a href={`mailto:${PROFILE.email}`} className="cta-chip">
              <span aria-hidden>✉</span> Email
            </a>
          </div>
        </div>
      </header>

      <section className="section">
        <p className="eyebrow reveal">Start here</p>
        <h2 className="reveal">What can I help with?</h2>
        <div className="reason-grid">
          {REASONS.map((r, i) => (
            <button
              key={r.title}
              type="button"
              className={`card reason-card tilt reveal${topic === r.title ? ' is-on' : ''}`}
              style={{ '--a1': r.accent[0], '--a2': r.accent[1], '--n': i } as CSSProperties}
              onClick={() => choose(r.title)}
            >
              <span className="reason-icon" aria-hidden>
                {r.icon}
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <span className="reason-go">Write the brief →</span>
            </button>
          ))}
        </div>
      </section>
      <section className="section contact-grid">
        <form id="brief" className="card brief reveal" onSubmit={onSubmit}>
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
    </div>
  )
}
