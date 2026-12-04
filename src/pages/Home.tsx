import { useRef, useState } from 'react'
import { Link } from 'wouter'
import { CopyEmail } from '../components/CopyEmail'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { NEED_WORDS, NeedStatement } from '../components/NeedStatement'
import { ProjectCard } from '../components/ProjectCard'
import { PROJECTS } from '../content/projects'
import { SERVICES } from '../content/services'
import { useSlideSnap } from '../slideSnap'
import { usePageMeta } from '../usePageMeta'

export default function Home() {
  usePageMeta()
  // Garden → block letters move like slides.
  const slide2 = useRef<HTMLElement>(null)
  const [word, setWord] = useState(0)
  useSlideSnap(slide2, { count: NEED_WORDS.length, index: word, setIndex: setWord })
  return (
    <>
      <Hero />
      <NeedStatement ref={slide2} index={word} />

      <Intro />

      <section className="section">
        <div className="section-head">
          <h2 className="reveal">What I do</h2>
          <Link href="/services" className="text-link reveal">
            All services →
          </Link>
        </div>
        <div className="cards cards-4">
          {SERVICES.map((s) => (
            <article key={s.title} className="card card-plain service-card reveal">
              <span className="service-icon" aria-hidden>
                {s.icon}
              </span>
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="reveal">Products I’ve shipped</h2>
          <Link href="/work" className="text-link reveal">
            All work →
          </Link>
        </div>
        <div className="cards">
          {PROJECTS.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cta reveal">
          <p className="cta-eyebrow">Let’s talk</p>
          <h2>
            Have a product idea
            <br />
            or a team to train?
          </h2>
          <p>Tell me what you’re building. I reply within a day.</p>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start a project
            </Link>
            <CopyEmail className="btn btn-ghost btn-lg" />
          </div>
        </div>
      </section>
    </>
  )
}
