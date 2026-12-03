import { Link } from 'wouter'
import { PageHeader } from '../components/PageHeader'
import { SERVICES } from '../content/services'
import { usePageMeta } from '../usePageMeta'

export default function Services() {
  usePageMeta('Services', 'Interactive 3D websites, React web apps, and design-to-code builds.')
  return (
    <>
      <PageHeader eyebrow="Services" title="What I do">
        <p>From a single striking landing page to a full web app — here’s how I can help.</p>
      </PageHeader>
      <section className="section">
        <div className="cards">
          {SERVICES.map((s) => (
            <article key={s.title} className="card card-plain reveal">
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
