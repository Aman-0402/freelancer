import { describe, expect, it } from 'vitest'
import { findProject } from './content/projects'
import { SERVICES } from './content/services'
import { techKind } from './techIcons'

describe('SERVICES', () => {
  it('links only to projects that exist', () => {
    for (const s of SERVICES) for (const slug of s.projects) expect(findProject(slug), `${s.id} → ${slug}`).toBeTruthy()
  })
  it('labels every tech it lists', () => {
    for (const s of SERVICES) expect(s.stack.filter((t) => techKind(t) === 'Tooling')).toEqual([])
  })
  it('has unique ids', () => {
    expect(new Set(SERVICES.map((s) => s.id)).size).toBe(SERVICES.length)
  })
})
