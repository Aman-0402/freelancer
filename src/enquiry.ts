import type { EnquiryService } from './content/enquiry'

/** Question id → chosen or typed values. */
export type Answers = Record<string, string[]>

/** One line per answered question, then the free note. */
export function enquiryLines(service: EnquiryService, answers: Answers, note: string): string {
  const lines = service.questions.flatMap((q) => {
    const value = (answers[q.id] ?? [])
      .map((v) => v.trim())
      .filter(Boolean)
      .join(', ')
    return value ? [`${q.label}: ${value}`] : []
  })
  if (note.trim()) lines.push(`Note: ${note.trim()}`)
  return [`Service: ${service.name}`, ...lines].join('\n')
}

/** The full chat message: greeting, answers, timeline. */
export function chatMessage(to: string, name: string, body: string, timeline: string): string {
  const intro = name.trim() ? `Hi ${to}, I am ${name.trim()}.` : `Hi ${to},`
  return [intro, '', body, `Timeline: ${timeline}`].join('\n')
}
