import { useRef, useState } from 'react'
import { Link } from 'wouter'
import { CtaPanel } from '../components/CtaPanel'
import { Hero } from '../components/Hero'
import { HomeServices } from '../components/HomeServices'
import { Intro } from '../components/Intro'
import { NEED_WORDS, NeedStatement } from '../components/NeedStatement'
import { ProjectCard } from '../components/ProjectCard'
import { STARTING_PRICE } from '../content/packages'
import { PROJECTS } from '../content/projects'
import { useSlideSnap } from '../slideSnap'
import { useDeck } from '../useDeck'
import { usePageMeta } from '../usePageMeta'

export default function Home() {
  usePageMeta()
  // Garden → block letters move like slides.
  const slide2 = useRef<HTMLElement>(null)
  const [word, setWord] = useState(0)
  useSlideSnap(slide2, {
    count: NEED_WORDS.length,
    index: word,
    setIndex: setWord,
  })
  // The rest of the page moves like a deck of slides stacking over each other.
  const deck = useRef<HTMLDivElement>(null)
  useDeck(deck)
  return (
    <>
      <Hero />
      <NeedStatement ref={slide2} index={word} onPick={setWord} />

      <div ref={deck} className="deck">
        <div className="deck-slide">
          <Intro />
        </div>

        <section className="section deck-slide">
          <div className="section-head">
            <h2 className="reveal">What I do</h2>
            <div className="section-links">
              <Link href="/services#packages" className="text-link reveal">
                Websites from {STARTING_PRICE} →
              </Link>
              <Link href="/services" className="text-link reveal">
                All services →
              </Link>
            </div>
          </div>
          <HomeServices />
        </section>

        <section className="section deck-slide">
          <div className="section-head">
            <h2 className="reveal">Products I’ve shipped</h2>
            <Link href="/work" className="text-link reveal">
              All {PROJECTS.filter((p) => p.live).length} projects →
            </Link>
          </div>
          <div className="cards home-products">
            {PROJECTS.filter((p) => p.live)
              .slice(0, 4)
              .map((p) => (
                <ProjectCard key={p.slug} project={p} tilt />
              ))}
          </div>
        </section>

        <div className="deck-slide deck-cta">
          <CtaPanel
            title={
              <>
                Have a <span className="cta-shine">product idea</span>
                <br />
                or a <span className="cta-shine">team to train?</span>
              </>
            }
            text="Tell me what you’re building. I reply within a day."
          />
        </div>
      </div>
    </>
  )
}
