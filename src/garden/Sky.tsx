import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import { BackSide, Color, ShaderMaterial } from 'three'
import { garden } from './store'

/** Gradient sky dome with a soft sun glow, colored by the day cycle. */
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
          varying vec3 vDir;
          void main() {
            float h = clamp(vDir.y * 1.6 + 0.08, 0.0, 1.0);
            vec3 col = mix(uBottom, uTop, smoothstep(0.0, 1.0, h));
            vec3 sunDir = normalize(vec3(-0.45, 0.18, -1.0));
            float sun = pow(max(dot(vDir, sunDir), 0.0), 24.0);
            float halo = pow(max(dot(vDir, sunDir), 0.0), 4.0);
            // Keep the sky body under the bloom threshold; only the sun disc glows.
            col *= 0.78;
            col += uSun * (sun * 1.8 + halo * 0.12);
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
