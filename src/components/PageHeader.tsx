import type { ReactNode } from 'react'

/** Light-weight header for inner pages: night-sky gradient with twinkling CSS stars, no WebGL. */
export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="page-header">
      <div className="page-header-stars" aria-hidden />
      <div className="page-header-inner">
        {eyebrow && <p className="eyebrow reveal">{eyebrow}</p>}
        <h1 className="reveal">{title}</h1>
        {children && <div className="page-header-lede reveal">{children}</div>}
      </div>
    </header>
  )
}
