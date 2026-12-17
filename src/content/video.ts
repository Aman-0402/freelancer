// The "why your business needs a website" videos on /services, one per kind of client.
// To publish one: put the file in public/videos/ and add an entry to VIDEOS, for example
//   { label: 'Clinics', src: asset('/videos/clinic.mp4'), poster: asset('/videos/clinic.webp') },
// with `import { asset } from '../asset'` at the top. With one entry there are no buttons;
// with more, visitors pick their kind of business. While the list is empty, /videos says
// "Coming soon" and the section on /services is hidden (the dev server shows a placeholder).

export interface Video {
  /** The kind of client it speaks to, shown on its button. */
  label: string
  src: string
  /** A still shown before playing (optional, but it saves loading the video). */
  poster?: string
  /** Points beside this video; the general ones below are used if left out. */
  points?: string[]
}

export const VIDEOS: Video[] = []

export const WHY = {
  eyebrow: 'Watch first',
  heading: 'Why your business needs a website',
  pick: 'What is your business?',
  points: [
    'Customers search on Google before they visit. Can they find you?',
    'A website shows your work, prices and location, day and night.',
    'One tap, and they message you on WhatsApp.',
  ],
  cta: 'See website plans',
}
