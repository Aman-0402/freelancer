import { describe, expect, it } from 'vitest'
import { localTime } from './localTime'

describe('localTime', () => {
  it('shows the time in India', () => {
    // 10:30 UTC is 4:00 PM in India (UTC+5:30).
    expect(localTime(new Date('2026-12-05T10:30:00Z'), 'Asia/Kolkata')).toEqual({ text: '4:00 PM', awake: true })
  })
  it('knows when it is night there', () => {
    expect(localTime(new Date('2026-12-05T20:00:00Z'), 'Asia/Kolkata').awake).toBe(false)
  })
})
