# AGENTS.md — read this first

Map of Aman Raj's (Aman-0402) freelance portfolio: what exists, where it lives and the rules that keep it working. Read this file, then open only the files your task touches.

- **Live:** https://aman-0402.github.io/freelancer/
- **Readme:** `README.md` is public and short (pages, demo links, no build details). Keep it that way; build detail lives here.
- **Branch:** `feat/garden-hero`. It is also the default branch. Every push builds and deploys through `.github/workflows/pages.yml` (`npm ci` → `vitest` → `build:pages`).
- **Stack:** React 18, TypeScript, Vite 8, wouter (routing), three.js with @react-three/fiber, drei and postprocessing, simple-icons, vitest. No Tailwind and no CSS-in-JS: all styles live in one file, `src/styles/global.css`.

## House rules

1. **Commit and push after every change.** Use conventional commits (`feat:`, `fix:`, `perf:`, `style:`, `content:`, `chore:`) and no Co-Authored-By trailer.
2. **Content lives in `src/content/*.ts`.** Pages read from there. To change text or numbers, edit content, not components.
3. **Never write the email address literally.** Use `PROFILE.email`, because a privacy hook blocks the literal address.
4. **Paths for public files go through `asset('/images/…')`** (`src/asset.ts`). The site is served from `/freelancer/` on GitHub Pages.
5. **Phones get no 3D canvases.** `use3D()` (`src/scene/use3D.ts`) is true only at ≥760px with WebGL. Respect `prefers-reduced-motion` everywhere. Home's garden and word slide are the exception: on phones they start at the first touch or scroll (`useEngaged.ts`), with the garden still shown until then. Header canvases compile shaders first (`scene/Precompile.tsx`) before drawing.
6. **Format** with `npx prettier --no-semi --single-quote --print-width 140`.
7. **Above-the-fold titles render visible from the first paint.** Don't add `.reveal` or entrance animations to page `h1`s, because that hurts LCP.
8. **Every source file keeps its copyright notice.** The `/*! … */` block (an HTML comment in `index.html`) at the top of each ts, tsx, js, css and html file says all rights are reserved by Aman Raj (Aman-0402) and that code, design and text may not be copied or used to train or prompt AI. Put the same block at the top of every new file and never remove it. `LICENSE`, the README section, the `package.json` author and license fields and the banner that `recover.ts` puts on every built script go with it. Do not put quotes around the credit line in a data file that a test scans for strings.

## Commands

| Task | Command | Notes |
|---|---|---|
| Dev server | `npm run dev` | :5173. If a page goes blank with "does not provide an export", Vite cached a half-written file: `touch` the file or hard-reload. |
| Type check | `npm run check` | |
| Tests | `npx vitest run` | Run from **PowerShell**. Under Git Bash, vitest fails with "reading 'config'". |
| Build | `npm run build` | `build:pages` uses base `/freelancer/`. |
| Preview | `npx vite preview --port 4173 --strictPort` | Open routes **with a trailing slash** (`/about/`) to get the per-route HTML. |

## Routes → files

| Route | Page | Built from |
|---|---|---|
| `/` | `pages/Home.tsx` | Menu shows from the first screen. `Hero` (3D garden, name/role/offer/scroll caption, duplicated in `vite.config.ts`) → `NeedStatement` ("Need a Website?/Trainer?/Developer?" particle slide with a button and dots per word) → deck of `Intro` (HoloCard ID card), `HomeServices`, 4 live `ProjectCard`s, `CtaPanel` |
| `/work` | `pages/Work.tsx` | `WorkHero` (3D floating screens, `work/WorkScene.tsx`, a button to the finder), `DemoFinder` (search, kind-of-business chips and what-to-see chips, every match at once with a direct live link; details per project in `demoFinder.ts` `FINDER`, so a new live project needs an entry or a test fails), filters (`workFilters.ts`), `WorkCard` grid. Lists live projects only (`showcase`: client sites, then the twenty-six demos, then the rest), 7 first, then 6 more per Show more (`isWideCard` keeps rows full). Filter, count and scroll return after opening a project (`sessionStorage` `work-return`). |
| `/work/:slug` | `pages/ProjectDetail.tsx` | Case study: `ScrollTour` (pinned scroll through the full-page capture, `tour.ts`), `RealView` (desktop/mobile switch), `TechChips` |
| `/work/:slug/start` | `pages/ProjectStart.tsx` | Per-demo page for a client, five steps: whole demo (with a video space), budget and plan cards, feature tick-lists (`content/needs.ts`, logic `start.ts`), what to give and running costs with a short FAQ (`content/startpage.ts`), name and phone sent on WhatsApp. noindex |
| `/services` | `pages/Services.tsx` | `FloatHero` + `WhyWebsite` (our `VideoPlayer`; one video per client type from `content/video.ts` `VIDEOS`; hidden while empty) + `Packages` + `Extras` (price plans and add-on services, `content/packages.ts`; plans come first on purpose) + `TabExplorer` + `ProcessTimeline` + `CtaPanel`, data from `content/services.ts` |
| `/training` | `pages/Training.tsx` | Same pieces plus stats and a "trained at" marquee, data from `content/training.ts` |
| `/about` | `pages/About.tsx` | Portrait hero (no 3D, image never cropped), stat cards (`CountUp`), `Journey` (experience), skill cards, education and certifications, `CtaPanel` |
| `/videos` | `pages/Videos.tsx` | A card per entry in `content/video.ts` `VIDEOS`; "Coming soon" card while the list is empty |
| `/contact` | `pages/Contact.tsx` | `PlaneScene` (paper plane chasing the cursor), live IST clock (`localTime.ts`), `EnquiryForm` (questions per service from `content/enquiry.ts`, message built in `enquiry.ts`, sent by WhatsApp, `mailto.ts` or copy) |
| other | `pages/NotFound.tsx` | |

