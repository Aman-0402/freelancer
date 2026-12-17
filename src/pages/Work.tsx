import { type CSSProperties, useEffect, useState } from 'react'
import { WorkCard } from '../components/WorkCard'
import { WorkHero } from '../components/WorkHero'
import { PROJECTS } from '../content/projects'
import { usePageMeta } from '../usePageMeta'
import { filterProjects, showcase, WORK_FILTERS } from '../workFilters'

const LISTED = showcase(PROJECTS)
/** Cards shown before "Show more", and added by each press. */
const PAGE = 6

export default function Work() {
  usePageMeta('Work', 'SaaS platforms, marketplaces, client websites and course portals built by Aman Raj.')
  const [filter, setFilter] = useState('all')
  const [limit, setLimit] = useState(PAGE)
  const matching = filterProjects(LISTED, filter)
  const shown = matching.slice(0, limit)

  // Cards re-mount when the filter changes; show them straight away.
  useEffect(() => {
    if (filter === 'all') return
    document.querySelectorAll('.work-grid .reveal').forEach((el) => el.classList.add('is-visible'))
  }, [filter, limit])

  return (
    <div className="work-page">
      <WorkHero />
      <section id="projects" className="section" aria-labelledby="projects-h">
        <h2 id="projects-h" className="sr-only">
          All projects
        </h2>
        <div className="work-filters" role="group" aria-label="Filter projects">
          {WORK_FILTERS.map((f) => {
            const count = filterProjects(LISTED, f.id).length
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => {
                  setFilter(f.id)
                  setLimit(PAGE)
                }}
              >
                {f.label}
                <span className="work-filter-count">{count}</span>
              </button>
            )
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {shown.length} of {matching.length} projects
        </p>
        <div key={filter} className="work-grid">
          {shown.map((p, n) => {
            const featured = n === 0 && matching.length > 2
            return (
              <div key={p.slug} className={`work-cell${featured ? ' is-featured' : ''}`} style={{ '--n': n } as CSSProperties}>
                <WorkCard project={p} index={n} featured={featured} />
              </div>
            )
          })}
        </div>
        {matching.length > shown.length && (
          <p className="work-more">
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => setLimit(limit + PAGE)}>
              Show more ({matching.length - shown.length})
            </button>
          </p>
        )}
      </section>
    </div>
  )
}
