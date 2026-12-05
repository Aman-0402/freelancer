import type { CSSProperties } from 'react'
import { Link } from 'wouter'
import { SERVICES } from '../content/services'
import { techIcon } from '../techIcons'

/** Home "What I do": one card per service, in its own colours, with its tech logos. */
export function HomeServices() {
  return (
    <div className="svc-grid">
      {SERVICES.map((s, i) => (
        <Link
          key={s.id}
          href={`/services#${s.id}`}
          className="card svc-card tilt reveal"
          style={{ '--a1': s.accent[0], '--a2': s.accent[1], '--n': i } as CSSProperties}
        >
          <span className="svc-num" aria-hidden>
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="svc-orb" aria-hidden>
            {s.icon}
          </span>
          <h3>{s.title}</h3>
          <p>{s.blurb}</p>
          <ul className="svc-includes">
            {s.includes.slice(0, 3).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <span className="svc-logos" aria-label={`Tech: ${s.stack.slice(0, 5).join(', ')}`}>
            {s.stack.slice(0, 5).map((t) => {
              const { path, color } = techIcon(t)
              return (
                <span key={t} className="svc-logo" title={t} style={{ '--brand': color ?? 'var(--ink)' } as CSSProperties}>
                  {path ? (
                    <svg viewBox="0 0 24 24" aria-hidden>
                      <path d={path} />
                    </svg>
                  ) : (
                    <span aria-hidden>{t[0]}</span>
                  )}
                </span>
              )
            })}
          </span>
          <span className="svc-more" aria-hidden>
            Explore →
          </span>
        </Link>
      ))}
    </div>
  )
}