Every page except Home is `React.lazy` in `App.tsx`. Once the first page loads, `usePrefetchPages` fetches the others while the browser is idle.

## Shared building blocks

**`src/scene/` (reusable page pieces)**
- `FloatHero` and `FloatScene`: a full-screen title with 3D models (`models.tsx`: servers, browser, network, book, code, chart, cloud) floating around it. Clicking a model opens that tab.
- `TabExplorer`: tabs, panel and project showcase. Accessible (ARIA tablist, arrow keys), and `#id` deep links work through `useHashTab`.
- `ProcessTimeline`: a scroll-lit steps list (`ptl-*` classes). Logic is in `timeline.ts`, which has tests.
- `models.tsx`: the animated header models, in a glass-and-glow style:
  - SaaS: glass dashboard with live bars and orbiting tenant cubes.
  - Websites: a laptop whose UI layers lift off the screen.
  - AI: a glass orb with a pulsing core and electrons on rings.
  - Training: a book with a turning page that releases butterflies.
  - Code: neon `</>`. Data: growing bars. Cloud: a glass cloud raining data.
  - The glass is plain transparency, not transmission, because the canvas is see-through. `FloatScene` adds a built-in Lightformer environment so the glass has something to reflect (no downloads, so it is safe under the CSP).
- `PlaneScene`: the contact page's 3D paper plane.

**`src/components/`**
- `CrowdIntro`: white welcome screen on Home with a walking crowd (`intro/walk.ts`, `public/images/intro/peeps.png`, text in `content/intro.ts`). `public/intro.js` decides before first paint; shown on every load of Home (not on in-app navigation back to it); skipped with reduced motion. The Skiper UI credit must stay.
- `SplitTitle`: a letter-split gradient `h1` with a sheen. Visible at once; letters bounce on hover.
- `WorkCard` and `ProjectThumb` (in `ProjectCard.tsx`): show a small poster (`public/images/work/posters/<slug>.webp`). On a hover-capable screen the full-page capture loads on first hover, then scrolls.
- `Journey`: the experience section. A sticky left panel shows the current role (counter, period, org, clickable rail); role cards on the right light up in their own colours when centred.
- `FooterWord`: the footer name. Letters glow and lift toward the cursor; touch screens get a light wave instead.
- `Avatar`, `CountUp`, `CtaPanel`, `TechChips`/`TechPills` (logos via `techIcons.ts`), `BrowserFrame`, `CopyEmail`, `HoloCard`, `Nav`, `Footer`.

**Behaviour helpers in `src/`**
- `introDone.ts`: Home's 3D (garden and word slide) waits until the welcome screen closes. `scene/useOnScreen.ts`: header 3D stops drawing once scrolled past.
- `scroll.ts`: `useReveal` adds `.is-visible` to `.reveal` elements, including ones mounted later (MutationObserver).
- `spotlight.ts`: card glow and `.tilt` follow the cursor.
- `useDeck.ts` with `deck.ts`: Home sections stack like slides with snapping. Off on phones and with reduced motion.
- `slideSnap.ts`: garden → word-slide snapping.
- `theme.ts`: dark (default) or light, stored in localStorage `theme`.
- `usePageMeta.ts`: keeps title, description and canonical in sync on client-side navigation.

**3D garden (`src/garden/`)**
- `GardenCanvas` renders the scene: Sky, Moon, Clouds, Ground, `flowers/FlowerField` (instanced), Butterflies (steering in `steer.ts`), Pollen and Effects.
- `quality.ts` picks a device quality tier, and `dayCycle.ts` handles the light/dark palettes.
- `store.ts` holds per-frame shared state.

## Demo websites (separate repos)

Twenty-six sample sites, each its own repo under `Aman-0402`, live at `https://aman-0402.github.io/<Name>/`, deployed by Pages on push to `main`. Each has `README.md` (public: what it is, live link, pages), `Agent.md` (rules, map, progress) and `CLAUDE.md`.

| Demo | Business | Main page |
|---|---|---|
| Nikhaar | Salon | `services` |
| FitAkhada | Gym | `membership` |
| SafarSathi | Taxi | `rides` |
| Aashiyana | Real estate | `properties` |
| Rangrez | Boutique | `shop` |
| SwaadGhar (named "The Family Table") | Restaurant | `menu` |
| PadhaiPoint | Coaching | `batches` |
| AanganUtsav | Event decoration (hash routing) | halls, rooms, menu, plan |
| CareUHere | Clinic (English and Hindi, 3D clinic model) | services, doctors |
| Chhapai | Print shop | `products` |
| Kshan | Photo studio | `packages` |
| SaatPhere | Wedding planner | `plan` |
| Naksha | Interior design | `design` |
| Mithaas | Bakery | `cake` |
| Nagina | Jewellery (ray-traced stones, `src/jewel/`) | `design` |
| YumPizza | Pizza shop (3D builder, `src/pizza/`) | `pizza` |
| Ustaad | Car and bike service (3D lift and X-ray, `src/car/`) | `book` |
| Vishram | Hill homestay (3D cottage that follows the hour, `src/home3d/`) | `stay` |
| Kilkari | Preschool (3D toy blocks, classrooms and a day here, `src/home3d/`) | `classes` |
| Drishti | Opticians (3D glasses built from curves, prescription reader, `src/home3d/`) | `frames` |
| Lamha | Watch shop (3D watch with real-time hands, moment and engraved back, wrist fit, `src/home3d/`) | `watches` |
| Muskaan | Dental clinic (English and Hindi, tooth pain finder, 3D jaw with treatment views, `src/three/jaw.ts`) | `treatments`, `book` |
| Gati | Physiotherapy and rehab clinic (English and Hindi, a draggable goniometer for six joints, sixteen home exercises drawn by a pose engine as moving figures with a flat and a 3D view, a printable and WhatsApp exercise sheet, booking at the clinic or at home with a home-visit charge, a sample progress card, a registration section for Uttar Pradesh; no photos, `src/pose/`) | `exercises`, `book` |
| Rahat | Bone, joint and back clinic (English and Hindi, body pain finder, 3D spine with slipped disc, sciatica, posture and weak-bone views, `src/three/spine.ts`) | `treatments`, `book` |
| WheeloRide | Vehicle rental (drawn vehicles, search and filters, inquiry on WhatsApp, a working admin dashboard on browser-stored data in `src/api/mock/`, hash routes) | `vehicles`, `admin` |
| Arogya Medico (five repos: `ArogyaMedico` is the plan chooser, then one per plan, below) | Chemist following the UP pharmacy-website rule, in four separate looks, one per plan, each its own repo and site at `https://aman-0402.github.io/<Repo>/`: `ArogyaMedico-Starter` (₹5,000, 5 pages: home, medicines, licence and pharmacist, visit, printable counter notice with QR, small 3D bottle), `ArogyaMedico-Basic` (₹12,000, 12 pages: search and WhatsApp order, prescription, delivery, refill calculator, tips, questions), `ArogyaMedico-Business` (₹22,000, 19 pages plus a working dashboard at `#/admin` with charts, a phone preview and a how-it-works guide, login admin / arogya123, browser-stored data), `ArogyaMedico-Premium` (₹35,000+, 23 pages, three branches, PTR and PTC price table, generic finder, sign-in and tracking, lazy 3D pills, and a group dashboard at `#/dashboard`). English only, plain CSS per look, hash routes, no Tailwind. Every look has a "What this plan includes" page (`#/plan`); page lists come from `src/shared/sitemap.js`, which is a copy in each repo, so a plan change goes into all five. The old `/ArogyaMedico/starter/` style addresses forward to the new sites | plan chooser at `index`, then `ArogyaMedico-Starter`, `-Basic`, `-Business`, `-Premium` |

