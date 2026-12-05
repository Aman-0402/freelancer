import { type CSSProperties, Fragment, type ReactNode } from 'react'

/**
 * A big title split into letters (each colored along the gradient, bouncing on hover). Words stay whole so lines break
 * between them. `after` is put at the end of the title (e.g. a cycling word);
 * `label` is what screen readers hear, defaulting to the title.
 */
export function SplitTitle({
  title,
  className = '',
  after,
  label,
  sheen = true,
}: {
  title: string
  className?: string
  after?: ReactNode
  label?: string
  sheen?: boolean
}) {
  const last = Math.max(1, [...title].length - 1)
  // Index of each word's first letter in the whole title (the space counts as one).
  let start = 0
  const words = title.split(' ').map((word) => {
    const w = { word, start }
    start += [...word].length + 1
    return w
  })
  return (
    <h1 className={`case-title ${className}`} aria-label={label ?? title} data-text={sheen ? title : undefined}>
      {words.map(({ word, start }, w) => (
        <Fragment key={w}>
          {w > 0 && ' '}
          <span className="case-word" aria-hidden>
            {[...word].map((ch, k) => (
              <span key={k} className="case-ch" style={{ '--i': start + k, '--t': (start + k) / last } as CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
      {after}
    </h1>
  )
}
