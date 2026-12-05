import { useState } from 'react'
import { PROFILE } from '../content/profile'

/** Profile photo with an initials fallback if the image file is missing. */
export function Avatar({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`avatar ${className}`}>
      {failed ? (
        <span className="avatar-initials" aria-hidden>
          {PROFILE.initials}
        </span>
      ) : (
        <img src={PROFILE.photo} alt={`Portrait of ${PROFILE.name}`} {...{ fetchpriority: 'high' }} decoding="async" onError={() => setFailed(true)} />
      )}
    </div>
  )
}
