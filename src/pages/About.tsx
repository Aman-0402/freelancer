import { type CSSProperties, lazy, Suspense, useMemo, useState } from 'react'
import { Link } from 'wouter'
import { Avatar } from '../components/Avatar'
import { CountUp } from '../components/CountUp'
import { CtaPanel } from '../components/CtaPanel'
import { Journey } from '../components/Journey'
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, SKILLS, STATS } from '../content/profile'
import type { GalaxyRing } from '../scene/SkillGalaxy'
import { techIcon } from '../techIcons'
import { usePageMeta } from '../usePageMeta'
import { use3D } from '../scene/use3D'

const SkillGalaxy = lazy(() => import('../scene/SkillGalaxy'))

const GROUP_COLORS = ['#ff8fb0', '#6d5dfc', '#22d3ee', '#a855f7', '#f59e0b', '#22c55e']
const GROUP_ICONS = ['◐', '⚙', '▤', '✦', '☁', '❖']

export default function About() {
  usePageMeta('About', `About ${PROFILE.name} (Aman-0402): full-stack developer, SaaS builder and AI trainer in Vadodara, India.`)
  const webgl = use3D()
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const rings = useMemo<GalaxyRing[]>(
    () =>
      SKILLS.map((g, i) => ({
        label: g.group,
        color: GROUP_COLORS[i % GROUP_COLORS.length],
        items: g.items.map((name) => ({ name, color: techIcon(name).color ?? GROUP_COLORS[i % GROUP_COLORS.length] })),
      })),
    [],
  )
  const [first, ...rest] = PROFILE.name.split(' ')

  return (
    <div className="work-page about-page">
      <header className="work-hero about-hero">
        <div className="page-header-stars" aria-hidden />
        <div className="work-hero-aurora" aria-hidden />
        {webgl && (
          <Suspense fallback={null}>
            <SkillGalaxy rings={rings} reducedMotion={reducedMotion} />
          </Suspense>
        )}
        <div className="about-hero-inner">
          <div className="about-avatar-ring reveal">
            <Avatar />
          </div>
          <p className="eyebrow reveal">About · {PROFILE.location}</p>
          <h1 className="about-title reveal">
            Hi, I’m {first} <span className="work-title-accent">{rest.join(' ')}</span>
          </h1>
          <p className="about-role reveal">{PROFILE.title}</p>
          <p className="about-lede reveal">{PROFILE.summary}</p>
          <div className="hero-actions reveal">
            <Link href="/contact" className="btn btn-primary btn-lg">
              Work with me
            </Link>
            <a className="btn btn-ghost btn-lg" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
          {webgl && <p className="about-hint reveal">Every dot orbiting here is a skill. Hover one.</p>}
        </div>
      </header>

      <section className="section">
        <ul className="trn-stats about-stats">
          {STATS.map((s, i) => (
            <li key={s.label} className="card trn-stat tilt reveal" style={{ '--n': i } as CSSProperties}>
              <strong>
                <CountUp value={s.value} delay={i * 120} />
              </strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <Journey roles={EXPERIENCE} />

      <section className="section">
        <p className="eyebrow reveal">Skills</p>
        <h2 className="reveal">What I work with</h2>
        <div className="skill-grid">
          {SKILLS.map((g, i) => (
            <article
              key={g.group}
              className="card skill-card tilt reveal"
              style={{ '--a1': GROUP_COLORS[i % GROUP_COLORS.length], '--n': i } as CSSProperties}
            >
              <span className="skill-orb" aria-hidden>
                {GROUP_ICONS[i % GROUP_ICONS.length]}
              </span>
              <h3>{g.group}</h3>
              <ul className="skill-pills">
                {g.items.map((s) => {
                  const icon = techIcon(s)
                  return (
                    <li key={s}>
                      {icon.path && (
                        <svg viewBox="0 0 24 24" aria-hidden style={icon.color ? { fill: icon.color } : undefined}>
                          <path d={icon.path} />
                        </svg>
                      )}
                      {s}
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cards cards-2 about-creds">
          <article className="card tilt reveal">
            <p className="eyebrow">Education</p>
            {EDUCATION.map((e) => (
              <div key={e.degree} className="about-edu">
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
                <span className="about-badge">{e.detail}</span>
              </div>
            ))}
          </article>
          <article className="card tilt reveal">
            <p className="eyebrow">Certifications</p>
            <ul className="cert-list">
              {CERTIFICATIONS.map((c, i) => {
                const [name, by] = c.split(' — ')
                return (
                  <li key={c} style={{ '--n': i } as CSSProperties}>
                    <span className="cert-seal" aria-hidden>
                      ✓
                    </span>
                    <span>
                      <strong>{name}</strong>
                      {by && <em>{by}</em>}
                    </span>
                  </li>
                )
              })}
            </ul>
          </article>
        </div>
      </section>

      <CtaPanel
        title={
          <>
            Let’s build <span className="cta-shine">something</span>
            <br />
            people <span className="cta-shine">actually use</span>
          </>
        }
        text="Product, team training or both. I reply within a day."
      />
    </div>
  )
}
