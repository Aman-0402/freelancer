import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, DoubleSide, type Group, type Mesh, ShaderMaterial, Vector3 } from 'three'
import { garden, moonFlare, windUniforms } from './store'

const RADIUS = 5.25 // 25% smaller than the original 7
const BASE = new Vector3(9, 11, -38)

const NOISE_GLSL = /* glsl */ `
  float hash1(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash1(i), hash1(i + vec3(1, 0, 0)), f.x), mix(hash1(i + vec3(0, 1, 0)), hash1(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash1(i + vec3(0, 0, 1)), hash1(i + vec3(1, 0, 1)), f.x), mix(hash1(i + vec3(0, 1, 1)), hash1(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float s = 0.0, a = 0.5;
    for (int k = 0; k < 4; k++) { s += a * noise3(p); p *= 2.03; a *= 0.5; }
    return s;
  }
  // Craters: a bowl plus a raised rim around randomly placed cell points.
  float craterField(vec3 p, float scale, float density) {
    p *= scale;
    vec3 i = floor(p), f = fract(p);
    float h = 0.0;
    for (int z = -1; z <= 1; z++)
    for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec3 g = vec3(x, y, z);
      vec3 o = hash33(i + g);
      if (o.z > density) continue;
      float c = length(g + o - f) / (0.18 + 0.3 * o.x);
      h += (c < 1.0 ? (c * c - 1.0) * 0.7 : 0.0) + exp(-pow((c - 1.0) * 5.0, 2.0)) * 0.4;
    }
    return h;
  }
  vec3 aurora(float x) { return 0.55 + 0.45 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + x)); }
`

const surfaceMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    fog: false,
    uniforms: {
      uTime: windUniforms.uTime,
      uNight: windUniforms.uNight,
      uFlare: { value: 0 },
      uLightDir: { value: new Vector3(-0.55, 0.35, 0.75).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vObj;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        vObj = normalize(position);
        vNormalV = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uNight;
      uniform float uFlare;
      uniform vec3 uLightDir;
      varying vec3 vObj;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      ${NOISE_GLSL}
      void main() {
        vec3 p = vObj;
        vec3 n = normalize(vNormalV);

        // Surface: pale highlands, darker maria, three sizes of craters, fine grain.
        float maria = fbm(p * 2.2);
        float h = craterField(p, 4.0, 0.5) + craterField(p, 9.0, 0.55) * 0.6 + craterField(p, 18.0, 0.6) * 0.35;
        vec3 base = mix(vec3(0.86, 0.87, 0.94), vec3(0.5, 0.52, 0.66), smoothstep(0.45, 0.7, maria));
        base *= 1.0 + h * 0.45;
        base *= 0.9 + 0.2 * noise3(p * 40.0);

        // Gibbous lighting with a soft terminator.
        float lit = smoothstep(-0.25, 0.6, dot(n, uLightDir));
        vec3 col = base * (0.12 + 1.05 * lit);

        // Aurora shimmer: flowing color bands, strongest at the rim.
        float fres = pow(1.0 - max(dot(n, vViewDir), 0.0), 2.5);
        float band = sin(p.y * 7.0 + uTime * 0.9 + sin(p.x * 5.0 + uTime * 0.6) * 1.8 + fbm(p * 3.0 + uTime * 0.05) * 4.0);
        vec3 aur = aurora(band * 0.12 + uTime * 0.04);
        // Faint pale rim only, so it reads as a natural moon.
        col += mix(vec3(0.85, 0.88, 1.0), aur, 0.3) * fres * 0.22;

        // Click flare.
        col += (vec3(1.0, 0.95, 0.85) * 0.8 + aur * 0.6) * uFlare;

        // Kept under the bloom threshold so the moon doesn't glow; only a click flare does.
        gl_FragColor = vec4(col * 0.78, uNight);
        #include <colorspace_fragment>
      }`,
  })

const haloMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
    fog: false,
    uniforms: {
      uTime: windUniforms.uTime,
      uNight: windUniforms.uNight,
      uFlare: { value: 0 },
      uRing: { value: -1 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uNight;
      uniform float uFlare;
      uniform float uRing;
      varying vec2 vUv;
      vec3 aurora(float x) { return 0.55 + 0.45 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + x)); }
      void main() {
        vec2 q = (vUv - 0.5) * 2.0;
        float r = length(q) * 3.0;           // distance in moon radii
        float a = atan(q.y, q.x);
        float outside = max(r - 1.0, 0.0);
        float pulse = 0.85 + 0.15 * sin(uTime * 1.3);
        float glow = exp(-outside * 1.8) * pulse;
        float rays = pow(abs(sin(a * 9.0 + uTime * 0.15)), 14.0) + 0.7 * pow(abs(sin(a * 14.0 - uTime * 0.22 + 1.3)), 20.0);
        rays *= exp(-outside * 0.9) * smoothstep(0.9, 1.1, r);
        vec3 aur = aurora(a * 0.08 + uTime * 0.05);
        // No standing glow or rays: the halo only lights up briefly on a click.
        vec3 col = mix(vec3(0.75, 0.8, 1.0), aur, 0.45) * (glow * 0.9 + rays * 0.55) * uFlare;
        if (uRing >= 0.0) {
          float rr = 1.0 + uRing * 2.0;
          col += (vec3(1.0) + aur) * exp(-pow((r - rr) * 4.0, 2.0)) * (1.0 - uRing) * 1.5;
        }
        col *= 1.0 + uFlare * 1.5;
        col *= smoothstep(3.0, 2.2, r);
        gl_FragColor = vec4(col * uNight, 1.0);
      }`,
  })

