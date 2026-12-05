import { RoundedBox } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'

/** Small 3D models built from simple shapes, coloured by two accent colours. */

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



/** Code: a pair of glowing angle brackets around a slash. */
function Code({ a, b }: { a: string; b: string }) {
  const bar = (x: number, y: number, rz: number, color: string) => (
    <mesh position={[x, y, 0]} rotation={[0, 0, rz]}>
      <boxGeometry args={[1.05, 0.26, 0.26]} />
      <Glow color={color} intensity={1.1} />
    </mesh>
  )
  return (
    <group>
      {bar(-1.05, 0.36, 0.7, a)}
      {bar(-1.05, -0.36, -0.7, a)}
      {bar(1.05, 0.36, -0.7, b)}
      {bar(1.05, -0.36, 0.7, b)}
      <mesh rotation={[0, 0, -1.2]}>
        <boxGeometry args={[1.9, 0.2, 0.2]} />
        <Glow color="#ffffff" intensity={0.5} />
      </mesh>
      <RoundedBox args={[3.6, 2.2, 0.1]} radius={0.12} smoothness={4} position={[0, 0, -0.35]}>
        <meshStandardMaterial color={BODY} roughness={0.5} metalness={0.4} />
      </RoundedBox>
    </group>
  )
}

/** Data: a bar chart rising from a base, with a trend line. */
function Chart({ a, b }: { a: string; b: string }) {
  const heights = [0.7, 1.2, 0.95, 1.6, 2.1]
  return (
    <group position={[0, -0.9, 0]}>
      <RoundedBox args={[3.4, 0.14, 1.2]} radius={0.05} smoothness={3}>
        <meshStandardMaterial color={BODY} roughness={0.5} metalness={0.5} />
      </RoundedBox>
      {heights.map((h, i) => (
        <mesh key={i} position={[-1.3 + i * 0.65, h / 2 + 0.07, 0]}>
          <boxGeometry args={[0.42, h, 0.42]} />
          <Glow color={i % 2 ? b : a} intensity={0.9} />
        </mesh>
      ))}
      {heights.map((h, i) => (
        <mesh key={`d${i}`} position={[-1.3 + i * 0.65, h + 0.35, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  )
}

/** Cloud: soft puffs over a little server. */
function Cloud({ a, b }: { a: string; b: string }) {
  const puffs: [number, number, number][] = [
    [-0.9, 0.1, 0.62],
    [-0.25, 0.45, 0.82],
    [0.55, 0.3, 0.72],
    [1.15, 0.0, 0.5],
    [0.1, -0.05, 0.7],
  ]
  return (
    <group>
      {puffs.map(([x, y, r], i) => (
        <mesh key={i} position={[x, y + 0.35, 0]}>
          <sphereGeometry args={[r, 32, 32]} />
          <Glow color={i % 2 ? a : b} intensity={0.55} />
        </mesh>
      ))}
      {[-0.55, 0, 0.55].map((x) => (
        <mesh key={x} position={[x, -0.75, 0]}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
      <RoundedBox args={[2.2, 0.4, 0.9]} radius={0.08} smoothness={3} position={[0, -1.2, 0]}>
        <meshStandardMaterial color={BODY} roughness={0.5} metalness={0.5} />
      </RoundedBox>
      <mesh position={[0.3, -1.2, 0.46]}>
        <boxGeometry args={[1.1, 0.07, 0.02]} />
        <Glow color={a} intensity={1.4} />
      </mesh>
    </group>
  )
}

export const MODELS = {
  servers: (p: { a: string; b: string }) => <Servers {...p} />,
  browser: (p: { a: string; b: string }) => <Browser {...p} />,
  network: (p: { a: string; b: string }) => <Network {...p} />,
  book: (p: { a: string; b: string }) => <Book {...p} />,
  code: (p: { a: string; b: string }) => <Code {...p} />,
  chart: (p: { a: string; b: string }) => <Chart {...p} />,
  cloud: (p: { a: string; b: string }) => <Cloud {...p} />,
}

export type ModelKey = keyof typeof MODELS
