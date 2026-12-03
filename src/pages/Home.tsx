import { Link } from 'wouter'
import { ProjectCard } from '../components/ProjectCard'
import { PROJECTS } from '../content/projects'
import { SERVICES } from '../content/services'
import { Hero } from '../components/Hero'
import { usePageMeta } from '../usePageMeta'

export default function Home() {
  usePageMeta()
  return (
    <>
      <Hero />

      <section id="intro" className="section intro">
        <p className="eyebrow reveal">Freelance · Available for new projects</p>
        <h1 className="reveal">
          Your Name
          <span>Creative Developer</span>
        </h1>
        <p className="lede reveal">I build dreamy, interactive websites with React and three.js — sites people remember.</p>
        <div className="hero-actions reveal">
          <Link href="/work" className="btn btn-primary">
            See my work
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="reveal">Selected work</h2>
          <Link href="/work" className="text-link reveal">
            All projects →
          </Link>
        </div>
        <div className="cards">
          {PROJECTS.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="reveal">What I do</h2>
          <Link href="/services" className="text-link reveal">
            Services →
          </Link>
        </div>
        <div className="cards">
          {SERVICES.map((s) => (
            <article key={s.title} className="card card-plain reveal">
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-narrow contact">
        <h2 className="reveal">Let’s build something that blooms</h2>
        <p className="reveal">Have a project in mind? Tell me about it.</p>
        <Link href="/contact" className="btn btn-primary reveal">
          Start a project
        </Link>
      </section>
    </>
  )
}
