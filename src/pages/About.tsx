import { Link } from 'wouter'
import { Avatar } from '../components/Avatar'
import { Stats } from '../components/Stats'
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, SKILLS } from '../content/profile'
import { usePageMeta } from '../usePageMeta'

export default function About() {
  usePageMeta('About', `About ${PROFILE.name}: full-stack developer, SaaS builder and AI trainer.`)
  return (
    <>
      <header className="page-header about-header">
        <div className="page-header-stars" aria-hidden />
        <div className="about-intro">
          <Avatar className="reveal" />
          <div>
            <p className="eyebrow reveal">About</p>
            <h1 className="reveal">Hi, I’m {PROFILE.name}</h1>
            <p className="page-header-lede reveal">{PROFILE.summary}</p>
            <div className="hero-actions header-actions reveal">
              <Link href="/contact" className="btn btn-primary">
                Work with me
              </Link>
              <a className="btn btn-ghost" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="section section-tight">
        <Stats />
      </section>

      <section className="section">
        <h2 className="reveal">Experience</h2>
        <ol className="timeline">
          {EXPERIENCE.map((r) => (
            <li key={`${r.title}-${r.period}`} className="timeline-item reveal">
              <p className="timeline-period">{r.period}</p>
              <h3>{r.title}</h3>
              <p className="timeline-org">
                {r.org}
                {r.place && ` · ${r.place}`}
              </p>
              <ul>
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 className="reveal">Skills</h2>
        <div className="cards cards-3">
          {SKILLS.map((g) => (
            <article key={g.group} className="card card-plain reveal">
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cards cards-2">
          <article className="card card-plain reveal">
            <h2 className="card-h2">Education</h2>
            {EDUCATION.map((e) => (
              <div key={e.degree}>
                <h3>{e.degree}</h3>
                <p>
                  {e.school} · {e.detail}
                </p>
              </div>
            ))}
          </article>
          <article className="card card-plain reveal">
            <h2 className="card-h2">Certifications</h2>
            <ul className="ticks">
              {CERTIFICATIONS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  )
}
