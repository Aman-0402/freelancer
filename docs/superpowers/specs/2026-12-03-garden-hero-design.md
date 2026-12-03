# Garden Hero — Design Spec

Date: 2026-12-03
Status: Approved

## Goal

A freelance portfolio site whose landing hero is a full-screen, interactive 3D garden of sunflowers, roses and tulips with butterflies, in a dreamy painterly style. Below the hero sit placeholder sections (Work, Services, About, Contact) that later ideas plug into.

## Decisions

| Topic | Decision |
|---|---|
| Garden role | Full-screen hero on the landing page; normal sections scroll below |
| Art style | Dreamy painterly: soft glow, bloom, pastel light, floating pollen |
| Interactions | Butterflies follow cursor; flowers react on hover; mouse parallax camera; wind + day cycle |
| Stack | Vite + React 18 + TypeScript, @react-three/fiber, @react-three/drei, @react-three/postprocessing |
| Scope | Garden hero + site shell with placeholder sections |
| Performance | Adaptive quality tiers |
| Hero text | Placeholder: "Your Name — Creative Developer" |
| Geometry | Procedural flowers built in code, drawn with `InstancedMesh`; no model files |

## Architecture

```
src/
  main.tsx, App.tsx
  sections/      Hero.tsx, Work.tsx, Services.tsx, About.tsx, Contact.tsx
  garden/
    GardenCanvas.tsx     R3F <Canvas>, lazy-loaded
    Ground.tsx           terrain + instanced grass (wind shader)
    flowers/             Sunflower.tsx, Rose.tsx, Tulip.tsx
    Butterflies.tsx      wing-flap shader + steering
    Pollen.tsx           floating glow particles
    Sky.tsx              gradient sky, day-cycle colors and light
    CameraRig.tsx        mouse parallax
    Effects.tsx          bloom, vignette, depth of field
    quality.ts           device tier detection → counts and effects
    dayCycle.ts          time → sky color, light color, bloom strength
    placement.ts         seeded flower positions on the ground
    shaders/             wind, petal, wing
  styles/
```

### Units

- **quality.ts**: pure function `detectTier(info) → 'high' | 'medium' | 'low'` plus a `TIERS` table of counts and effect flags. Unit-tested.
- **dayCycle.ts**: pure function `sampleDayCycle(t) → { sky, light, bloom }` over a 180-second loop (golden hour → dusk → golden hour). Unit-tested.
- **placement.ts**: pure seeded function `placeFlowers(seed, counts, bounds) → instances[]` with minimum spacing, and with each species clustered in patches. Unit-tested.
- **Flower components**: each takes `instances` and builds stem, leaves and petals as instanced meshes sharing the wind shader. The petal shader gives soft gradients and rim glow.
- **Butterflies**: each butterfly wanders between flower targets and steers toward the cursor's point on the ground plane when the cursor is near; a click scatters them for 2 s. Wings flap in the vertex shader.
- **Hover**: a raycast against the flower instances; the hit instance scales to 1.15, its glow increases and it emits a pollen burst. Eases back after 600 ms.
- **CameraRig**: lerps camera rotation ±5° toward the normalized mouse position. On touch devices it drifts slowly on its own; no gyro in v1.
- **Effects**: bloom on all tiers; vignette and depth of field on high only.

## Behavior

- Hero text is HTML layered over the canvas, so it is readable by SEO tools and screen readers.
- The canvas is lazy-loaded (`React.lazy`); a CSS gradient matching the sky shows until it is ready.
- Rendering pauses (`frameloop="demand"`/never) when the hero is off-screen (IntersectionObserver) or the tab is hidden.
- `prefers-reduced-motion`: no camera drift, butterflies at half count and half speed, slow wind, day cycle frozen at golden hour.
- If WebGL is unavailable, the gradient fallback stays and the site works normally.

## Quality tiers

| Tier | Flowers | Butterflies | Pollen | Effects | DPR |
|---|---|---|---|---|---|
| high | ~600 | 12 | 400 | bloom + vignette + DOF | up to 2 |
| medium | ~300 | 8 | 200 | bloom + vignette | up to 1.5 |
| low | ~120 | 5 | 80 | bloom | 1 |

The starting tier comes from screen width, `navigator.hardwareConcurrency` and touch capability. drei's `PerformanceMonitor` steps it down one tier if the frame rate stays low.

## Site shell

- Sticky minimal nav: Work, Services, About, Contact (anchor links).
- Placeholder sections with headings and short dummy text, styled in the same pastel palette.
- Self-hosted fonts via `@fontsource`.
- Meta tags, OG image placeholder, favicon.

## Testing

- Vitest unit tests for `quality.ts`, `dayCycle.ts` and `placement.ts`.
- `tsc --noEmit` and `vite build` must pass.
- Manual check in the browser: scene renders, all four interactions work, reduced motion works, the low tier is used at mobile width.

## Website checklist (applicable items)

- Performance budget: initial JS (without the 3D chunk) under ~150 KB gzip; 3D chunk under ~350 KB gzip; hero text visible before the 3D loads.
- Accessibility: reduced motion, HTML text, readable contrast over the scene.
- Mobile responsiveness via tiers and responsive layout.
- Self-hosted fonts.
- Security headers + CSP in `vercel.json`.
- `npm audit` before shipping.
- SEO basics: title, description, OG tags.
- Deferred: contact form validation and rate limiting (the form is a placeholder).

## Out of scope (v1)

Real project content, a working contact form, gyro camera, sound, other pages and routing, a CMS.
