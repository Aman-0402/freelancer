import { asset } from '../asset'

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
      '744 automated tests across 7 apps covering RBAC, tenant isolation, analytics and commerce flows.',
    ],
    accent: ['#5b4bff', '#c24bff'],
    // certibyt.com sends X-Frame-Options: DENY, so it can't be framed: show captures instead.
    preview: { desktop: asset('/images/work/certibyt-desktop.webp'), mobile: asset('/images/work/certibyt-mobile.webp') },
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
    preview: { desktop: asset('/images/work/deepsetu-desktop.webp'), mobile: asset('/images/work/deepsetu-mobile.webp') },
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
    preview: { desktop: asset('/images/work/pyjourney-desktop.webp') },
  },  {
    slug: 'skillmaster',
    title: 'SkillMaster',
    tag: 'EdTech · Course marketplace',
    blurb: 'Sells live online and in-person classes: students pick a batch, pay by UPI and start learning.',
    live: 'https://learnsolution.dpdns.org/',
    stack: ['React', 'Tailwind CSS', 'Django', 'DRF', 'JWT', 'MySQL', 'Razorpay'],
    highlights: [
      'Course catalog by subject and format (online, offline, hybrid), with batches, seat limits and duplicate-enrollment protection.',
      'UPI payments where staff verify the transaction ID and screenshot; Razorpay checkout and webhook wired in, ready to switch on.',
      'Admin dashboard inside the app: courses, subjects and instructors, payment verification, revenue summary, leads, messages and an activity log.',
      'Assignments sent to the paid students of a course or batch, with due dates and files, shown under the navbar bell.',
    ],
    accent: ['#3b6cff', '#1e1b4b'],
    // learnsolution.dpdns.org blocks framing (X-Frame-Options: DENY), so show captures instead.
    preview: { desktop: asset('/images/work/skillmaster-desktop.webp'), mobile: asset('/images/work/skillmaster-mobile.webp') },
  },
  {
    slug: 'arx-infotech',
    title: 'ARX Infotech',
    tag: 'Business website · IT services',
    blurb: 'Rebuilt website for an IT services firm in a dark 3D style, with its services, blog and team run from a Django backend.',
    live: 'https://arxinfotech.in/',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'three.js', 'Django', 'DRF', 'MySQL'],
    highlights: [
      'Dark navy design with a 3D hero, a draggable sphere of tools, case studies and client reviews.',
      'React front end on a Django REST API: services, team, testimonials and blog come from the backend.',
      'Private admin dashboard to manage posts (including approving public submissions), team, reviews and enquiries.',
      'Self-hosted fonts, per-page SEO with a sitemap, and reduced motion respected.',
    ],
    accent: ['#2f6fed', '#8b5cf6'],
    // arxinfotech.in blocks framing (X-Frame-Options: DENY), so show captures instead.
    preview: { desktop: asset('/images/work/arx-desktop.webp'), mobile: asset('/images/work/arx-mobile.webp') },
  },  {
    slug: 'tekvora',
    title: 'TeKVora Infotech',
    tag: 'Business website · IT institute',
    blurb: 'Website for an IT training institute: courses, internships, certificate verification and a student login, in three languages.',
    live: 'https://tekvorainfotech.com/',
    stack: ['React', 'Vite', 'Supabase', 'JWT'],
    highlights: [
      'Courses, internships, faculty, services and college MOU pages, with enrolment and internship applications.',
      'Certificate verification: QR-coded digital certificates that employers can check on the site.',
      'Available in English, Hindi and Marathi.',
      'Student login backed by Supabase.',
    ],
    accent: ['#0ea5e9', '#4f46e5'],
    // tekvorainfotech.com allows framing, so the detail page embeds the real site.
    embed: true,
    preview: { desktop: asset('/images/work/tekvora-desktop.webp') },
  },  {
    slug: 'veyra',
    title: 'Veyra Leather',
    tag: 'E-commerce demo · Leather brand',
    blurb: 'Storefront for a premium leather brand, with a 3D bag you can turn and recolour before you buy.',
    live: 'https://veyraleather.netlify.app/',
    stack: ['React', 'Vite', 'three.js', 'React Three Fiber', 'Framer Motion', 'React Router', 'Netlify'],
    highlights: [
      'Live 3D product viewer: drag to turn the bag, tilt it with the pointer, switch leather colours.',
      'Full shopping path: collection by category and audience, product pages, wishlist, cart drawer and checkout.',
      'Search overlay, sign-in and account pages, a journal and a design-your-own satchel section.',
      'Scroll and reveal motion with Framer Motion; 3D and motion code split into their own chunks.',
    ],
    accent: ['#a0522d', '#d4a373'],
    // veyraleather.netlify.app sends X-Frame-Options: SAMEORIGIN, so show captures.
    preview: { desktop: asset('/images/work/veyra-desktop.webp'), mobile: asset('/images/work/veyra-mobile.webp') },
  },
  {
    slug: 'pizza-yum',
    title: 'Little Pizza Yum',
    tag: 'Restaurant website · Pizzeria',
    blurb: 'Bold, appetite-first website for a Kanpur pizzeria: menu, sizes and prices, cart and order flow.',
    live: 'https://yummpizza.netlify.app/',
    stack: ['React', 'Vite', 'Framer Motion', 'Netlify'],
    highlights: [
      '62 menu items across 15 categories, each with small, medium and large prices.',
      'Add to cart straight from the menu, with a floating cart button.',
      'Hero offer, story and contact sections with Framer Motion animation.',
      'Hero image preloaded and fonts set to swap, so the first screen shows fast.',
    ],
    accent: ['#ef4b24', '#ffb703'],
    // yummpizza.netlify.app allows framing, so the detail page embeds the real site.
    embed: true,
    preview: { desktop: asset('/images/work/pizza-desktop.webp') },
  },
  {
    slug: 'nuskaa',
    title: 'NUSKAA',
    tag: 'E-commerce · Hair care',
    blurb: 'Premium storefront for a herbal hair-care brand, with a gold 3D logo and the full shopping journey.',
    live: 'https://nuskaa.netlify.app/',
    stack: ['React', 'Vite', 'three.js', 'React Router', 'Vitest', 'Playwright', 'Netlify'],
    highlights: [
      'Home, shop, product pages with image zoom, bag, coupon and a demo checkout.',
      'The NUSKAA mark traced into 3D with three.js: tilt it, spin it, plus a once-per-session opening animation.',
      'Ingredients, reviews, FAQ and policy pages; enquiries open WhatsApp or email with the message written.',
      'Playwright QA on 18 routes at 9 widths, 91 journey checks and an accessibility scan, run in CI.',
    ],
    accent: ['#1f4d3a', '#c9a227'],
    // nuskaa.netlify.app sends X-Frame-Options: SAMEORIGIN, so show captures.
    preview: { desktop: asset('/images/work/nuskaa-desktop.webp'), mobile: asset('/images/work/nuskaa-mobile.webp') },
  },
  {
    slug: 'aangan-utsav',
    title: 'AanganUtsav',
    tag: 'Hotel website · Demo',
    blurb: 'Demo website for a marriage hall and hotel: venues, packages, a function cost estimate and enquiry on WhatsApp.',
    live: 'https://aman-0402.github.io/AanganUtsav/',
    github: 'https://github.com/Aman-0402/AanganUtsav',
    stack: ['React', 'TypeScript', 'three.js', 'React Three Fiber', 'Framer Motion', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    highlights: [
      'Three venues with capacity and starting rent, plus food plates, rooms and three function packages.',
      'Visitors pick function, guests and food to see a cost estimate before they call.',
      'One tap opens WhatsApp with the enquiry details already filled in.',
      'Built to show hotel and marriage hall owners what their own site can look like.',
    ],
    accent: ['#054449', '#f2a93b'],
    // GitHub Pages allows framing, so the detail page embeds the real site.
    embed: true,
    preview: { desktop: asset('/images/work/aanganutsav-desktop.webp') },
  },
  {
    slug: 'careuhere',
    title: 'CareUHere',
    tag: 'Clinic website · Demo',
    blurb: 'Demo website for a family clinic: services, doctors, opening hours and appointment booking on WhatsApp.',
    live: 'https://aman-0402.github.io/CareUHere/',
    github: 'https://github.com/Aman-0402/CareUHere',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    highlights: [
      'Pick a doctor and a date, and WhatsApp opens with the booking message written.',
      'Shows whether the clinic is open right now, with today’s hours.',
      'English and Hindi, with call, directions and save-to-contacts buttons.',
      'A fictional clinic, built to show what a real one can have.',
    ],
    accent: ['#0f766e', '#38bdf8'],
    embed: true,
    preview: { desktop: asset('/images/work/careuhere-desktop.webp') },
  },
  {
    slug: 'swaadghar',
    title: 'SwaadGhar',
    tag: 'Restaurant website · Demo',
    blurb: 'Demo website for a family restaurant: menu with prices, ordering and table booking on WhatsApp.',
    live: 'https://aman-0402.github.io/SwaadGhar/',
    github: 'https://github.com/Aman-0402/SwaadGhar',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    highlights: [
      'Menu grouped by course, with a veg-only switch.',
      'Add dishes to an order and send the whole list on WhatsApp.',
      'Table booking with name, people, date and time.',
      'No payments and nothing stored: the restaurant confirms in chat.',
    ],
    accent: ['#b91c1c', '#f59e0b'],
    embed: true,
    preview: { desktop: asset('/images/work/swaadghar-desktop.webp') },
  },
  {
    slug: 'padhaipoint',
    title: 'PadhaiPoint',
    tag: 'Coaching website · Demo',
    blurb: 'Demo website for a coaching centre: batch timings, results space and admission enquiry on WhatsApp.',
    live: 'https://aman-0402.github.io/PadhaiPoint/',
    github: 'https://github.com/Aman-0402/PadhaiPoint',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    highlights: [
      'Timetable and batch finder for school classes, JEE and NEET, and a computer course.',
      'Enquiry form that opens WhatsApp with the chosen batch and student name.',
      'Space for real student results, to be shown with their permission.',
      'Names, batches and address are placeholders for the owner to replace.',
    ],
    accent: ['#1d4ed8', '#facc15'],
    embed: true,
    preview: { desktop: asset('/images/work/padhaipoint-desktop.webp') },
  },
  {
    slug: 'nikhaar',
    title: 'Nikhaar',
    tag: 'Salon website · Demo',
    blurb: 'Demo website for a beauty salon: price list, running total and appointment booking on WhatsApp.',
    live: 'https://aman-0402.github.io/Nikhaar/',
    github: 'https://github.com/Aman-0402/Nikhaar',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    highlights: [
      'Pick services and see the total price and time before booking.',
      'Appointment request with date and time, sent on WhatsApp.',
      'Bridal packages with a one-tap enquiry for each.',
      'Sample name and prices. No payments and nothing stored.',
    ],
    accent: ['#6d2350', '#f2a9b4'],
    embed: true,
    preview: { desktop: asset('/images/work/nikhaar-desktop.webp') },
  },
  {
    slug: 'fitakhada',
    title: 'FitAkhada',
    tag: 'Gym website · Demo',
    blurb: 'Demo website for a gym: membership fee calculator, batch timings and free trial request on WhatsApp.',
    live: 'https://aman-0402.github.io/FitAkhada/',
    github: 'https://github.com/Aman-0402/FitAkhada',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    highlights: [
      'Fee calculator for four plans, with an optional personal trainer.',
      'Shows the cost per month and the saving on longer plans.',
      'Free trial form with goal and batch, sent on WhatsApp.',
      'Sample name, fees and timings. No online payment.',
    ],
    accent: ['#4d7c0f', '#c8f31d'],
    embed: true,
    preview: { desktop: asset('/images/work/fitakhada-desktop.webp') },
  },
  {
    slug: 'ai-world',
    title: 'AI in Business',
    tag: 'EdTech · Learning portal',
    blurb: 'Learning portal for an AI-in-business course: chapters, hands-on tasks, downloads and questions.',
    live: 'https://aman-0402.github.io/AI-World/',
    github: 'https://github.com/Aman-0402/AI-World',
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'GitHub Pages'],
    highlights: [
      'Chapters broken into tasks, each with the question, what to do, steps, files to download and what you learn.',
      'Quick links to AI tools like ChatGPT, Gemini and Claude, plus shared resources.',
      'Installs as an app on desktop or phone.',
      'Frontend only: all content ships with the app, so it runs free on GitHub Pages.',
    ],
    accent: ['#7c3aed', '#06b6d4'],
    // GitHub Pages allows framing, so the detail page embeds the real site.
    embed: true,
    preview: { desktop: asset('/images/work/aiworld-desktop.webp') },
  },
  {
    slug: 'stats',
    title: 'Statistics eBook',
    tag: 'EdTech · Course eBook',
    blurb: 'Interactive statistics course in 13 chapters, from data basics to prediction, with formulas and practice exams.',
    live: 'https://aman-0402.github.io/Stats/',
    github: 'https://github.com/Aman-0402/Stats',
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    highlights: [
      '13 chapters in phases: foundations, descriptive analysis, correlation and prediction.',
      'Formula sheet, practice questions, a practice exam and a quiz.',
      'Animated LED-style title screen that greets each student by name.',
      'Plain HTML, CSS and JavaScript: loads fast on any classroom machine.',
    ],
    accent: ['#14b8a6', '#0f766e'],
    embed: true,
    preview: { desktop: asset('/images/work/stats-desktop.webp') },
  },
  {
    slug: 'htmlcss',
    title: 'HTML & CSS eBook',
    tag: 'EdTech · Course eBook',
    blurb: 'Classroom eBook for HTML and CSS: lessons, live examples, quizzes and practice projects.',
    live: 'https://aman-0402.github.io/HTMLCSS/',
    github: 'https://github.com/Aman-0402/HTMLCSS',
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    highlights: [
      'Chapter-based lessons with subtopics, live examples and highlighted code.',
      'Multiple-choice quizzes with answers and explanations.',
      'Practice projects and a light / dark theme toggle.',
      'Works as a website, as offline course material or straight from a classroom folder.',
    ],
    accent: ['#e34f26', '#2965f1'],
    embed: true,
    preview: { desktop: asset('/images/work/htmlcss-desktop.webp') },
  },
  {
    slug: 'aman-ai',
    title: 'Aman.ai',
    tag: 'Personal site · Knowledge hub',
    blurb: 'Personal site with a knowledge hub of 26+ curated tools, a blog, eBooks, projects and services.',
    live: 'https://aman-0402.github.io/aman.ai/',
    github: 'https://github.com/Aman-0402/aman.ai',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Markdown', 'GitHub Pages'],
    highlights: [
      'Knowledge Hub: a curated directory of 26+ developer and AI tools.',
      'Blog written in Markdown with code highlighting, dates, categories and reading time.',
      'Filterable projects gallery, eBooks, services and contact pages.',
      'Animated network background and page motion with Framer Motion.',
    ],
    accent: ['#6366f1', '#22d3ee'],
    embed: true,
    preview: { desktop: asset('/images/work/amanai-desktop.webp') },
  },
  {
    slug: 'my-portfolio',
    title: 'Portfolio v1',
    tag: 'Personal site · Portfolio',
    blurb: 'Earlier portfolio in stark black and white: big serif type, a wireframe globe and the work up front.',
    live: 'https://aman-0402.github.io/My-Portfolio/',
    github: 'https://github.com/Aman-0402/My-Portfolio',
    stack: ['React', 'React Router', 'Create React App', 'GitHub Pages'],
    highlights: [
      'Editorial type: large serif headings with a rotating wireframe globe behind the intro.',
      'Tech words that cycle through what I use most days.',
      'Project list with tags, stacks and live or code links, plus a full archive of 27 projects.',
      'About, experience and contact sections with a light / dark switch.',
    ],
    accent: ['#8b5cf6', '#ec4899'],
    embed: true,
    preview: { desktop: asset('/images/work/myportfolio-desktop.webp') },
  },
  {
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
