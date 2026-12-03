import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import { BackSide, Color, ShaderMaterial } from 'three'
import { garden, windUniforms } from './store'

/** Gradient sky dome: sun glow by day; moon and twinkling stars by night. */
export function Sky() {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        side: BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          uTop: { value: new Color() },
          uBottom: { value: new Color() },
          uSun: { value: new Color() },
          uNight: windUniforms.uNight,
          uTime: windUniforms.uTime,
        },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uTop;
          uniform vec3 uBottom;
          uniform vec3 uSun;
          uniform float uNight;
          uniform float uTime;
          varying vec3 vDir;

          float hash(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }

          void main() {
            float h = clamp(vDir.y * 1.6 + 0.08, 0.0, 1.0);
            vec3 col = mix(uBottom, uTop, smoothstep(0.0, 1.0, h));
            // Keep the sky body under the bloom threshold; only the sun/moon glow.
            col *= 0.78;

            // Sun (day)
            vec3 sunDir = normalize(vec3(-0.45, 0.18, -1.0));
            float sd = max(dot(vDir, sunDir), 0.0);
            col += uSun * (pow(sd, 24.0) * 1.8 + pow(sd, 4.0) * 0.12) * (1.0 - uNight);

            // Moon (night): crisp disc plus a soft halo.
            vec3 moonDir = normalize(vec3(0.42, 0.3, -1.0));
            float md = max(dot(vDir, moonDir), 0.0);
            float disc = smoothstep(0.9993, 0.9996, md);
            vec3 moon = vec3(1.0, 0.97, 0.88) * disc * 2.4 + uSun * (pow(md, 60.0) * 0.6 + pow(md, 8.0) * 0.15);
            col += moon * uNight;

            // Stars (night): hashed cells on the sphere, fading toward the horizon.
            vec3 cell = floor(vDir * 180.0);
            float star = step(0.9935, hash(cell));
            vec3 local = fract(vDir * 180.0) - 0.5;
            float point = smoothstep(0.32, 0.0, length(local));
            float twinkle = 0.55 + 0.45 * sin(uTime * (1.5 + hash(cell + 7.0) * 3.0) + hash(cell + 3.0) * 6.28);
            float aboveHorizon = smoothstep(0.02, 0.25, vDir.y);
            col += vec3(0.95, 0.95, 1.0) * star * point * twinkle * aboveHorizon * uNight * 1.6;

            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  )

  useFrame(() => {
    const { day } = garden
    material.uniforms.uTop.value.set(day.skyTop)
    material.uniforms.uBottom.value.set(day.skyBottom)
    material.uniforms.uSun.value.set(day.light)
  })

  return (
    <mesh material={material} renderOrder={-1}>
      <sphereGeometry args={[80, 32, 16]} />
    </mesh>
  )
}
