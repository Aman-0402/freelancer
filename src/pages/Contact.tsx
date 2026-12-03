import { PageHeader } from '../components/PageHeader'
import { PROFILE } from '../content/profile'
import { usePageMeta } from '../usePageMeta'

const REASONS = [
  { title: 'Build a product', text: 'SaaS, marketplace, web app or website — tell me the idea and the timeline.' },
  { title: 'Train a team', text: 'Workshops or full programs in full stack, Generative AI, ML or cloud.' },
  { title: 'Add AI to your product', text: 'LLM features, automations and assistants that fit your stack.' },
]

export default function Contact() {
  usePageMeta('Contact', `Contact ${PROFILE.name} about a project or a training program.`)
  const links = [
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'LeetCode', href: PROFILE.links.leetcode },
  ].filter((l) => l.href)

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
      <section className="section section-narrow contact">
        <h2 className="reveal">Email me</h2>
        <p className="reveal">I usually reply within a day.</p>
        <a className="btn btn-primary btn-lg reveal" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email}
        </a>
        {links.length > 0 && (
          <ul className="social reveal">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
