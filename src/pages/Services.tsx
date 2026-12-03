import { Link } from 'wouter'
import { PageHeader } from '../components/PageHeader'
import { SERVICES } from '../content/services'
import { usePageMeta } from '../usePageMeta'

const PROCESS = [
  { title: 'Discover', text: 'We map your users, goals and constraints into a clear scope and timeline.' },
  { title: 'Design', text: 'Architecture, data model and UI flows agreed before any code is written.' },
  { title: 'Build', text: 'Weekly previews, tested code and no surprises on deadlines.' },
  { title: 'Launch & support', text: 'Deployment, handover docs and support while you grow.' },
]

export default function Services() {
  usePageMeta('Services', 'SaaS development, websites, AI integration and corporate training by Aman Raj.')
  return (
    <>
      <PageHeader eyebrow="Services" title="How I can help">
        <p>Build your product, level up your team, or both.</p>
      </PageHeader>
      <section className="section">
        <div className="cards cards-2">
          {SERVICES.map((s) => (
            <article key={s.title} className="card card-plain service-card reveal">
              <span className="service-icon" aria-hidden>
                {s.icon}
              </span>
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
              <ul className="ticks">
                {s.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <h2 className="reveal">How a project runs</h2>
        <ol className="process">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="card card-plain reveal">
              <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section section-narrow contact">
        <h2 className="reveal">Not sure what you need?</h2>
        <p className="reveal">Tell me about your idea and I’ll suggest the simplest way to build it.</p>
        <Link href="/contact" className="btn btn-primary reveal">
          Get in touch
        </Link>
      </section>
    </>
  )
}
