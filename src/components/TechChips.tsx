import type { CSSProperties } from 'react'
import { techIcon, techKind } from '../techIcons'

/** A tech's logo (a letter when there is no logo) and the brand color to paint it with. */
function techVisual(name: string, i: number) {
  const { path, color } = techIcon(name)
  const style = { '--brand': color ?? 'var(--ink)', '--i': i } as CSSProperties
  const logo = path ? (
    <svg viewBox="0 0 24 24" focusable="false">
      <path d={path} />
    </svg>
  ) : (
    <span className="tech-letter">{name[0]}</span>
  )
  return { style, logo }
}

/** Stack as tiles: logo in brand color, name and its role. Used on the project page. */
export function TechChips({ stack, className = '' }: { stack: string[]; className?: string }) {
  return (
    <ul className={`tech-grid ${className}`}>
      {stack.map((name, i) => {
        const { style, logo } = techVisual(name, i)
        return (
          <li key={name} className="card tech-tile" style={style}>
            <span className="tech-badge" aria-hidden>
              {logo}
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

/** Compact stack for project cards: small logo + name, the rest folded into "+N". */
export function TechPills({ stack, max = 4 }: { stack: string[]; max?: number }) {
  const shown = stack.slice(0, max)
  const rest = stack.length - shown.length
  return (
    <ul className="tech-pills" aria-label="Tech stack">
      {shown.map((name, i) => {
        const { style, logo } = techVisual(name, i)
        return (
          <li key={name} className="tech-pill" style={style}>
            <span className="tech-pill-logo" aria-hidden>
              {logo}
            </span>
            {name}
          </li>
        )
      })}
      {rest > 0 && (
        <li className="tech-pill tech-pill-more" aria-label={`and ${rest} more`}>
          +{rest}
        </li>
      )}
    </ul>
  )
}