- **Stack (nine shared-layout sites):** React 19, TypeScript, Vite 8, Tailwind 4, Lenis, lazy three.js hero (desktop only). Pages: Home, main, About, Gallery, Contact, each its own HTML file.
- **Work page hero:** shows nine random screens per visit (`pickScreens` in `work/layout.ts`), so it stays calm; the grid below lists them all.
- **Work page entries:** `src/content/projects.ts` (`slug`, `preview.desktop`). Images: `public/images/work/<slug>-desktop.webp` and posters in `public/images/work/posters/<slug>.webp`. AanganUtsav poster is `aangan-utsav.webp`; its full-page image is `aanganutsav-desktop.webp`.
- **Refreshing screenshots:** capture from the live URLs with Puppeteer (scripts in the scratch folder), then commit only when asked.
- **Next demos:** none queued. Ask the owner for name choices before naming any new repo.
- **Rules for every demo:** keep `noindex`; no real business names, prices or photos; no invented reviews; no online payment; CC0 or public-domain photos only (credits in `PHOTOS.md`); content width at most 1550px (1450px for Mithaas, Naksha, Nagina, YumPizza, Ustaad, Vishram, Kilkari, Drishti, Lamha and new demos); very good at 390px with a menu button, not wrapping links; no sideways scroll 320 to 2560px; commit and push after every change, no co-author.
- **Test demos as a client opens them:** on a phone first, in Playwright WebKit (iPhone Safari's engine) and at 2x or 3x density, scrolling screen by screen (full-page captures leave scroll-reveals blank). Faults that Chrome at 1x never showed: a canvas sized without CSS size draws zoomed and off-centre; a card flip relying on `backface-visibility` shows mirrored text (also hide the face that is away); native dropdowns on dark themes need `color-scheme: dark`.

## SEO and performance (`vite.config.ts` plus `src/seo.ts`)

The `seoPages` plugin does the following at build time:

- **Head tags per route:** writes `route/index.html` for every route and every project with its own title, description, Open Graph tags, canonical URL and JSON-LD (Person, ProfessionalService with Vadodara geo, BreadcrumbList), plus a `<noscript>` summary.
- **Search and AI files:** emits `sitemap.xml`, `robots.txt`, `llms.txt` and a `404.html` that is noindex.
- **Preloads:** adds the main fonts, the route's own page code and, on Home, the 3D garden code at low priority.
- **Garden still:** Home's HTML contains a static garden picture (`public/images/garden/{dark|light}-{wide|tall}.webp`, tall when `max-aspect-ratio: 3/4`). It paints before any JS, and the live 3D fades in over it. If the garden's look changes, retake the stills with Puppeteer at 1600×900 and 430×932@2x in both themes, with `.hero::after` hidden.
- **Security policy:** a CSP `<meta>` in the build only. It allows `'self'` only, inline styles, `data:`/`blob:` images, `mailto:` form actions and, in a frame only, `https://aman-0402.github.io` (the live demos shown by `RealView`; without `frame-src` the frame was blocked and stayed blank). Adding a third-party script or font means updating `CSP` in `vite.config.ts`.
- **Share image:** `public/og-image.jpg` (68 KB).

## Content facts that must stay consistent

- **Stats** (`profile.ts` `STATS`): 2500+ students trained, 4.8/5 rating, 3+ years, 10+ products, 744 automated tests in one SaaS. The 744 also appears in `projects.ts`, so change both.
- **No CGPA anywhere.** No flower next to the "AR" logo.
- **Experience** lives in `profile.ts` `EXPERIENCE`, which has six roles; `Journey` colours cycle through six pairs.

## Light theme

- **Variables:** daylight values live in the `[data-theme='light']` block at the top of `global.css`.
- **Gradient overrides:** the "Light theme: gradients" block at the end of `global.css`. Night gradients are pastel and end in pale yellow, so in light mode each accent is deepened toward ink with `color-mix(… #1c0b3a 20–30%)`, and dark drop-shadows become soft white ones.
- **New gradient text** needs a matching light override there.

## Gotchas

- **Stat cards:** `.trn-stat > span` is the label. CountUp renders its own `<span>` inside `<strong>`, so never style `.trn-stat span`.
- **Gradient text with descenders** (`background-clip: text` on a letter `span`) needs padding below the glyph plus a matching negative margin, or the tail (the j) is cut off.
- **Timeline classes are `ptl-*`.** `.timeline` clashed with old About styles.
- **The work-card featured image** keeps 16/10 with `overflow: hidden`. Don't let a tall capture drive its height.
- **Puppeteer screenshots:** `clip` uses page coordinates, so add `scrollY`. Run screenshot scripts from the scratch folder, not the repo root, or the PNGs land in the repo. WebGL needs `--use-angle=swiftshader`, which is slow, so frames mid-animation are normal.

## Still waiting on the owner

- LinkedIn and LeetCode URLs.
- The ConsultME live URL.
- Copyright confirmation for the Veyra images.
- Consent for the NUSKAA video.
- Optional: a Google Search Console verification code, and a custom domain (which would allow real security headers and caching control).

## Connected repo: business (lead dashboard)

`Aman-0402/business` (live at https://aman-0402.github.io/business/) is the owner's lead dashboard. It sends these files to clients, so keep their names and addresses stable:

- `public/pdf/packages/<starter|basic|business|premium>-plan.pdf`: the four one-page Hindi and English plan sheets (the only PDFs sent now).
- `public/img/share/*.png`: WhatsApp share images (`plan-<tier>.png`, `all-plans.png`, `how-it-works.png`).
- `public/pdf/packages/<business>-website-plans.pdf` and `general-website-plans.pdf`: the long PDFs, kept online but no longer sent.
- Each demo's live address (`https://aman-0402.github.io/<Repo>/`) and `/freelancer/work/`.

The dashboard fetches these cross-origin, so they must stay public with CORS. A price or plan change goes in `src/content/packages.ts` here, then rerun the PDF and image scripts, then the dashboard's WhatsApp texts (`src/messages.js`, `src/plans.js` in the business repo) must be updated to match. The business repo's `Agent.md` says the same from its side.
## History (newest first)
- **Gati (2026-12-30):** twenty-sixth demo, a physiotherapy and rehab clinic in Lucknow, repo `Aman-0402/Gati`, live at `https://aman-0402.github.io/Gati/`. "Measured movement": graph paper, ink and one green (Anybody width-axis headings, Instrument Sans), resistance-band colours only as effort chips. A pose engine (`src/pose/engine.js`, tested) draws and animates a body from segment angles, which drives a draggable goniometer on Home (knee, shoulder forward and side, elbow, hip, neck, each against the typical adult range), sixteen home exercises as moving figures with a lazy 3D mannequin, a printable and WhatsApp exercise sheet, eleven kinds of care with sample prices and session packs, booking with therapist, clinic or home visit (extra charge, address), session and pain score, a sample progress card and an opening where a goniometer arm sweeps to 135 degrees. Therapists are shown without "Dr." and with a degree; registration numbers are samples. Lighthouse 100 for performance, accessibility and best practices on every page (SEO is below 100 on purpose: `noindex`). The Hindi was written by the assistant and needs a Hindi speaker's read. Its work screenshot and poster are `gati-desktop.webp` and `posters/gati.webp`; the plan PDF is `physiotherapy-clinic-website-plans.pdf`.
- **Arogya Medico split into five repos (2026-12-30):** each plan is now its own repository and site (`ArogyaMedico-Starter`, `-Basic`, `-Business`, `-Premium`, each at `https://aman-0402.github.io/<Repo>/` with its own Pages workflow, README, Agent.md and Lighthouse-checked build). `ArogyaMedico` stays as the plan chooser and forwards the old `/starter/`, `/basic/`, `/business/` and `/premium/` addresses. The Work page finder (`demoFinder.ts`) opens each plan on its own site. The Work card and case study still link to the chooser.
- **Plan page counts and Arogya upgrade (2026-12-30):** the four plans now say their page counts the way the owner sells them: Starter 5 pages, Basic 10 to 12, Business 15 or more with a working dashboard, Premium as many as needed with custom features and 3D (`packages.ts` `pagesLabel`, `pagesShort` and Hindi twins; `pages` is the smallest count and only keeps the plans in order). Build days went to 4, 8, 16 and 30. The Business line "Admin dashboard" became "A working dashboard" with charts and a phone view. All 30 PDFs, the four plan sheets and the six share images were remade; the Hindi lines for the dashboard and the share rows were written by the assistant and need a Hindi speaker's read. Arogya Medico was rebuilt to match (5, 12, 19 and 23 pages, dashboards on made-up data), its start page features, Work blurb, screenshot and poster were updated. The business repo's WhatsApp texts must follow (see its `Agent.md`).
- **Arogya Medico and UP rules for the medical demos (2026-12-30):** twenty-fifth demo, a chemist built to the UP FSDA rule that every retail pharmacy runs a public site showing its drug licence number, licence holder, premises address, the pharmacist's name, registration number and photo, and weekly-updated stock, with the site address at the billing counter (read from news reports, not the order itself, so a real client must have the wording checked). One repo, four looks, one per price plan (see the table). It sells and reserves on WhatsApp only: no online payment, no Schedule H1, X or narcotic items listed. Its work screenshot, poster, package PDF (`medical-store-website-plans.pdf`), start page needs, why-a-website points and three video scripts are in this repo. Same day the three clinic demos moved to a Lucknow sample address and got a registration section (council, clinic and doctor numbers, rate list, what we do not claim): Muskaan (About, `#registration`), Rahat (About) and CareUHere (Doctors). All numbers are marked sample. The Muskaan, Rahat and CareUHere work screenshots still show the old Bokaro address. Next in the owner's order: Gati (physiotherapy), Jeevan Jyoti (hospital), then Buniyaad (hardware).
- **Plan sheets, general PDF and share images (2026-12-30):** four one-page bilingual sheets `public/pdf/packages/<tier>-plan.pdf` (`planSheet` in `scripts/make-package-pdfs.ts`, Hindi lines in `HI_FEATURES`; made by the same `node scripts/make-package-pdfs.mjs plan-starter` etc.), one `general-website-plans.pdf` for any business, and six 1080 x 1350 WhatsApp images in `public/img/share/` (`scripts/shareImages.ts`, `node scripts/make-share-images.mjs`). Hindi was written by the assistant: have a Hindi speaker read it once.

- **Plan rebalance (2026-12-29):** Business was holding about 41% of all feature items and Premium only 18%, so Business went from ₹20,000 to ₹24,000 (then set to ₹22,000 the same day) and Premium got perks instead of moved features: 6 months of free support (others 2), 5 rounds of changes (Business 3), priority same-day replies and a free logo tidy-up with social banners (`packages.ts`; `supportMonths` 6, `revisions` 5). Budget chips, plan cards, the WhatsApp message, the FAQ and all PDFs read from `packages.ts`, so the price only changes there. The 24 PDFs were remade.
- **Package PDFs (2026-12-29):** every demo has one downloadable PDF with all four plans (`public/pdf/packages/<business>-website-plans.pdf`, 24 files, about 265 KB each), named by the kind of business (restaurant, clinic, salon, `CATEGORY` in `content/packagePdf.ts`), never by the demo's brand. Each opens with "Why a <business> needs a website" (four points per business, `content/whyWebsite.ts` `WHY_SITE`) and, after the table, "How these features help" (one plain paragraph per feature group, `GROUP_BENEFITS`, then a line for each main feature in it, `FEATURE_HELP` keyed by the feature's exact text; a test fails if a key no longer matches a feature, so edit `needs.ts` and `whyWebsite.ts` together); no figures or results are promised, and a test checks that. The first table compares only that demo's own features (a tick per plan, grouped, priced-separately items marked `quote`), then come what each plan adds, a full section per plan, add-ons, what to give, running costs, questions and the contact links (phone and WhatsApp, no email). The button `PackagePdfLink` sits on the start page (plans step) and on the case study. Rerun `node scripts/make-package-pdfs.mjs [slug]` (needs Chrome) after editing plans in `packages.ts`, features in `needs.ts` or `startpage.ts`; a test checks every demo has its file.
- **3D on the WheeloRide Work card (2026-12-29):** a project with `hero3d: true` (`projects.ts`) shows a live three.js turntable over its screenshot while the card is hovered (`components/Vehicle3D.tsx`, loaded lazily by `ProjectThumb`; code in `src/vehicles3d/`, copied from the WheeloRide repo, so keep the two in step). It cycles an SUV in metallic gold, a gunmetal sedan, a copper cruiser and a coach, and is torn down when the pointer leaves. Wide screens with a mouse only; phones and reduced motion keep the poster.
- **WheeloRide upgrade (2026-12-29):** the demo was made less plain: a road-driving opening (once per session), bigger type, art-led category tiles, a trip finder (people, days, trip type), a facts strip, a price-for-N-days box and richer drawn vehicles, plus a real three.js showroom on each vehicle page (wide screens only): cars, bikes and scooters reuse the Ustaad builder, a traveller van and a coach were added, nine paint colours, drag to turn. three.js is its own lazy chunk, phones keep the drawings. Its work screenshot, poster and blurb were retaken.
- **WheeloRide (2026-12-28):** twenty-fourth demo, a vehicle rental company, made from the frontend of the owner's earlier Wheelo project (React and Django; only the frontend was kept, the old repo is untouched and still has its `.env` committed, which the owner must rotate). Repo `Aman-0402/WheeloRide`, live at `https://aman-0402.github.io/WheeloRide/`. It runs with no server: a built-in data layer (`src/api/mock/`) answers every API call, so the admin dashboard (admin / wheelo123) really adds vehicles and changes inquiries, stored in the browser, with a reset button. Hash routes and a relative base so it works on Pages. Fixed on the way: a reset that removed all Tailwind spacing, reviews not showing, admin Settings crash, a category filter that did nothing. Vehicle pictures are drawn in code, no photos. It has its own start page, feature list, QR ideas and three video scripts like the other demos. Its work screenshot and poster are `wheeloride-desktop.webp` and `posters/wheeloride.webp`.
- **Hosted links in the scripts (2026-12-24):** every script (`docs/video-scripts.md` and all 48 PDFs) lists its public links, so a person or an AI tool can open the pages and build the video from them: the demo's start page (`https://aman-0402.github.io/freelancer/work/<slug>/start/`) and its live demo (`DEMO_REPO` and `scriptLinks()` in `content/videoScripts.ts`; the general video links the Work and Services pages), plus a short note for an AI tool (`AI_NOTE`, `AI_NOTE_HI`: use only what the pages show, no invented features or prices, no price talk). A test checks the links against `projects.ts` and `seo.ts`. A start page's `<noscript>` HTML (`startPageDetail` in `seo.ts`) now carries the live demo link and every feature by group, so a reader that does not run JavaScript sees them too. Links are public only, never localhost.
- **Hindi scripts and PDFs (2026-12-24):** every video script now also has a pure Hindi version in Devanagari for Hindi-speaking clients (`HINDI` in `content/videoScripts.ts` with the business named in Hindi, `SCRIPT_CLOSE_HINDI`; language ids are `en`, `hinglish`, `hindi`). Each is under 60 seconds with no price talk, tested (Devanagari, two parts, "शुरुआत में, हम आपके … बाद में हम …", "व्हाट्सएप", price-word ban). `docs/video-scripts.md` has a third section per script. The Hindi PDFs are in `pdf/hindi/video-script-<slug>-hindi.pdf` (24, one page each, Hindi labels and recording notes, `Nirmala UI` font); the English and Hinglish PDFs stay in `pdf/`. Same command makes both: `node --experimental-strip-types scripts/make-video-pdfs.mjs`.
- **Hinglish scripts and PDFs (2026-12-24):** every video script is written in English and in Hinglish (Hindi in English letters mixed with English words; Hinglish is the one most clients prefer; `HINGLISH` and `SCRIPT_CLOSE_HI` in `content/videoScripts.ts`), each under 60 seconds with no price talk, tested. `pdf/` holds one PDF per video (24: one per demo plus `video-script-general.pdf`), each one page with both languages and recording notes. Make them with `node --experimental-strip-types scripts/make-video-pdfs.mjs` (needs Chrome; set `CHROME` if it is not in the default path), and `docs/video-scripts.md` with `scripts/make-video-scripts.mjs`. Rerun both after editing a script.
- **Start page: budget, plans, video (2026-12-24):** step 2 asks the budget (chips cut at each plan's price in `budgets()`) and shows a card per plan (price, pages, days, rounds, support, what it adds in this demo, everything in the plan). Choosing a plan ticks what it includes (`ticksForPlan`; items priced separately stay unticked), and a card shows as chosen only while the ticks match it exactly (`matchingPlan`), otherwise it is the client's own mix. The page warns when the picks need a plan above the budget, says the price is negotiable, and the message carries budget, preferred plan and best time to call. A video space sits above the demo (`START_VIDEO` and `START_VIDEO_BY_SLUG` in `content/video.ts`; shows "coming soon" until set). `content/videoScripts.ts` holds a script of under 60 seconds for each demo and one for everybody: part 1 why a website matters, part 2 what we build (start, then later), no prices. `docs/video-scripts.md` is made from it with `node --experimental-strip-types scripts/make-video-scripts.mjs` and a test keeps them in step.
- **Copyright notice (2026-12-24):** every source file (ts, tsx, js, css, html) starts with a copyright and no-copying, no-AI-training notice (HTML: a comment after the charset line, so the encoding stays in the first 1024 bytes), plus a `LICENSE`, a README section, `package.json` author and `UNLICENSED`, a copyright meta tag, and a one-line banner on every built script through `recover.ts`. All 23 demo sites got the same. Comments and metadata only: the built output matches the earlier build once the notices are stripped.
- **Start a site like a demo (2026-12-24):** every demo has its own page `/work/<slug>/start` (`pages/ProjectStart.tsx`, logic and message in `src/start.ts`, per-demo lists in `content/needs.ts`, route placed before `/work/:slug` in `App.tsx`). A client sees the whole demo (`RealView`), ticks features in groups (frontend, backend and database, admin, integrations, QR codes, domain and hosting, SEO), reads what to give and the running costs, then sends name, phone (checked), picks and the plan that fits on WhatsApp (also email and copy; nothing stored). Each item names the cheapest plan that has it (`Tier`), items up to the demo's own plan start ticked, the page names the plan that fits, why, and what to untick to drop a plan, and says the price is negotiable. Online payments are marked `quote` (priced separately). QR group: common ones (site, social links, Google review, map, WhatsApp) plus per-business ones (`QR_EXTRAS`, e.g. table QR ordering). The pages are `noindex` and out of the sitemap (`PageMeta.noindex`); every demo's detail page links to its start page. Prices come from `packages.ts`, so change a plan there only.
- **New price plans (2026-12-24):** Starter ₹5,000, Basic ₹12,000, Business ₹20,000 (₹22,000 from 2026-12-29), Premium ₹35,000+ (`orMore`, shown with a plus by `priceLabel`). Starter is on free hosting; from Basic hosting is included for the first year, and the domain is bought in the client's name and paid by them (`HOSTING_NOTE`, `PACKAGE_ADDONS`). Business adds a backend and database, an admin dashboard and light 3D; Premium adds premium 3D, custom features and a bigger dashboard. Every plan has 2 months of free support after delivery (`supportMonths`, replaces the old `support` days). Plans quoted elsewhere: the enquiry form options and the welcome screen points both read `packages.ts`.
- **Nagina upgrade (2026-12-23):** a control bar under its 3D ring (light moods shop, day and diya, turn, turn by itself, closer, further, reset), a finder on Home that suggests three pieces from an occasion, look and budget, a facts band counted from the data, two made-up team badges and the address with Call and WhatsApp in the footer, and bigger type. Its work screenshot, poster and blurb were retaken.
- **Melodyn (2026-12-23):** a personal music app added to the Work page's Personal filter (tag `Personal app · Music player`, filter matches `Personal (site|app)`), its own repo `Aman-0402/melodyn` (live at `https://aman-0402.github.io/melodyn/`): installable PWA that plays songs the owner adds from the phone (kept in IndexedDB, none in the repo), spinning record, live audio bars, playlists, favorites, artists, albums, search, sleep timer, lock-screen controls, offline. Its work images are a four-screen collage of the live site (desktop) and the same four screens stacked (mobile), not a full-page capture. Same day it got a 3D turntable, cover flow, a big-screen layout, lyrics and an up-next queue, and its work images were retaken (a desktop screen with three phone screens, and four phone screens stacked). Listening rooms from its spec are not built (they need a server).
- **Lamha upgrade (2026-12-23):** a Lights off button on every 3D watch (the room goes dark and the lume on the dial and the hour and minute hands glows, so the diver shows what its blurb says), a control bar (turn, spin, closer, reset), a finder on Home that picks a watch from use, budget, look and wrist, a facts band counted from the data, two made-up team badges and the address in the footer. Its work screenshot, poster and blurb were retaken.
- **Demo 3D refresh (2026-12-23):** Muskaan's jaw was rebuilt with real tooth shapes, a lofted gum and studio light (the old teeth were plain cylinders). Drishti's home pair changed from a dark tortoiseshell square, which looked like an old person's frame, to a see-through lilac Bold round, with two new shapes and three candy finishes. FitAkhada's hero dumbbell became a 3D lifter doing hammer curls with a rep counter. All three work screenshots, posters and blurbs were retaken.
- **Drishti upgrade (2026-12-23):** the 3D stage got a control bar (turn left and right, turn by itself, closer, back, reset) and a softer studio backdrop, Home got a 20 second eye rest timer and a test-by-age guide, About got two made-up team badges, and the type, facts band and footer grew. The eye-chart loading page stayed. Its work screenshot, poster and blurb were retaken. Rahat's screenshot was retaken too, to show the redrawn body finder and spine chips.
- **Rahat (2026-12-23):** twenty-third demo, a bone, joint and back clinic (orthopedic doctor and physiotherapist) in sand and deep indigo with amber, Fraunces headings, English and Hindi: a body pain finder (eight places, six feelings, who to see, always the emergency line), a 3D spine (24 bones, discs, nerve cord, head and pelvis) with slipped disc, sciatica, poor posture and weak-bone views, eleven kinds of care with sample prices, booking and a question form on WhatsApp, a first-visit guide and an opening where a bent spine stands up. Pictures are drawn, with no photos. Built from Muskaan's code as its sister site (one site per specialty). Also this day: SafarSathi's phone menu button no longer shows beside the desktop links (an unlayered rule beat `md:hidden`), and Rangrez's 3D dyeing opening came back at the owner's request.
- **Muskaan (2026-12-23):** twenty-second demo, a dental clinic in white and coral, English and Hindi: a pain finder (tap the place and the feeling, get a likely cause, the next step and a WhatsApp message), a 3D jaw with cavity, filling, crown, braces and implant views, eleven treatments with sample prices, booking and a question form on WhatsApp, a first-visit guide and two sample dentists. Pictures are drawn, with no photos. Its sister demo for bone and joint care is Rahat; CareUHere stays the multi-specialty one.
- **PadhaiPoint upgrade (2026-12-22):** an instant chalk opening (books and cap drawn, chalk sums, the name; replaces the 3D intro), a facts strip, a "Where the learning happens" photo bento on Home and six public-domain study stand-in photos (instruments tin, lab cupboard, library, school grounds, smart classroom, old reading room). Its work screenshot, poster and blurb were retaken.
- **Rangrez upgrade (2026-12-22):** an instant drawn opening (a lehenga on a hanger dyed three times, zari lines and dots; it replaced the 3D dyeing intro, which came back on 2026-12-23 at the owner's request), bigger type, a "Cloth with a story" photo bento on Home and six Indian craft stand-in photos (looms, bandhani, woven borders). Its work screenshot, poster and blurb were retaken.
- **Aashiyana redesign (2026-12-22):** an instant drawn opening (a block, a house and a plot are drawn and their windows lit; replaces the 3D house intro), public-domain photos of homes and plots in India in place of European and American ones (two show open land in Bokaro Steel City), a facts strip and a kinds-of-home photo bento on Home. Its work screenshot, poster and blurb were retaken.
- **CareUHere redesign (2026-12-22):** an instant drawn opening (a pulse line, pulse, blood pressure and temperature, then the name; replaces the 3D intro), a facts strip on Home, bigger type and a header that fits at 320px in English and Hindi. Its work screenshot, poster and blurb were retaken. The full-page capture needs the clinic model drawn separately (the worker canvas goes blank when the page is captured at full height), so the tour was clipped from a live viewport and pasted in.
- **SaatPhere redesign (2026-12-22):** an instant CSS opening (a marigold garland round an arch, curtains parting on a couple, five diyas lit for the five functions; replaces the 3D garland intro), a facts strip under the hero, a photo bento on Home and Gallery and eight public-domain stand-in photos. Its work screenshot, poster and blurb were retaken.
- **Kshan redesign (2026-12-22):** an instant camera-shutter opening in CSS (focus pull on a wedding photo, flash, polaroid print with the name; replaces the 3D gimbal intro), a facts strip, a "Frames we love" photo bento, a polaroid fan in the hero on phones and three new CC0 wedding photos. Its work screenshot, poster and blurb were retaken.
- **Nikhaar, Ustaad and Yum Pizza upgrades (2026-12-22):** Nikhaar got an instant SVG opening (a woman made ready in four steps), a facts strip, a photo bento with six new stand-in photos and bigger type. Ustaad got fifteen vehicle shapes (Indian-market body types, generic drawings), nine colours, a black-roof switch and bigger SUVs. Yum Pizza's menu now has filters in a left panel and dishes on the right. Work screenshots, posters and blurbs for all three were retaken.
- **Stale entry reload (2026-12-22):** `recover.ts` (a build plugin) adds `recover.js` first on every page. If the entry script or a stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself. All 21 demos got the same plugin (Muskaan has it from the start).
- **Naksha redesign (2026-12-22):** an opening animation of a room being planned, built, painted and furnished (live SVG, replaces the video), bigger type and pill buttons, a facts strip, and a grid of CC0 stand-in room photos on Home, Gallery and About, with room cards led by a photo. Its work screenshot and poster were retaken.
- **Stale chunk reload (2026-12-22):** after a deploy, a browser holding the old HTML asked for page chunks that no longer existed (404) and the page stayed blank until a manual reload. `src/staleChunks.ts` (called in `main.tsx`) now reloads once, at most once a minute, on `vite:preloadError` or a failed dynamic import.
- **Mithaas menu redesign (2026-12-22):** 30 items with search by dish or ingredient, kind chips, an eggless filter and a dialog per dish (ingredients, allergens, photo or 3D picture, "goes well with"); eclair, cheesecake, banana bread and two drinks added with CC0 stand-in photos; all in the chocolate theme.
- **Yum Pizza menu upgrade (2026-12-22):** 28 dishes with search by dish or ingredient, kind filters, and a dialog per dish listing ingredients, allergens and spice; eight more house pizzas drawn in 3D; CC0 stand-in photos; its work screenshot and poster retaken.
- **Demo collection upgrade (2026-12-22):** Drishti got goggles, a sport shield, contact lenses, smart glasses and six new frame shapes, a Collection page and an eye-chart loading page. Lamha got diver, chronograph, digital and smart watches, a curb-chain strap, a Collection page and a watch-dial loading page. Both replaced Gallery and the opening film; their work screenshots and posters were retaken from the live sites.
- **Lamha (2026-12-22):** twenty-first demo, a watch shop in midnight blue, brass and ivory with Bodoni headings: a 3D watch built from curves whose hands keep real time (five cases, four metals, five dials, five straps, three movements), a builder with a live price and ready day, a set-a-moment page that holds the hands on a minute and turns the watch over to show the engraved back, a wrist fit drawing to scale with water and service guides, try-on booking and a 3D shop with a clock that keeps real time. Its pictures are drawn from its own models.
- **Drishti (2026-12-22):** twentieth demo, an opticians in bright paper, deep blue ink and lens-teal with serif headings that come into focus: a 3D pair of glasses built from curves (six shapes, six finishes, tap to fold), a builder with a live price and ready day, a prescription reader that suggests a lens index and draws lens thickness, eye test booking and a 3D shop. Its pictures are drawn from its own models.
- **Kilkari (2026-12-22):** nineteenth demo, a play-based preschool in toy-box colours (plum outlines, hard shadows, block yellow, tomato, pond blue, leaf green): wooden letter blocks on a rug with a train that poke when tapped, an age finder (ages counted on 31 July), four 3D classrooms by age, a fee calculator with hours, van, lunch and sibling discount sent on WhatsApp, a day here where children walk to each moment, a sample visit diary and an opening film. Its pictures are drawn from its own models, with no photos of children.
- **Vishram (2026-12-22):** eighteenth demo, a hill homestay in night teal and lamp amber: a floating 3D cottage and three rooms that follow the hour (sun, moon, stars, lamps, bonfire), a date calendar with taken nights, weekend and long-stay pricing, meals and extras sent on WhatsApp, a day-here timeline and an opening film of dusk settling. Its pictures are drawn from its own models.
- **Ustaad (2026-12-22):** seventeenth demo, a car and bike garage in graphite and safety yellow: 3D lift with X-ray that lights the parts a service touches, booking with slots, pickup and a ready time, a service reminder, dashboard-light guide and an opening film of a car driving onto the lift. Its pictures are drawn from its own models.
- **Yum Pizza (2026-12-22):** sixteenth demo, a pizza shop in tomato red and dough cream: 3D builder with half and half toppings, a slice with cheese pull, basket sent on WhatsApp, party planner and an opening film ending in a wood oven. Its pictures are drawn from its own models.
- **Nagina (2026-12-21):** fifteenth demo, a jewellery shop in plum velvet: 3D ring designer with ray-traced stones, a price split like a jeweller's estimate, ring size finder, old gold exchange and a shortlist sent on WhatsApp. Its pictures are drawn from its own models.
- **Demo phone headers (2026-12-21):** every demo now opens its pages from one menu button on phones (the nine shared-layout sites use `src/PhoneMenu.tsx` + `src/menu.css`). Two tables that ran off the screen now fit. AanganUtsav also has a second contributor (`pallavi15x`) with a `server/` API that GitHub Pages does not run: pull before editing it, and keep its forms opening WhatsApp first.
- **Speed (2026-12-20):** phones load Home's 3D only on first touch; Services, Training and Contact compile shaders in the background; the case-study address bar no longer fades (contrast).
- **Mithaas (2026-12-21):** fourteenth demo, a bakery in a chocolate theme: 3D cake designer with a slice that shows the layers, counter menu with a basket. Mithaas and Naksha got a phone menu panel and a price bar; new demos use 1450px content width.
- **Naksha (2026-12-21):** thirteenth demo, an interior design studio: three rooms restyled in 3D, before/after slider, price and timeline estimate. Plain CSS (no Tailwind).
- **SaatPhere (2026-12-20):** twelfth demo, a wedding planner: five functions in 3D, budget and day planner, garland intro. Its pictures are rendered from its own scenes.
- **Demo upgrade (2026-12-20):** all eleven demos improved (3D scenes and intros that fit each business, the cursor glow removed, clean outline text); screenshots and blurbs refreshed. SafarSathi's pinned scroll story is flattened for the full-page capture, or it leaves a blank stretch.
- **Demo sites:** now eleven (added Chhapai print shop and Kshan photo studio); design polish pass on all; screenshots refreshed; READMEs added.
- **Light theme:** calmer header wash; deeper gradients for accent words, stats, the experience counter and the footer name.
- **Header 3D models:** rebuilt as animated glass-and-glow objects.
- **Speed:**
  - Poster thumbnails, per-route preloads, idle page prefetch and the garden still in the HTML.
  - Titles visible at once; the security policy (CSP); a JPEG share image.
- **About:**
  - Pinned-chapter experience section; stat cards fixed and coloured; plain tinted certificate seals.
  - CGPA removed; uncropped large portrait (3D removed at the owner's request).
- **Footer:** an interactive glowing name; the flower removed from the logo.
- **Phone:** words above the particle shape on the "Need a…" slide; simple headers instead of 3D on every page.
- **SEO:** per-route pages, structured data, sitemap, `llms.txt`, aliases (Aman-0402, aman0402) and geo tags.
- **Work:** large premium cards.
- **Home:** a stacked slide deck; 4 shipped products.
- **Services, Training, About, Contact:** made interactive (float heroes, tabs, timelines, paper plane).
- **Earlier:** the 3D garden hero, the particle word slide, project case studies with scroll tours. See `git log`.
