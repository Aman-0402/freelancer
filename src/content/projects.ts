// Projects from the resume. Live/GitHub links are optional.

export interface Project {
  slug: string
  title: string
  tag: string
  blurb: string
  live?: string
  github?: string
  stack: string[]
  highlights: string[]
  /** Accent gradient for the card thumbnail. */
  accent: [string, string]
  /** Full-page captures of the live site, shown in a browser frame ("real view"). */
  preview?: { desktop: string; mobile?: string }
  /**
   * True only if the live site allows being framed (no X-Frame-Options: DENY and no
   * restrictive frame-ancestors). Then the detail page embeds the real site in an iframe.
   */
  embed?: boolean
}

export const PROJECTS: Project[] = [
  {
    slug: 'certibyt',
    title: 'Certibyt',
    tag: 'SaaS · Multi-tenant',
    blurb: 'Enterprise multi-tenant examination and certification platform with proctored exams.',
    live: 'https://certibyt.com',
    github: 'https://github.com/Aman-0402/CertiVerse',
    stack: ['Django', 'React', 'Redux Toolkit', 'MariaDB', 'ReportLab', 'JWT', 'Framer Motion'],
    highlights: [
      'Super Admin, Org Admin and Candidate portals with complete tenant isolation.',
      'Proctored exam engine: tab-switch detection, webcam presence monitoring and per-attempt question shuffling.',
      'Voucher commerce, PDF certificate generation and public certificate verification without login.',
      '186 automated tests across 7 apps covering RBAC, tenant isolation, analytics and commerce flows.',
    ],
    accent: ['#5b4bff', '#c24bff'],
    // certibyt.com sends X-Frame-Options: DENY, so it can't be framed: show captures instead.
    preview: { desktop: '/images/work/certibyt-desktop.webp', mobile: '/images/work/certibyt-mobile.webp' },
  },
  {
    slug: 'deepsetu',
    title: 'DeepSetu AI',
    tag: 'EdTech · Training platform',
    blurb: 'Platform for a training company: programs for students and colleges, and expert trainers matched to institutes.',
    live: 'https://deepsetuai.in',
    stack: ['React', 'TypeScript', 'Django', 'DRF', 'MySQL', 'Tailwind CSS', 'three.js', 'i18next'],
    highlights: [
      'Public site in English and Hindi, with SEO metadata and a generated sitemap.',
      'Staff and trainer dashboard: trainer onboarding pipeline, blog editor and an MoU tracker for college collaborations.',
      'Courses with enrolment and progress tracking, plus an exam host: question bank, timed exams, automatic grading and CSV export.',
      'React 19 + TypeScript front end on a Django REST API and admin with MySQL, served behind a strict Content Security Policy.',
    ],
    accent: ['#2b5cff', '#7c3aed'],
    // deepsetuai.in blocks framing (frame-ancestors 'none'), so show captures instead.
    preview: { desktop: '/images/work/deepsetu-desktop.webp', mobile: '/images/work/deepsetu-mobile.webp' },
  },  {
    slug: 'pyjourney',
    title: 'PyJourney',
    tag: 'EdTech · Interactive course',
    blurb: 'A 29-session Python course that runs in the browser, from your first print() to a finished data project.',
    live: 'https://aman-0402.github.io/pythonSkill/',
    github: 'https://github.com/Aman-0402/pythonSkill',
    stack: ['React', 'TypeScript', 'three.js', 'Pyodide', 'Vite', 'GitHub Pages'],
    highlights: [
      '29 sessions: Python basics, functions and files, then NumPy, Pandas, Matplotlib, Seaborn and capstone projects.',
      'Code examples run right in the page with Pyodide (Python on WebAssembly), so learners need nothing installed.',
      'Pen and whiteboard overlay (pen, shapes, arrows, text) for explaining dry runs live in class.',
      'Reading progress saved per lesson, sessions unlocked as the class moves on, plus PDF notes and quiz banks.',
    ],
    accent: ['#22c55e', '#1e3a8a'],
    // GitHub Pages allows framing, so the detail page embeds the real site.
    embed: true,
    preview: { desktop: '/images/work/pyjourney-desktop.webp' },
  },  {
    slug: 'consultme',
    title: 'ConsultME',
    tag: 'Marketplace · Real-time',
    blurb: 'Consultancy marketplace with real-time chat, session booking and escrow payments.',
    // consultmee.in did not resolve (Dec 2026); add the live URL back once it's up.
    github: 'https://github.com/Aman-0402/ConsultME',
    stack: ['Django', 'DRF', 'React', 'Redis', 'Celery', 'Django Channels', 'MySQL', 'JWT'],
    highlights: [
      'Multi-role marketplace (Client, Freelancer, Consultant, Admin) with JWT auth and role-based dashboards.',
      'Real-time WebSocket chat via Django Channels + Redis, with booking cards auto-posted on payment.',
      'Escrow payments with platform fee, GST and convenience fee — funds locked on booking, released on completion.',
      'Reschedule requests, a signal-driven notification engine and Celery background tasks.',
    ],
    accent: ['#ff6a88', '#ff9a56'],
  },
  {
    slug: 'classpulse',
    title: 'ClassPulse',
    tag: 'EdTech · Real-time',
    blurb: 'Smart QR-based attendance where the code rotates every 15 seconds, so screenshots go stale.',
    github: 'https://github.com/Aman-0402/ClassPulse',
    stack: ['React', 'Bootstrap 5', 'Django', 'DRF', 'Django Channels', 'MySQL'],
    highlights: [
      'Auto-rotating QR codes; every scan is validated server-side (session, token, expiry, duplicates).',
      'Live teacher dashboard pushed over WebSockets with real-time scan counts and student status.',
      'Suspicious-activity detection: duplicate scans, expired-QR attempts and new-device logins.',
      'Attendance history, percentages and analytics with XLSX/CSV/PDF export.',
    ],
    accent: ['#20c997', '#3b82f6'],
  },
  {
    slug: 'urbanease',
    title: 'UrbanEase',
    tag: 'Marketplace · Geolocation',
    blurb: 'Hyperlocal service marketplace matching customers with nearby service professionals.',
    github: 'https://github.com/Aman-0402/UrbanEase',
    stack: ['Django', 'DRF', 'React', 'MySQL', 'JWT', 'Zustand', 'Framer Motion'],
    highlights: [
      'Provider discovery by proximity using browser geolocation and the Haversine formula.',
      'Full booking lifecycle (pending → confirmed → in progress → completed/cancelled) with an audit-log timeline.',
      'Payment flow structured for Razorpay, provider earnings analytics and real-time notifications.',
      'Role dashboards for Customer, Provider and Admin with revenue charts and session countdowns.',
    ],
    accent: ['#f59e0b', '#ef4444'],
  },
]

export function findProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
