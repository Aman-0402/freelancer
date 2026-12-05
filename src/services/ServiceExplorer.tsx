import { type CSSProperties, type KeyboardEvent, useRef } from 'react'
import { Link } from 'wouter'
import { TechChips } from '../components/TechChips'
import { findProject } from '../content/projects'
import { type Service, SERVICES } from '../content/services'
import { posterOf } from '../workFilters'

type Id = Service['id']

function Showcase({ service }: { service: Service }) {
  const projects = service.projects.flatMap((slug) => {
    const p = findProject(slug)
    return p ? [p] : []
  })
  return (
    <div className="svx-shots">
      {projects.map((p, i) => {
        const poster = posterOf(p)
        const style = { '--a1': p.accent[0], '--a2': p.accent[1], '--n': i } as CSSProperties
        return (
          <Link key={p.slug} href={`/work/${p.slug}`} className="svx-shot" style={style}>
            <span className="svx-shot-frame">
              {poster ? <img src={poster} alt="" decoding="async" /> : <span className="svx-shot-mock">{p.title}</span>}
            </span>
            <span className="svx-shot-meta">
              <strong>{p.title}</strong>
              <span>{p.tag}</span>
            </span>
          </Link>
        )
      })}
    </div>
  )
}

/**
 * Tabs for the four services. The open one shows what it covers, the tools and real
 * projects that show the work. Each tab carries the service id, so /services#ai works.
 */
export function ServiceExplorer({ active, onSelect }: { active: Id; onSelect: (id: Id) => void }) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const index = SERVICES.findIndex((s) => s.id === active)
  const service = SERVICES[index]
  const style = { '--a1': service.accent[0], '--a2': service.accent[1] } as CSSProperties

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (index + step + SERVICES.length) % SERVICES.length
    onSelect(SERVICES[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <section className="section svx" id="explore" style={style}>
      <p className="eyebrow reveal">What I do</p>
      <h2 className="reveal">Pick what you need</h2>

      <div className="svx-tabs reveal" role="tablist" aria-label="Services" onKeyDown={onKey}>
        {SERVICES.map((s, i) => (
          <button
            key={s.id}
            id={s.id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            aria-selected={s.id === active}
            aria-controls="svx-panel"
            tabIndex={s.id === active ? 0 : -1}
            className="svx-tab"
            style={{ '--a1': s.accent[0], '--a2': s.accent[1] } as CSSProperties}
            onClick={() => onSelect(s.id)}
          >
            <span className="svx-tab-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="svx-tab-icon" aria-hidden>
              {s.icon}
            </span>
            {s.short}
          </button>
        ))}
      </div>

      <div key={service.id} id="svx-panel" role="tabpanel" aria-labelledby={service.id} className="card svx-panel">
        <div className="svx-glow" aria-hidden />
        <div className="svx-info">
          <span className="svx-big" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3>{service.title}</h3>
          <p className="svx-blurb">{service.blurb}</p>
          <ul className="svx-includes">
            {service.includes.map((x, i) => (
              <li key={x} style={{ '--n': i } as CSSProperties}>
                {x}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-primary">
            Talk about {service.short.toLowerCase()} →
          </Link>
        </div>
        <div className="svx-side">
          <p className="svx-label">Work that shows it</p>
          <Showcase service={service} />
          <p className="svx-label">Tools I use</p>
          <TechChips stack={service.stack} className="svx-tech" />
        </div>
      </div>
    </section>
  )
}
