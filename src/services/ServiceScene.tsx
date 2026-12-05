import { Html, RoundedBox, Sparkles } from '@react-three/drei'
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber'
import { type ReactNode, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import type { Service } from '../content/services'

type Id = Service['id']

export interface SceneService {
  id: Id
  short: string
  accent: [string, string]
}

/** Glowing material in a service's colour. */
function Glow({ color, intensity = 0.6, opacity = 1 }: { color: string; intensity?: number; opacity?: number }) {
  return (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={intensity}
      roughness={0.35}
      metalness={0.4}
      transparent={opacity < 1}
      opacity={opacity}
    />
  )
}

const BODY = '#1b1636'

/** SaaS: a rack of three servers with status lights. */
function Servers({ a, b }: { a: string; b: string }) {
  return (
    <group>
      {[0.85, 0, -0.85].map((y, i) => (
        <group key={y} position={[0, y, 0]}>
          <RoundedBox args={[2.6, 0.62, 1.5]} radius={0.1} smoothness={4}>
            <meshStandardMaterial color={BODY} roughness={0.5} metalness={0.5} />
          </RoundedBox>
          <mesh position={[0.2, 0, 0.76]}>
            <boxGeometry args={[1.7, 0.08, 0.02]} />
            <Glow color={i === 1 ? b : a} intensity={1.4} />
          </mesh>
          {[0, 1].map((k) => (
            <mesh key={k} position={[-1.0 + k * 0.22, 0, 0.77]}>
              <circleGeometry args={[0.06, 16]} />
              <meshBasicMaterial color={k ? '#28c840' : '#febc2e'} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

/** Websites: a browser window with page blocks. */
function Browser({ a, b }: { a: string; b: string }) {
  return (
    <group>
      <RoundedBox args={[3.2, 2.2, 0.14]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color={BODY} roughness={0.45} metalness={0.4} />
      </RoundedBox>
      {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
        <mesh key={c} position={[-1.35 + i * 0.18, 0.88, 0.08]}>
          <circleGeometry args={[0.055, 16]} />
          <meshBasicMaterial color={c} />
        </mesh>
      ))}
      <mesh position={[0, 0.25, 0.08]}>
        <planeGeometry args={[2.8, 0.9]} />
        <Glow color={a} intensity={0.7} />
      </mesh>
      {[-0.95, 0, 0.95].map((x, i) => (
        <mesh key={x} position={[x, -0.55, 0.08]}>
          <planeGeometry args={[0.82, 0.5]} />
          <Glow color={i === 1 ? b : a} intensity={0.35} opacity={0.85} />
        </mesh>
      ))}
    </group>
  )
}

/** AI: a wireframe network with glowing nodes around a bright core. */
function Network({ a, b }: { a: string; b: string }) {
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.35, 0), [])
  const nodes = useMemo(() => {
    const pos = geo.getAttribute('position')
    const seen = new Map<string, THREE.Vector3>()
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i)
      seen.set(v.toArray().map((n) => n.toFixed(2)).join(), v)
    }
    return [...seen.values()]
  }, [geo])
  return (
    <group>
      <lineSegments>
        <edgesGeometry args={[geo]} />
        <lineBasicMaterial color={a} transparent opacity={0.8} />
      </lineSegments>
      {nodes.map((v, i) => (
        <mesh key={i} position={v}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <Glow color={i % 3 ? a : b} intensity={1.3} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <Glow color={b} intensity={1.6} />
      </mesh>
    </group>
  )
}

/** Training: an open book with lines of text. */
function Book({ a, b }: { a: string; b: string }) {
  return (
    <group rotation={[-0.5, 0, 0]}>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.78, 0, 0]} rotation={[0, side * -0.22, 0]}>
          <RoundedBox args={[1.5, 2, 0.12]} radius={0.05} smoothness={3}>
            <meshStandardMaterial color="#f5efe6" roughness={0.8} />
          </RoundedBox>
          {[0.6, 0.35, 0.1, -0.15, -0.4].map((y, k) => (
            <mesh key={y} position={[0, y, 0.07]}>
              <planeGeometry args={[k === 0 ? 0.8 : 1.1, 0.07]} />
              <meshBasicMaterial color={k === 0 ? (side < 0 ? a : b) : '#b9aecb'} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[3.3, 2.15, 0.08]} />
        <Glow color={a} intensity={0.45} />
      </mesh>
    </group>
  )
}

const MODELS: Record<Id, (p: { a: string; b: string }) => ReactNode> = {
  saas: (p) => <Servers {...p} />,
  web: (p) => <Browser {...p} />,
  ai: (p) => <Network {...p} />,
  training: (p) => <Book {...p} />,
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
  item: SceneService
  index: number
  onPick: (id: Id) => void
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
  const scale = narrow ? 0.4 : 0.85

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
        {MODELS[item.id]({ a: item.accent[0], b: item.accent[1] })}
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

export default function ServiceScene({
  items,
  onPick,
  reducedMotion,
}: {
  items: SceneService[]
  onPick: (id: Id) => void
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
