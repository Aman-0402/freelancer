import { type CSSProperties, forwardRef } from 'react'
import { Link } from 'wouter'

export const NEED_WORDS = [
  { word: 'Website?', href: '/services', tone: 'website' },
  { word: 'Trainer?', href: '/training', tone: 'trainer' },
  { word: 'Developer?', href: '/about', tone: 'developer' },
] as const

/**
 * Full-screen slide after the garden: "NEED A" stays put and the word beside it
 * changes one step per scroll (driven by useSlideSnap). Letters of the old word slide
 * up out of a clipped window one after another while the new word's letters rise in.
 * The current word links to its page.
 */
export const NeedStatement = forwardRef<HTMLElement, { index: number }>(function NeedStatement({ index }, ref) {
  const current = NEED_WORDS[index]
  return (
    <section ref={ref} className={`need is-w${index} tone-${current.tone}`} aria-label="How I can help">
      <Link href={current.href} className="need-line" aria-label={`Need a ${current.word}`}>
        <span className="need-a" aria-hidden>
          Need a
        </span>
        <span className="need-reel" aria-hidden>
          {NEED_WORDS.map((w, i) => (
            <span
              key={w.word}
              style={{ '--n': w.word.length } as CSSProperties}
              className={`need-w tone-${w.tone} ${i === index ? 'is-active' : i < index ? 'is-above' : 'is-below'}`}
            >
              {[...w.word].map((ch, k) => (
                <span key={k} className="need-ch" style={{ '--k': k } as CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </span>
      </Link>
    </section>
  )
})
