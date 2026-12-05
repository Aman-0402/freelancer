import type { CSSProperties } from 'react'
import { CountUp } from '../components/CountUp'
import { CtaPanel } from '../components/CtaPanel'
import { TRAINED_AT } from '../content/profile'
import { PROGRAMS, TRAINING_APPROACH, TRAINING_STATS } from '../content/training'
import { FloatHero } from '../scene/FloatHero'
import type { ModelKey } from '../scene/models'
import { ProcessTimeline } from '../scene/ProcessTimeline'
import { type TabItem, TabExplorer } from '../scene/TabExplorer'
import { useHashTab } from '../scene/useHashTab'
import { usePageMeta } from '../usePageMeta'

const MODEL: Record<string, ModelKey> = { fullstack: 'code', genai: 'network', data: 'chart', cloud: 'cloud' }
const IDS = PROGRAMS.map((p) => p.id)
const HERO = PROGRAMS.map((p) => ({ id: p.id, short: p.short, accent: p.accent, model: MODEL[p.id] }))
const TABS: TabItem[] = PROGRAMS.map((p) => ({ ...p, meta: `For ${p.audience.toLowerCase()}`, includes: p.topics }))

export default function Training() {
  usePageMeta('Training', 'Hands-on training in full stack, Generative AI, data science and cloud for universities and teams.')
  const { active, select, pick } = useHashTab(IDS)

  return (
    <div className="work-page">
      <FloatHero
        title="Training that"
        accent="sticks"
        sub="Full stack, AI/ML and cloud, taught hands-on by a working developer."
        items={HERO}
        onPick={pick}
      />

      <section className="section">
        <ul className="trn-stats">
          {TRAINING_STATS.map((s, i) => (
            <li key={s.label} className="card trn-stat reveal" style={{ '--n': i } as CSSProperties}>
              <strong>
                <CountUp value={s.value} delay={i * 120} />
              </strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <div className="trn-marquee reveal">
          <span className="intro-marquee-label">Trained at</span>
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

      <TabExplorer
        items={TABS}
        active={active}
        onSelect={select}
        labels={{
          eyebrow: 'Programs',
          heading: 'Choose a track',
          itemPrefix: 'Module',
          projects: 'Course material I built',
          tools: 'What learners use',
          cta: (p) => `Bring ${p.short.toLowerCase()} to your team →`,
        }}
      />
      <ProcessTimeline steps={TRAINING_APPROACH} eyebrow="My approach" heading="How a program runs" />
      <CtaPanel
        eyebrow="Campus or company"
        title={
          <>
            Bring a <span className="cta-shine">program</span>
            <br />
            to your <span className="cta-shine">learners</span>
          </>
        }
        text="Workshops, semester programs or corporate bootcamps, tailored to your learners."
      />
    </div>
  )
}
