import { Link } from 'wouter'
import { PageHeader } from '../components/PageHeader'
import { TRAINED_AT } from '../content/profile'
import { PROGRAMS, TRAINING_APPROACH } from '../content/training'
import { usePageMeta } from '../usePageMeta'

export default function Training() {
  usePageMeta('Training', 'Hands-on training in full stack, Generative AI, data science and cloud for universities and teams.')
  return (
    <>
      <PageHeader eyebrow="Training & L&D" title="Training that builds real skills">
        <p>2500+ students trained across leading universities, rated 4.8/5 overall — full stack, AI/ML and cloud, taught hands-on by a working developer.</p>
      </PageHeader>

      <section className="section">
        <h2 className="reveal">Programs</h2>
        <div className="cards cards-2">
          {PROGRAMS.map((p) => (
            <article key={p.title} className="card card-plain reveal">
              <p className="card-tag">{p.audience}</p>
              <h3>{p.title}</h3>
              <ul className="ticks">
                {p.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="reveal">My approach</h2>
        <ol className="process">
          {TRAINING_APPROACH.map((a, i) => (
            <li key={a.title} className="card card-plain reveal">
              <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ol>
        <p className="trained-at reveal">
          <span>Trained at</span>
          {TRAINED_AT.join('  ·  ')}
        </p>
      </section>

      <section className="section section-narrow contact">
        <h2 className="reveal">Bring a program to your campus or team</h2>
        <p className="reveal">Workshops, semester programs or corporate bootcamps — tailored to your learners.</p>
        <Link href="/contact" className="btn btn-primary reveal">
          Discuss a training
        </Link>
      </section>
    </>
  )
}
