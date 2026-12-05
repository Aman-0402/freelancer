import { useRef, useState } from 'react'
import { Link } from 'wouter'
import { CopyEmail } from '../components/CopyEmail'
import { Hero } from '../components/Hero'
import { HomeServices } from '../components/HomeServices'
import { Intro } from '../components/Intro'
import { NEED_WORDS, NeedStatement } from '../components/NeedStatement'
import { ProjectCard } from '../components/ProjectCard'
import { PROJECTS } from '../content/projects'
import { PROFILE } from '../content/profile'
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
        <HomeServices />
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="reveal">Products I’ve shipped</h2>
          <Link href="/work" className="text-link reveal">
            All {PROJECTS.length} projects →
          </Link>
        </div>
        <div className="cards">
          {PROJECTS.filter((p) => p.live)
            .slice(0, 6)
            .map((p) => (
              <ProjectCard key={p.slug} project={p} tilt />
            ))}
        </div>
      </section>

      <section className="section">
        <div className="cta reveal">
          <p className="cta-eyebrow">Let’s talk</p>
          <h2>
            Have a <span className="cta-shine">product idea</span>
            <br />
            or a <span className="cta-shine">team to train?</span>
          </h2>
          <p>Tell me what you’re building. I reply within a day.</p>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start a project
            </Link>
            <CopyEmail className="btn btn-ghost btn-lg" />
          </div>
          <div className="cta-direct">
            <a href={`tel:${PROFILE.phone.tel}`} className="cta-chip">
              <span aria-hidden>☎</span> {PROFILE.phone.display}
            </a>
            <a href={PROFILE.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="cta-chip cta-chip-wa">
              <span aria-hidden>●</span> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