/**
 * Giant night moon: cratered, aurora-shimmering, with a pulsing halo and rays.
 * Tilts toward the cursor. Click it: it flares, a shockwave of light sweeps the
 * garden, and the butterflies fly up toward it. Hidden in the light theme.
 */
export function Moon() {
  const group = useRef<Group>(null)
  const sphere = useRef<Mesh>(null)
  const halo = useRef<Mesh>(null)
  const surface = useMemo(surfaceMaterial, [])
  const glow = useMemo(haloMaterial, [])

  useEffect(() => () => void (document.body.style.cursor = ''), [])

  useFrame(({ camera, size, pointer }, delta) => {
    const g = group.current
    const s = sphere.current
    const h = halo.current
    if (!g || !s || !h) return
    const dt = Math.min(delta, 0.1)
    const night = garden.day.night
    const show = night > 0.02
    g.visible = show
    h.visible = show
    if (!show) return

    // Keep the moon in frame on narrow (portrait) screens.
    const aspect = size.width / size.height
    g.position.set(BASE.x * Math.min(1, aspect / 1.3), BASE.y, BASE.z)
    h.position.copy(g.position)
    garden.moonPos.copy(g.position)

    // Slow spin plus a tilt that follows the cursor.
    s.rotation.y += dt * 0.04
    const k = 1 - Math.exp(-dt * 2)
    g.rotation.x += (-pointer.y * 0.3 - g.rotation.x) * k
    g.rotation.z += (-pointer.x * 0.2 - g.rotation.z) * k

    const flare = moonFlare()
    const age = garden.time - garden.flareStart
    surface.uniforms.uFlare.value = flare
    glow.uniforms.uFlare.value = flare
    glow.uniforms.uRing.value = age >= 0 && age < 1.2 ? age / 1.2 : -1
    g.scale.setScalar(0.85 + night * 0.15 + flare * 0.08)
    h.scale.setScalar(g.scale.x)

    // Halo always faces the camera.
    h.quaternion.copy(camera.quaternion)
  })

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (garden.day.night < 0.5) return
    e.stopPropagation()
    garden.flareStart = garden.time
    garden.moonCallUntil = garden.time + 4
    windUniforms.uShockStart.value = garden.time
    windUniforms.uShockCenter.value.set(garden.moonPos.x, garden.moonPos.z)
  }

  return (
    <>
      <group ref={group}>
        <mesh
          ref={sphere}
          material={surface}
          onClick={onClick}
          onPointerOver={() => garden.day.night > 0.5 && (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = '')}
        >
          <sphereGeometry args={[RADIUS, 96, 64]} />
        </mesh>
      </group>
      <mesh ref={halo} material={glow} renderOrder={1}>
        <planeGeometry args={[RADIUS * 6, RADIUS * 6]} />
      </mesh>
    </>
  )
}
