import { describe, expect, it } from 'vitest'
import { buildMailto } from './mailto'

describe('buildMailto', () => {
  const brief = { name: 'Riya', topic: 'Train a team', timeline: '1–3 months', message: 'Django workshop for 60 students.' }

  it('addresses the email and puts the topic and name in the subject', () => {
    const url = buildMailto('me@example.com', brief)
    expect(url.startsWith('mailto:me@example.com?')).toBe(true)
    const q = new URLSearchParams(url.split('?')[1])
    expect(q.get('subject')).toBe('Train a team — from Riya')
  })

  it('puts the message and timeline in the body', () => {
    const q = new URLSearchParams(buildMailto('me@example.com', brief).split('?')[1])
    expect(q.get('body')).toContain('Django workshop for 60 students.')
    expect(q.get('body')).toContain('Timeline: 1–3 months')
  })

  it('encodes spaces as %20, not +, so mail apps show them right', () => {
    const url = buildMailto('me@example.com', brief)
    expect(url).not.toContain('+')
    expect(url).toContain('Train%20a%20team')
  })

  it('leaves out empty fields', () => {
    const q = new URLSearchParams(buildMailto('me@example.com', { ...brief, name: ' ', timeline: '' }).split('?')[1])
    expect(q.get('subject')).toBe('Train a team')
    expect(q.get('body')).not.toContain('Timeline')
  })
})
