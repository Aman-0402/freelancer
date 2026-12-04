import { useRef, useState } from 'react'
import { Link } from 'wouter'
import { Hero } from '../components/Hero'
import { NEED_WORDS, NeedStatement } from '../components/NeedStatement'
import { ProjectCard } from '../components/ProjectCard'
import { Stats } from '../components/Stats'
import { PROFILE, TRAINED_AT } from '../content/profile'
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

      <section id="intro" className="section intro">
        <p className="eyebrow reveal">{PROFILE.title} · Available for projects & training</p>
        <h1 className="reveal">{PROFILE.name}</h1>
        <p className="intro-headline reveal">{PROFILE.headline}</p>
        <p className="lede reveal">{PROFILE.summary}</p>
        <div className="hero-actions reveal">
          <Link href="/contact" className="btn btn-primary">
            Start a project
          </Link>
          <Link href="/training" className="btn btn-ghost">
            Book a training
          </Link>
        </div>
      </section>

      <section className="section section-tight">
        <Stats />
        <p className="trained-at reveal">
          <span>Trained & built at</span>
          {TRAINED_AT.join('  ·  ')}
        </p>
      </section>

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

      <section className="section section-narrow contact">
        <h2 className="reveal">Have a product idea or a team to train?</h2>
        <p className="reveal">Tell me what you’re building. I’ll reply within a day with next steps.</p>
        <div className="hero-actions reveal">
          <Link href="/contact" className="btn btn-primary">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  )
}
