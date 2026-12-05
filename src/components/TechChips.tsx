import type { CSSProperties } from 'react'
import { techIcon } from '../techIcons'

/** Stack as chips, each with its logo in brand color (a letter badge when there is no logo). */
export function TechChips({ stack, className = '' }: { stack: string[]; className?: string }) {
  return (
    <ul className={`tech-chips ${className}`}>
      {stack.map((name, i) => {
        const { path, color } = techIcon(name)
        const style = { '--brand': color ?? 'var(--ink)', '--i': i } as CSSProperties
        return (
          <li key={name} className="tech-chip" style={style}>
            {path ? (
              <svg viewBox="0 0 24 24" aria-hidden focusable="false">
                <path d={path} />
              </svg>
            ) : (
              <span className="tech-chip-letter" aria-hidden>
                {name[0]}
              </span>
            )}
            {name}
          </li>
        )
      })}
    </ul>
  )
}
