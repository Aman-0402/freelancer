import { describe, expect, it } from 'vitest'
import { PROJECTS } from './content/projects'
import { filterProjects, posterOf, showcase, WORK_FILTERS, workStats } from './workFilters'

describe('filterProjects', () => {
  it('keeps demo sites out of client sites', () => {
    const client = filterProjects(PROJECTS, 'client')
    expect(filterProjects(PROJECTS, 'demos').some((p) => client.includes(p))).toBe(false)
  })

  it('returns everything for "all" and for an unknown filter', () => {
    expect(filterProjects(PROJECTS, 'all')).toHaveLength(PROJECTS.length)
    expect(filterProjects(PROJECTS, 'nope')).toHaveLength(PROJECTS.length)
  })
  it('puts every project in at least one group besides All and Live', () => {
    const groups = WORK_FILTERS.filter((f) => f.id !== 'all')
    const orphans = PROJECTS.filter((p) => !groups.some((g) => g.match(p)))
    expect(orphans.map((p) => p.slug)).toEqual([])
  })
  it('has no empty group', () => {
    for (const f of WORK_FILTERS) expect(filterProjects(PROJECTS, f.id).length).toBeGreaterThan(0)
  })
})

describe('showcase', () => {
  const list = showcase(PROJECTS)
  const client = filterProjects(PROJECTS, 'client').filter((p) => p.live)
  const demos = filterProjects(PROJECTS, 'demos').filter((p) => p.live)

  it('lists every live project and nothing else', () => {
    expect(list).toHaveLength(PROJECTS.filter((p) => p.live).length)
    expect(list.every((p) => p.live)).toBe(true)
  })

  it('starts with client sites, then demo sites', () => {
    expect(list.slice(0, client.length)).toEqual(client)
    expect(list.slice(client.length, client.length + demos.length)).toEqual(demos)
  })
})

describe('workStats', () => {
  it('counts projects, live sites and distinct tech', () => {
    const s = workStats(PROJECTS)
    expect(s.projects).toBe(PROJECTS.length)
    expect(s.live).toBe(PROJECTS.filter((p) => p.live).length)
    expect(s.tech).toBeGreaterThan(10)
  })
})

// Poster files on disk, as Vite sees them.
const POSTERS = Object.keys(import.meta.glob('/public/images/work/posters/*.webp'))

describe('posterOf', () => {
  it('has a poster file for every project with a preview', () => {
    for (const p of PROJECTS) {
      const poster = posterOf(p)
      if (poster) expect(POSTERS, poster).toContain(`/public${poster}`)
    }
  })
})
