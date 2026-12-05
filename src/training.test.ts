import { describe, expect, it } from 'vitest'
import { findProject } from './content/projects'
import { PROGRAMS } from './content/training'
import { techIcon, techKind } from './techIcons'

describe('PROGRAMS', () => {
  it('links only to projects that exist', () => {
    for (const p of PROGRAMS) for (const slug of p.projects) expect(findProject(slug), `${p.id} → ${slug}`).toBeTruthy()
  })
  it('labels every tool it lists, with a logo for all but AWS', () => {
    for (const p of PROGRAMS) {
      expect(p.stack.filter((t) => techKind(t) === 'Tooling')).toEqual([])
      expect(p.stack.filter((t) => !techIcon(t).path && t !== 'AWS')).toEqual([])
    }
  })
  it('has unique ids', () => {
    expect(new Set(PROGRAMS.map((p) => p.id)).size).toBe(PROGRAMS.length)
  })
})
