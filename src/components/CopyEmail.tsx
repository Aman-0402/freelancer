import { useEffect, useState } from 'react'
import { PROFILE } from '../content/profile'

/** Copies the email address; falls back to opening the mail app if the clipboard is blocked. */
export function CopyEmail({ className = 'btn btn-ghost' }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</span>
    </button>
  )
}
