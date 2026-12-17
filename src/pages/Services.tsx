import { CtaPanel } from '../components/CtaPanel'
import { Extras } from '../components/Extras'
import { Packages } from '../components/Packages'
import { STARTING_PRICE } from '../content/packages'
import { WhyWebsite } from '../components/WhyWebsite'
import { SERVICES } from '../content/services'
import { FloatHero } from '../scene/FloatHero'
import type { ModelKey } from '../scene/models'
import { ProcessTimeline } from '../scene/ProcessTimeline'
import { type TabItem, TabExplorer } from '../scene/TabExplorer'
import { useHashTab } from '../scene/useHashTab'
import { usePageMeta } from '../usePageMeta'

const MODEL: Record<string, ModelKey> = { saas: 'servers', web: 'browser', ai: 'network', training: 'book' }
const IDS = SERVICES.map((s) => s.id)
const HERO = SERVICES.map((s) => ({ id: s.id, short: s.short, accent: s.accent, model: MODEL[s.id] }))
const TABS: TabItem[] = SERVICES

const STEPS = [
  { title: 'Discover', text: 'We map your users, goals and constraints into a clear scope and timeline.', icon: '◎' },
  { title: 'Design', text: 'Architecture, data model and UI flows agreed before any code is written.', icon: '✎' },
  { title: 'Build', text: 'Weekly previews, tested code and no surprises on deadlines.', icon: '⚙' },
  { title: 'Launch & support', text: 'Deployment, handover docs and support while you grow.', icon: '➚' },
]

export default function Services() {
  usePageMeta('Services', `Websites from ${STARTING_PRICE}, WhatsApp automation, digital marketing, SaaS and training by Aman Raj.`)
  const { active, select, pick } = useHashTab(IDS)

  return (
    <div className="work-page">
      <FloatHero
        title="How I can"
        accent="help"
        sub={`Business websites from ${STARTING_PRICE}, SaaS products and training.`}
        items={HERO}
        onPick={pick}
      />
      <WhyWebsite />
      <Packages />
      <Extras />
      <TabExplorer
        items={TABS}
        active={active}
        onSelect={select}
        labels={{
          eyebrow: 'What I do',
          heading: 'Pick what you need',
          projects: 'Work that shows it',
          tools: 'Tools I use',
          cta: (s) => `Talk about ${s.short.toLowerCase()} →`,
        }}
      />
      <ProcessTimeline steps={STEPS} />
      <CtaPanel
        eyebrow="Not sure yet?"
        title={
          <>
            Tell me the <span className="cta-shine">idea</span>,
            <br />
            I’ll suggest the <span className="cta-shine">simplest build</span>
          </>
        }
        text="A short call is enough to scope it. I reply within a day."
      />
    </div>
  )
}
