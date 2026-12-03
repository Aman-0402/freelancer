# Garden Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a portfolio site with a dreamy, interactive 3D garden hero (sunflowers, roses, tulips, butterflies) and placeholder sections below.

**Architecture:** Vite + React + TypeScript single page. The hero is an HTML overlay on a lazy-loaded R3F canvas. Scene logic that can be pure (quality tiers, day cycle, flower placement) lives in plain TS modules with Vitest tests; rendering components consume them. Flowers are procedural instanced meshes sharing a wind shader chunk.

**Tech Stack:** Vite 6, React 18, TypeScript, three, @react-three/fiber 8, @react-three/drei 9, @react-three/postprocessing 2, Vitest, @fontsource fonts.

Spec: `docs/superpowers/specs/2026-12-03-garden-hero-design.md`

---

### Task 1: Scaffold

**Files:** `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `.gitignore`, `vercel.json`

- [ ] Create the files by hand (repo is not empty, so `npm create vite` would prompt).
- [ ] `npm install react@18 react-dom@18 three @react-three/fiber@8 @react-three/drei@9 @react-three/postprocessing@2 @fontsource/fraunces @fontsource/inter`
- [ ] `npm install -D vite @vitejs/plugin-react typescript @types/react@18 @types/react-dom@18 @types/three vitest`
- [ ] Run `npm run build`. Expected: build succeeds.
- [ ] Commit `chore: scaffold vite react app`.

### Task 2: Quality tiers (TDD)

**Files:** `src/garden/quality.ts`, `src/garden/quality.test.ts`

Interface:

```ts
export type Tier = 'high' | 'medium' | 'low'
export interface DeviceInfo { width: number; cores: number; touch: boolean; reducedMotion: boolean }
export interface TierConfig { flowers: number; butterflies: number; pollen: number; grass: number; dof: boolean; vignette: boolean; maxDpr: number }
export const TIERS: Record<Tier, TierConfig>
export function detectTier(info: DeviceInfo): Tier
export function stepDown(t: Tier): Tier
export function configFor(tier: Tier, reducedMotion: boolean): TierConfig // halves butterflies when reducedMotion
```

Tests:

```ts
expect(detectTier({ width: 1920, cores: 8, touch: false, reducedMotion: false })).toBe('high')
expect(detectTier({ width: 1366, cores: 4, touch: false, reducedMotion: false })).toBe('medium')
expect(detectTier({ width: 390, cores: 8, touch: true, reducedMotion: false })).toBe('low')
expect(stepDown('high')).toBe('medium'); expect(stepDown('low')).toBe('low')
expect(configFor('high', true).butterflies).toBe(6)
```

- [ ] Write tests, run `npx vitest run` → FAIL, implement, run → PASS, commit `feat: quality tiers`.

### Task 3: Day cycle (TDD)

**Files:** `src/garden/dayCycle.ts`, `src/garden/dayCycle.test.ts`

```ts
export const CYCLE_SECONDS = 180
export interface DayState { skyTop: string; skyBottom: string; light: string; lightIntensity: number; bloom: number }
export function sampleDayCycle(t: number): DayState // t in seconds, loops; 0 = golden hour, 90 = dusk
```

Tests: `sampleDayCycle(0)` equals `sampleDayCycle(180)`; `sampleDayCycle(90).lightIntensity < sampleDayCycle(0).lightIntensity`; `sampleDayCycle(90).bloom > sampleDayCycle(0).bloom`; output colors match `/^#[0-9a-f]{6}$/`.

- [ ] Test → FAIL → implement (cosine blend between GOLDEN and DUSK keyframes) → PASS → commit `feat: day cycle`.

### Task 4: Flower placement (TDD)

**Files:** `src/garden/placement.ts`, `src/garden/placement.test.ts`

```ts
export type Species = 'sunflower' | 'rose' | 'tulip'
export interface FlowerInstance { species: Species; x: number; z: number; scale: number; rotation: number; hue: number }
export function mulberry32(seed: number): () => number
export function placeFlowers(seed: number, total: number, radius: number, minSpacing: number): FlowerInstance[]
```

Tests: same seed → identical output; returns ≤ total and ≥ 0.8·total for total=300, radius=14; every pair ≥ minSpacing apart; all inside radius; all three species present; nothing inside the clear zone (|x| < 2.5 && z > 2) so the camera foreground stays open.

- [ ] Test → FAIL → implement (patch centers per species, rejection sampling with a spatial grid) → PASS → commit `feat: flower placement`.

### Task 5: Shaders + ground + sky

**Files:** `src/garden/shaders/wind.ts` (GLSL chunk string + `patchWind(material, uniforms)` using `onBeforeCompile`), `src/garden/Ground.tsx` (disc ground + instanced grass blades), `src/garden/Sky.tsx` (inverted sphere with gradient shader, colors from day cycle via shared store), `src/garden/store.ts` (mutable refs: `time`, `pointer3D`, `scatterAt`, `day`).

- [ ] Implement; verify `npm run build` passes; commit `feat: ground, sky, wind shader`.

### Task 6: Flowers

**Files:** `src/garden/flowers/geometry.ts` (petal, stem, disc geometry builders), `src/garden/flowers/FlowerField.tsx` (one `InstancedMesh` per species part; hover raycast; glow uniform per instance via instanceColor), `Sunflower`, `Rose`, `Tulip` part definitions inside `species.ts`.

- [ ] Implement; build passes; commit `feat: procedural instanced flowers with hover`.

### Task 7: Butterflies + pollen

**Files:** `src/garden/Butterflies.tsx` (instanced wings, flap in vertex shader, steering in `useFrame`), `src/garden/steer.ts` + `steer.test.ts` (pure `steer(pos, vel, target, maxSpeed, maxForce)`), `src/garden/Pollen.tsx` (Points, additive glow, bursts from store).

Steer test: velocity after a step points closer to target; speed never exceeds maxSpeed.

- [ ] TDD steer → implement components → build → commit `feat: butterflies and pollen`.

### Task 8: Camera, effects, canvas

**Files:** `src/garden/CameraRig.tsx`, `src/garden/Effects.tsx`, `src/garden/GardenCanvas.tsx` (Canvas, tier state, PerformanceMonitor stepping down, frameloop paused when offscreen/hidden, pointer → ground-plane projection, click → scatter).

- [ ] Implement; build; commit `feat: garden canvas, camera rig, effects`.

### Task 9: Site shell

**Files:** `src/sections/Hero.tsx` (gradient fallback, lazy canvas, WebGL check, HTML text), `Nav.tsx`, `Work.tsx`, `Services.tsx`, `About.tsx`, `Contact.tsx`, `src/styles/global.css`, `index.html` meta/OG.

- [ ] Implement; build; commit `feat: site shell with placeholder sections`.

### Task 10: Verify

- [ ] `npx vitest run` all pass; `npx tsc --noEmit` clean; `npm run build`; check gzip sizes against the budget; `npm audit`.
- [ ] Run dev server and check in the browser: render, hover, butterflies follow, parallax, day cycle, mobile width → low tier, reduced motion.
- [ ] Commit any fixes.
