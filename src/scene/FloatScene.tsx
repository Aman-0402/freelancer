import { Html, Sparkles } from '@react-three/drei'
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber'
import { type ReactNode, useRef, useState } from 'react'
import * as THREE from 'three'
import { MODELS, type ModelKey } from './models'

export interface FloatItem {
  id: string
  /** Label shown on hover. */
  short: string
  accent: [string, string]
  model: ModelKey
}

/** Corner spots around the title, as fractions of the visible half-width / half-height. */
const SPOTS: [number, number, number][] = [
  [-0.72, 0.52, -1],
  [0.72, 0.52, -1.5],
  [-0.7, -0.55, -0.5],
  [0.7, -0.55, -1],
]

function Model({
  item,
  index,
  onPick,
  reducedMotion,
}: {
  item: FloatItem
  index: number
  onPick: (id: string) => void
  reducedMotion: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const [hover, setHover] = useState(false)
  const lift = useRef(0)
  const { viewport, size } = useThree()
  const narrow = size.width < 760
  const [fx, fy, z] = SPOTS[index % SPOTS.length]
  // Phones: models sit above and below the title instead of in the corners.
  const x = narrow ? Math.sign(fx) * 0.58 * (viewport.width / 2) : fx * (viewport.width / 2)
  const y = narrow ? Math.sign(fy) * (0.62 + Math.abs(fx) * 0.1) * (viewport.height / 2) : fy * (viewport.height / 2)
  // Shrink on tall, narrow screens (tablets in portrait) so models stay inside the view.
  const scale = narrow ? 0.4 : Math.min(0.85, viewport.width / 13)

  useFrame((state, dt) => {
    const g = group.current
    const s = spin.current
    if (!g || !s) return
    const t = state.clock.elapsedTime
    lift.current = THREE.MathUtils.damp(lift.current, hover ? 1 : 0, 6, dt)
    g.position.set(x, y + (reducedMotion ? 0 : Math.sin(t * 0.8 + index * 1.7) * 0.2), z + lift.current)
    g.scale.setScalar(scale * (1 + lift.current * 0.15))
    if (!reducedMotion) {
      s.rotation.y = Math.sin(t * 0.35 + index) * 0.6 + (hover ? t * 0.8 : 0)
      s.rotation.x = Math.sin(t * 0.25 + index * 2) * 0.15
    }
  })

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHover(true)
    document.body.style.cursor = 'pointer'
  }
  const out = () => {
    setHover(false)
    document.body.style.cursor = ''
  }

  return (
    <group ref={group}>
      <group ref={spin} onPointerOver={over} onPointerOut={out} onClick={() => onPick(item.id)}>
        {MODELS[item.model]({ a: item.accent[0], b: item.accent[1] })}
      </group>
      <pointLight position={[0, 0, 2]} intensity={hover ? 8 : 3} color={item.accent[0]} distance={6} />
      {(hover || narrow) && (
        <Html position={[0, -1.9, 0]} center distanceFactor={9} zIndexRange={[20, 0]}>
          <span className="work-scene-label">{item.short} →</span>
        </Html>
      )}
    </group>
  )
}

function Rig({ children, reducedMotion }: { children: ReactNode; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state, dt) => {
    const g = group.current
    if (!g || reducedMotion) return
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.1, 3, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.06, 3, dt)
  })
  return <group ref={group}>{children}</group>
}

/** A handful of 3D models floating around a centred title; hover for a label, click to pick. */
export default function FloatScene({
  items,
  onPick,
  reducedMotion,
}: {
  items: FloatItem[]
  onPick: (id: string) => void
  reducedMotion: boolean
}) {
  return (
    <Canvas
      className="work-scene"
      camera={{ position: [0, 0, 9], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      frameloop={reducedMotion ? 'demand' : 'always'}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      <Rig reducedMotion={reducedMotion}>
        {items.map((item, i) => (
          <Model key={item.id} item={item} index={i} onPick={onPick} reducedMotion={reducedMotion} />
        ))}
        <Sparkles count={110} scale={[24, 12, 10]} position={[0, 0, -5]} size={2.2} speed={reducedMotion ? 0 : 0.25} color="#c4b5ff" opacity={0.7} />
      </Rig>
    </Canvas>
  )
}
