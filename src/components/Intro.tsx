import type { CSSProperties } from 'react'
import { Link } from 'wouter'
import { PROFILE, STATS, TRAINED_AT } from '../content/profile'
import { CountUp } from './CountUp'
import { HoloCard } from './HoloCard'

/** Home section 3: who I am, in a few words, beside a holographic ID card. */
export function Intro() {
  return (
    <section id="intro" className="intro">
      <div className="intro-grid">
        <div className="intro-copy">
          <p className="intro-status reveal">
            <span className="intro-pulse" aria-hidden />
            Available for projects & training
          </p>
          <h1 className="intro-name reveal" aria-label={PROFILE.name} data-text={PROFILE.name}>
            {[...PROFILE.name].map((ch, i) => (
              <span key={i} className="intro-ch" style={{ '--i': i } as CSSProperties} aria-hidden>
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </h1>
          <p className="intro-headline reveal">{PROFILE.headline}</p>
          <div className="intro-actions reveal">
            <Link href="/contact" className="btn btn-primary">
              Start a project
            </Link>
            <Link href="/training" className="btn btn-ghost">
              Book a training
            </Link>
          </div>
          <dl className="intro-stats reveal">
            {STATS.slice(0, 3).map((s, i) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  <CountUp value={s.value} delay={i * 150} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <HoloCard />
      </div>

      <div className="intro-marquee">
        <span className="intro-marquee-label">Trained & built at</span>
        <p className="sr-only">{TRAINED_AT.join(', ')}</p>
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...TRAINED_AT, ...TRAINED_AT].map((name, i) => (
              <span key={i}>
                {name}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
