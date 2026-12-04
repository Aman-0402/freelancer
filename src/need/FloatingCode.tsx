import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, type Group, type Mesh, type MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import type { Theme } from '../garden/dayCycle'
import { mulberry32 } from './shapes'

/** Code snippets drift as plain glowing text; languages float as outlined chips. */
const SNIPPETS = ['const', '=>', '{ }', 'async', 'await', 'import', 'return', 'fn()', '&&', '[ ]', 'git push', 'npm run dev', 'SELECT *', 'def', 'useState', '200 OK']
const LANGUAGES = ['TypeScript', 'Python', 'React', 'Node.js', 'SQL', 'Java', 'C++', 'Three.js', 'Docker']

const PALETTE: Record<Theme, string[]> = {
  dark: ['#ffd23f', '#ff8a3d', '#ff5e3a', '#fff1d6'],
  light: ['#b45309', '#c2410c', '#9a3412', '#78350f'],
}

const FONT = 'ui-monospace, "Cascadia Code", Consolas, Menlo, monospace'

function makeTexture(label: string, chip: boolean, color: string, glow: boolean): { tex: CanvasTexture; aspect: number } {
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')!
  const h = 96
  const font = `${chip ? 600 : 700} ${chip ? 44 : 52}px ${FONT}`
  ctx.font = font
  const padX = chip ? 34 : 14
  const w = Math.ceil(ctx.measureText(label).width + padX * 2)
  c.width = w
  c.height = h
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (glow) {
    ctx.shadowColor = color
    ctx.shadowBlur = 16
  }
  if (chip) {
    const r = h / 2 - 8
    ctx.beginPath()
    ctx.roundRect(4, 8, w - 8, h - 16, r)
    ctx.fillStyle = glow ? 'rgba(255, 210, 63, 0.08)' : 'rgba(255, 255, 255, 0.55)'
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = color
    ctx.stroke()
  }
  ctx.fillStyle = color
  ctx.fillText(label, w / 2, h / 2 + 2)
  const tex = new CanvasTexture(c)
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = 4
  return { tex, aspect: w / h }
}

interface Token {
  label: string
  chip: boolean
  x: number
  y: number
  z: number
  speed: number
  phase: number
  size: number
}

const SPAN_Y = 3.2

/**
 * Code tokens and language chips floating up around the "</>" shape, shown only on
 * the Developer step. They fade and grow in with a stagger, and drift and bob.
 */
export function FloatingCode({
  active,
  theme,
  compact,
  reducedMotion,
}: {
  active: boolean
  theme: Theme
  compact: boolean
  reducedMotion: boolean
}) {
  const tokens = useMemo<Token[]>(() => {
    const r = mulberry32(7)
    const count = compact ? 10 : 20
    const out: Token[] = []
    for (let i = 0; i < count; i++) {
      const chip = i % 3 === 0
      const list = chip ? LANGUAGES : SNIPPETS
      out.push({
        label: list[Math.floor(i / (chip ? 3 : 1.5)) % list.length],
        chip,
        x: compact ? -3.4 + r() * 6.8 : -5 + r() * 9.5,
        y: -SPAN_Y + ((i + r() * 0.8) / count) * SPAN_Y * 2,
        z: -1.6 + r() * 3.2,
        speed: 0.12 + r() * 0.2,
        phase: r() * Math.PI * 2,
        // The phone layout shrinks the whole group to 0.42, so tokens grow to stay legible.
        size: (chip ? 0.3 : 0.26 + r() * 0.14) * (compact ? 2 : 1),
      })
    }
    return out
  }, [compact])

  const textures = useMemo(() => {
    const colors = PALETTE[theme]
    return tokens.map((t, i) => makeTexture(t.label, t.chip, colors[i % colors.length], theme === 'dark'))
  }, [tokens, theme])
  useEffect(() => () => textures.forEach((t) => t.tex.dispose()), [textures])

  const geometry = useMemo(() => new PlaneGeometry(1, 1), [])
  useEffect(() => () => geometry.dispose(), [geometry])

  const group = useRef<Group>(null)
  const show = useRef(0)
  const activeSince = useRef(0)
  const clock = useRef(0)
  const wasActive = useRef(false)

  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    const dt = Math.min(delta, 0.1)
    clock.current += dt
    if (active && !wasActive.current) activeSince.current = clock.current
    wasActive.current = active
    const target = active ? 1 : 0
    show.current += (target - show.current) * (1 - Math.exp(-dt * (active ? 2.2 : 5)))
    g.visible = show.current > 0.01

    const since = clock.current - activeSince.current
    const maxOpacity = theme === 'dark' ? 0.85 : 0.9
    g.children.forEach((child, i) => {
      const t = tokens[i]
      if (!reducedMotion) {
        t.y += t.speed * dt
        if (t.y > SPAN_Y) t.y -= SPAN_Y * 2
      }
      const bob = reducedMotion ? 0 : Math.sin(clock.current * 0.9 + t.phase) * 0.08
      const mesh = child as Mesh
      // Stagger: token i pops in ~70 ms after token i-1.
      const pop = active ? Math.min(1, Math.max(0, (since - 0.35 - i * 0.07) / 0.6)) : 1
      const ease = 1 - Math.pow(1 - pop, 3)
      const edge = Math.min(1, (SPAN_Y - Math.abs(t.y)) / 0.8)
      mesh.position.set(t.x, t.y + bob, t.z)
      mesh.rotation.z = reducedMotion ? 0 : Math.sin(clock.current * 0.5 + t.phase) * 0.06
      const s = t.size * (0.6 + 0.4 * ease)
      mesh.scale.set(s * textures[i].aspect, s, 1)
      ;(mesh.material as MeshBasicMaterial).opacity = show.current * ease * Math.max(0, edge) * maxOpacity
    })
  })

  return (
    <group ref={group} visible={false}>
      {tokens.map((t, i) => (
        <mesh key={`${t.label}-${i}`} geometry={geometry} renderOrder={3}>
          <meshBasicMaterial map={textures[i].tex} transparent depthWrite={false} opacity={0} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}
