import { useFrame } from '@react-three/fiber'
import { Bloom, DepthOfField, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode, type BloomEffect } from 'postprocessing'
import { useRef } from 'react'
import type { TierConfig } from './quality'
import { garden } from './store'

/** Bloom (all tiers), vignette and depth of field per tier; bloom follows the day cycle. */
export function Effects({ config }: { config: TierConfig }) {
  const bloom = useRef<BloomEffect>(null)

  useFrame(() => {
    if (bloom.current) bloom.current.intensity = garden.day.bloom
  })

  return (
    <EffectComposer multisampling={0}>
      {/* Library types the ref as the class, not the instance; cast around it. */}
      <Bloom ref={bloom as never} mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.2} radius={0.75} intensity={0.7} />
      <>{config.dof && <DepthOfField worldFocusDistance={8} worldFocusRange={7} bokehScale={2.2} />}</>
      <>{config.vignette && <Vignette offset={0.25} darkness={0.55} />}</>
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}
