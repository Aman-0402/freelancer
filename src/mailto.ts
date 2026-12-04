export interface Brief {
  name: string
  topic: string
  timeline: string
  message: string
}

/** A mailto: link with the brief as subject and body. Spaces are %20 (mail apps show + literally). */
export function buildMailto(to: string, brief: Brief): string {
  const name = brief.name.trim()
  const subject = name ? `${brief.topic} — from ${name}` : brief.topic
  const lines = [brief.message.trim()]
  if (brief.timeline.trim()) lines.push('', `Timeline: ${brief.timeline.trim()}`)
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  return `mailto:${to}?${query}`
}
