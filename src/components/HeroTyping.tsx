import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import { START, step, type TypingState } from '../typing'

/** "Need" stays; the rest types itself out. Each phrase links to the page that answers it. */
const PITCHES = [
  { text: 'a Trainer?', href: '/training' },
  { text: 'a Website?', href: '/services' },
  { text: 'a SaaS Product?', href: '/work' },
  { text: 'a Developer?', href: '/about' },
  { text: 'an AI Bot?', href: '/services' },
] as const
const WORDS = PITCHES.map((p) => p.text)

interface Ghost {
  ch: string
  id: number
  /** Random drift for the spark-out, as CSS custom properties. */
  style: CSSProperties
}

/**
 * Starlit typewriter in the hero sky. Letters fall in like shooting stars,
 * a firefly is the cursor, and erased letters float up and burn out as sparks.
 */
export function HeroTyping({ reducedMotion }: { reducedMotion: boolean }) {
  const [s, setS] = useState<TypingState>(START)
  const [ghosts, setGhosts] = useState<Ghost[]>([])
  const nextId = useRef(0)

  useEffect(() => {
    // Reduced motion: whole phrases, swapped every few seconds.
    if (reducedMotion) {
      const id = setInterval(
        () => setS((p) => ({ word: (p.word + 1) % WORDS.length, len: WORDS[(p.word + 1) % WORDS.length].length, phase: 'hold' })),
        3500,
      )
      setS({ word: 0, len: WORDS[0].length, phase: 'hold' })
      return () => clearInterval(id)
    }

    let state = START
    let timer = 0
    const timers = new Set<number>()
    const tick = () => {
      const [next, delay] = step(state, WORDS)
      if (next.len < state.len) {
        // A letter was erased: keep a ghost of it that sparks away, then drops out.
        const ghost: Ghost = {
          ch: WORDS[state.word][next.len],
          id: nextId.current++,
          style: {
            '--dx': `${(Math.random() - 0.5) * 1.6}em`,
            '--rot': `${(Math.random() - 0.5) * 90}deg`,
          } as CSSProperties,
        }
        setGhosts((g) => [ghost, ...g])
        const t = window.setTimeout(() => {
          setGhosts((g) => g.filter((x) => x.id !== ghost.id))
          timers.delete(t)
        }, 600)
        timers.add(t)
      }
      state = next
      setS(next)
      timer = window.setTimeout(tick, delay * (0.8 + Math.random() * 0.4))
    }
    timer = window.setTimeout(tick, 900)
    return () => {
      clearTimeout(timer)
      timers.forEach(clearTimeout)
    }
  }, [reducedMotion])

  const pitch = PITCHES[s.word]
  const shown = pitch.text.slice(0, s.len)

  return (
    <div className="hero-typing">
      <Link href={pitch.href} className="ht-line" aria-label={`Need ${pitch.text}`}>
        <span className="ht-need" aria-hidden>
          Need
        </span>{' '}
        <span className="ht-word" aria-hidden>
          {[...shown].map((ch, i) => (
            <span key={`${s.word}-${i}`} className="ht-char">
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
          <span className="ht-cursor" />
          {ghosts.map((g) => (
            <span key={g.id} className="ht-char is-out" style={g.style}>
              {g.ch === ' ' ? ' ' : g.ch}
            </span>
          ))}
        </span>
      </Link>
    </div>
  )
}
