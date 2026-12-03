// Placeholder services. Replace with your real offer.

export interface Service {
  title: string
  blurb: string
  includes: string[]
}

export const SERVICES: Service[] = [
  {
    title: 'Interactive 3D websites',
    blurb: 'Immersive landing pages and product showcases built with three.js.',
    includes: ['Custom 3D scenes', 'Scroll and cursor interactions', 'Mobile-friendly performance'],
  },
  {
    title: 'Web apps',
    blurb: 'Fast, accessible React apps from idea to launch.',
    includes: ['React + TypeScript', 'APIs and databases', 'Deployment and handover'],
  },
  {
    title: 'Design to code',
    blurb: 'Pixel-careful builds from your Figma designs, with motion that feels right.',
    includes: ['Responsive layouts', 'Micro-interactions', 'Accessibility checks'],
  },
]
