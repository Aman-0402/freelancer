import type { CSSProperties } from 'react'
import { techIcon, techKind } from '../techIcons'

/** Stack as tiles: logo in brand color (a letter badge when there is no logo), name and its role. */
export function TechChips({ stack, className = '' }: { stack: string[]; className?: string }) {
  return (
    <ul className={`tech-grid ${className}`}>
      {stack.map((name, i) => {
        const { path, color } = techIcon(name)
        const style = { '--brand': color ?? 'var(--ink)', '--i': i } as CSSProperties
        return (
          <li key={name} className="card tech-tile" style={style}>
            <span className="tech-badge" aria-hidden>
              {path ? (
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d={path} />
                </svg>
              ) : (
                <span className="tech-letter">{name[0]}</span>
              )}
            </span>
            <span className="tech-text">
              <span className="tech-name">{name}</span>
              <span className="tech-kind">{techKind(name)}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
