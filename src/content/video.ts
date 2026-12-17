// The "why your business needs a website" video on /services.
// To publish it: put the file in public/videos/ and set `src` below, for example
// src: asset('/videos/why-website.mp4'), with `import { asset } from '../asset'`.
// While `src` is empty, visitors don't see the section (the dev server shows a placeholder).

export interface Video {
  src: string
  /** A still shown before playing (optional, but it saves loading the video). */
  poster: string
}

export const VIDEO: Video = { src: '', poster: '' }

export const WHY = {
  eyebrow: 'Watch first',
  heading: 'Why your business needs a website',
  points: [
    'Customers search on Google before they visit. Can they find you?',
    'A website shows your work, prices and location, day and night.',
    'One tap, and they message you on WhatsApp.',
  ],
  cta: 'See website plans',
}
