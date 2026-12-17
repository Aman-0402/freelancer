import { describe, expect, it } from 'vitest'
import { ENQUIRY_SERVICES } from './content/enquiry'
import { EXTRAS } from './content/packages'
import { chatMessage, enquiryLines } from './enquiry'

const website = ENQUIRY_SERVICES.find((s) => s.id === 'website')!

describe('enquiry message', () => {
  it('lists only answered questions, in question order', () => {
    const body = enquiryLines(website, { ready: ['Logo', 'Photos'], plan: ['Starter (₹5,000)'], business: ['  '] }, ' Need it for Diwali. ')
    expect(body).toBe('Service: Website\nPlan: Starter (₹5,000)\nAlready have: Logo, Photos\nNote: Need it for Diwali.')
  })

  it('greets with the name when given', () => {
    expect(chatMessage('Aman', ' Riya ', 'Service: Website', 'Within a month')).toBe(
      'Hi Aman, I am Riya.\n\nService: Website\nTimeline: Within a month',
    )
    expect(chatMessage('Aman', '', 'Service: Website', 'Within a month').startsWith('Hi Aman,\n')).toBe(true)
  })

  it('asks about every extra service that has a price', () => {
    for (const x of EXTRAS) expect(ENQUIRY_SERVICES.map((s) => s.name)).toContain(x.name)
  })

  it('has unique ids', () => {
    expect(new Set(ENQUIRY_SERVICES.map((s) => s.id)).size).toBe(ENQUIRY_SERVICES.length)
    for (const s of ENQUIRY_SERVICES) expect(new Set(s.questions.map((q) => q.id)).size).toBe(s.questions.length)
  })
})
