import { Html, Sparkles } from '@react-three/drei'
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

export interface GalaxyRing {
  label: string
  color: string
  items: { name: string; color: string }[]
}

function Planet({ name, color, angle, radius }: { name: string; color: string; angle: number; radius: number }) {
  const [hover, setHover] = useState(false)
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    const m = mesh.current
    if (!m) return
    const s = THREE.MathUtils.damp(m.scale.x, hover ? 1.8 : 1, 8, dt)
    m.scale.setScalar(s)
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
    <group position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}>
      <mesh ref={mesh} onPointerOver={over} onPointerOut={out}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hover ? 2 : 0.9} roughness={0.3} />
      </mesh>
      {hover && (
        <Html center position={[0, 0.45, 0]} zIndexRange={[20, 0]}>
          <span className="work-scene-label">{name}</span>
        </Html>
      )}
    </group>
  )
}

function Ring({ ring, index, count, reducedMotion }: { ring: GalaxyRing; index: number; count: number; reducedMotion: boolean }) {
  const spin = useRef<THREE.Group>(null)
  const radius = 1.6 + index * 0.62
  const tilt = useMemo<[number, number, number]>(() => [0.35 + (index % 3) * 0.18, 0, (index % 2 ? -1 : 1) * 0.2], [index])
  const speed = (index % 2 ? -1 : 1) * (0.14 - index * 0.012)
  useFrame((_, dt) => {
    if (spin.current && !reducedMotion) spin.current.rotation.y += speed * dt
  })
  return (
    <group rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.008, 8, 160]} />
        <meshBasicMaterial color={ring.color} transparent opacity={0.35} />
      </mesh>
      <group ref={spin} rotation={[0, (index / count) * Math.PI, 0]}>
        {ring.items.map((it, i) => (
          <Planet key={it.name} name={it.name} color={it.color} radius={radius} angle={(i / ring.items.length) * Math.PI * 2} />
        ))}
      </group>
    </group>
  )
}

function Core({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current || reducedMotion) return
    const t = state.clock.elapsedTime
    ref.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.05)
    ref.current.rotation.y = t * 0.3
  })
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.75, 3]} />
        <meshStandardMaterial color="#8b7bff" emissive="#ff8fb0" emissiveIntensity={0.8} roughness={0.25} metalness={0.5} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#ffd166" emissive="#ffb86b" emissiveIntensity={1.6} />
      </mesh>
      <pointLight intensity={12} distance={10} color="#ffd1a6" />
    </group>
  )
}

/** Places the galaxy to the right of the text on wide screens, centred behind it on phones. */
function Rig({ children, reducedMotion }: { children: React.ReactNode; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { viewport, size } = useThree()
  const narrow = size.width < 900
  const x = narrow ? 0 : viewport.width * 0.27
  const scale = narrow ? Math.min(0.8, viewport.width / 9.5) : Math.min(0.95, viewport.height / 9, viewport.width / 13)
  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    g.position.x = x
    g.position.y = narrow ? viewport.height * 0.18 : 0
    g.scale.setScalar(scale)
    if (reducedMotion) return
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.35, 3, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.25, 3, dt)
  })
  return <group ref={group}>{children}</group>
}

/** Every skill as a glowing planet on rings around a bright core; hover a planet for its name. */
export default function SkillGalaxy({ rings, reducedMotion }: { rings: GalaxyRing[]; reducedMotion: boolean }) {
  return (
    <Canvas
      className="work-scene"
      camera={{ position: [0, 1.2, 9], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      frameloop={reducedMotion ? 'demand' : 'always'}
    >
      <ambientLight intensity={0.4} />
      <Rig reducedMotion={reducedMotion}>
        <Core reducedMotion={reducedMotion} />
        {rings.map((r, i) => (
          <Ring key={r.label} ring={r} index={i} count={rings.length} reducedMotion={reducedMotion} />
        ))}
      </Rig>
      <Sparkles count={140} scale={[26, 14, 12]} position={[0, 0, -5]} size={2.2} speed={reducedMotion ? 0 : 0.25} color="#c4b5ff" opacity={0.7} />
    </Canvas>
  )
}
