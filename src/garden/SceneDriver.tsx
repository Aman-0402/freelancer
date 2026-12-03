import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Color, Fog, Plane, Vector3, type DirectionalLight, type HemisphereLight } from 'three'
import { sampleDayCycle } from './dayCycle'
import { garden, windUniforms } from './store'

const POINTER_IDLE_SECONDS = 2.5
const HEAD_PLANE = new Plane(new Vector3(0, 1, 0), -1)

/**
 * Runs first every frame: advances the clock, samples the day cycle, updates
 * lights and fog, and projects the cursor into the scene.
 */
export function SceneDriver({ reducedMotion, eventSource }: { reducedMotion: boolean; eventSource: HTMLElement }) {
  const scene = useThree((s) => s.scene)
  const sun = useRef<DirectionalLight>(null)
  const hemi = useRef<HemisphereLight>(null)
  const lastMove = useRef(-Infinity)
  const inside = useRef(false)
  const scatterRequested = useRef(false)
  const fogColor = useMemo(() => new Color(), [])
  const hit = useMemo(() => new Vector3(), [])

  useEffect(() => {
    scene.fog = new Fog('#f6d6a8', 12, 42)
    windUniforms.uWind.value = reducedMotion ? 0.35 : 1
    return () => {
      scene.fog = null
    }
  }, [scene, reducedMotion])

  useEffect(() => {
    const onMove = () => {
      lastMove.current = garden.time
      inside.current = true
    }
    const onLeave = () => {
      inside.current = false
    }
    const onDown = () => {
      scatterRequested.current = true
    }
    eventSource.addEventListener('pointermove', onMove)
    eventSource.addEventListener('pointerdown', onMove)
    eventSource.addEventListener('pointerdown', onDown)
    eventSource.addEventListener('pointerleave', onLeave)
    return () => {
      eventSource.removeEventListener('pointermove', onMove)
      eventSource.removeEventListener('pointerdown', onMove)
      eventSource.removeEventListener('pointerdown', onDown)
      eventSource.removeEventListener('pointerleave', onLeave)
    }
  }, [eventSource])

  useFrame(({ camera, pointer, raycaster }, delta) => {
    garden.time += Math.min(delta, 0.1)
    windUniforms.uTime.value = garden.time
    garden.day = sampleDayCycle(reducedMotion ? 0 : garden.time)
    const { day } = garden

    if (sun.current) {
      sun.current.color.set(day.light)
      sun.current.intensity = day.lightIntensity
    }
    if (hemi.current) {
      hemi.current.color.set(day.skyTop)
      hemi.current.groundColor.set('#5d7d3c')
      hemi.current.intensity = 0.55 + day.lightIntensity * 0.25
    }
    if (scene.fog) scene.fog.color.copy(fogColor.set(day.fog))

    garden.pointerActive = inside.current && garden.time - lastMove.current < POINTER_IDLE_SECONDS
    raycaster.setFromCamera(pointer, camera)
    garden.ray.copy(raycaster.ray)
    if (raycaster.ray.intersectPlane(HEAD_PLANE, hit)) garden.pointer.copy(hit)

    if (scatterRequested.current) {
      // Handled here, after the pointer is projected, so taps scatter from the tap point.
      scatterRequested.current = false
      garden.scatterOrigin.copy(garden.pointer)
      garden.scatterUntil = garden.time + 1.8
    }
  }, -1)

  return (
    <>
      <hemisphereLight ref={hemi} args={['#8fb8de', '#5d7d3c', 0.9]} />
      <directionalLight ref={sun} position={[-6, 5, -10]} intensity={2.4} color="#ffd89a" />
      <directionalLight position={[3, 6, 8]} intensity={0.55} color="#fff4e6" />
    </>
  )
}
