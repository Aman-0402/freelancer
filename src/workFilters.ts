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
  { id: 'live', label: 'Live', match: (p) => Boolean(p.live) },
  { id: 'platforms', label: 'SaaS & platforms', match: (p) => tagHas(p, /SaaS|Marketplace|platform/i) },
  { id: 'client', label: 'Client sites', match: (p) => !tagHas(p, /Demo/i) && tagHas(p, /Business website|E-commerce|Restaurant/i) },
  { id: 'demos', label: 'Demo sites', match: (p) => tagHas(p, /Demo/i) },
  { id: 'edtech', label: 'EdTech', match: (p) => tagHas(p, /EdTech/i) },
  { id: 'personal', label: 'Personal', match: (p) => tagHas(p, /Personal site/i) },
]

export function filterProjects(projects: Project[], id: string): Project[] {
  const f = WORK_FILTERS.find((x) => x.id === id) ?? WORK_FILTERS[0]
  return projects.filter(f.match)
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
