import { asset } from './asset'
import type { Project } from './content/projects'

export interface WorkFilter {
  id: string
  label: string
  match: (p: Project) => boolean
}

const tagHas = (p: Project, re: RegExp) => re.test(p.tag)

export const WORK_FILTERS: WorkFilter[] = [
  { id: 'all', label: 'All', match: () => true },
  { id: 'platforms', label: 'SaaS & platforms', match: (p) => tagHas(p, /SaaS|Marketplace|platform/i) },
  { id: 'client', label: 'Client sites', match: (p) => !tagHas(p, /Demo/i) && tagHas(p, /Business website|E-commerce|Restaurant/i) },
  { id: 'demos', label: 'Demo sites', match: (p) => tagHas(p, /Demo/i) },
  { id: 'edtech', label: 'EdTech', match: (p) => tagHas(p, /EdTech/i) },
  { id: 'personal', label: 'Personal', match: (p) => tagHas(p, /Personal (site|app)/i) },
]

export function filterProjects(projects: Project[], id: string): Project[] {
  const f = WORK_FILTERS.find((x) => x.id === id) ?? WORK_FILTERS[0]
  return projects.filter(f.match)
}

/** What the work page lists: live sites only, client sites first, then demos, then the rest. */
export function showcase(projects: Project[]): Project[] {
  const rank = (p: Project) => (filterProjects([p], 'client').length ? 0 : filterProjects([p], 'demos').length ? 1 : 2)
  return projects.filter((p) => p.live).sort((a, b) => rank(a) - rank(b))
}

/** Headline numbers for the work page. */
export function workStats(projects: Project[]) {
  return {
    projects: projects.length,
    live: projects.filter((p) => p.live).length,
    tech: new Set(projects.flatMap((p) => p.stack)).size,
  }
}

/** Small top-of-page image for a project, used on the 3D screens. */
export function posterOf(p: Project): string | null {
  return p.preview ? asset(`/images/work/posters/${p.slug}.webp`) : null
}

/** Cards shown before "Show more", and added by each press. An odd first page fills the two-column grid under the big card. */
export const FIRST_PAGE = 7
export const MORE_PAGE = 6

/** Which cards span both columns: the first, and the last when it would otherwise sit alone in its row. */
export function isWideCard(index: number, count: number): boolean {
  return count !== 2 && (index === 0 || (index === count - 1 && count % 2 === 0))
}

/** What the visitor was looking at when they opened a project, so coming back returns them there. */
export const RETURN_KEY = 'work-return'
export type WorkReturn = { filter: string; limit: number; y: number }

export function readReturn(saved: string | null): WorkReturn | null {
  try {
    const v = JSON.parse(saved ?? 'null')
    const ok = WORK_FILTERS.some((f) => f.id === v?.filter) && Number.isFinite(v.limit) && Number.isFinite(v.y)
    return ok ? v : null
  } catch {
    return null
  }
}
