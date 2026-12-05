import { useCallback, useEffect, useState } from 'react'
import { CtaPanel } from '../components/CtaPanel'
import { type Service, SERVICES } from '../content/services'
import { ProcessTimeline } from '../services/ProcessTimeline'
import { ServiceExplorer } from '../services/ServiceExplorer'
import { ServicesHero } from '../services/ServicesHero'
import { serviceFromHash } from '../services/timeline'
import { usePageMeta } from '../usePageMeta'

type Id = Service['id']
const IDS = SERVICES.map((s) => s.id)

function scrollToExplorer() {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('explore')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
}

export default function Services() {
  usePageMeta('Services', 'SaaS development, websites, AI integration and corporate training by Aman Raj.')
  const [active, setActive] = useState<Id>(() => serviceFromHash(window.location.hash, IDS) ?? 'saas')

  // Links like /services#ai open that service and scroll to it.
  useEffect(() => {
    const fromHash = () => {
      const id = serviceFromHash(window.location.hash, IDS)
      if (!id) return
      setActive(id)
      requestAnimationFrame(scrollToExplorer)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const select = useCallback((id: Id) => {
    setActive(id)
    history.replaceState(null, '', `#${id}`)
  }, [])

  const pick = useCallback(
    (id: Id) => {
      select(id)
      scrollToExplorer()
    },
    [select],
  )

  return (
    <div className="work-page">
      <ServicesHero onPick={pick} />
      <ServiceExplorer active={active} onSelect={select} />
      <ProcessTimeline />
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
