// Placeholder projects. Replace with your real work.

export interface Project {
  slug: string
  title: string
  tag: string
  year: string
  blurb: string
  role: string
  stack: string[]
  problem: string
  solution: string
  result: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'project-one',
    title: 'Project One',
    tag: '3D · WebGL',
    year: '2026',
    blurb: 'A short line about the problem, what you built and the result.',
    role: 'Design & development',
    stack: ['React', 'three.js', 'GLSL'],
    problem: 'What the client needed and why it mattered.',
    solution: 'What you built, the key decisions, and the interesting technical bits.',
    result: 'The outcome: numbers, feedback, or what changed for the client.',
  },
  {
    slug: 'project-two',
    title: 'Project Two',
    tag: 'Web App · React',
    year: '2026',
    blurb: 'A short line about the problem, what you built and the result.',
    role: 'Full-stack development',
    stack: ['React', 'TypeScript', 'Node.js'],
    problem: 'What the client needed and why it mattered.',
    solution: 'What you built, the key decisions, and the interesting technical bits.',
    result: 'The outcome: numbers, feedback, or what changed for the client.',
  },
  {
    slug: 'project-three',
    title: 'Project Three',
    tag: 'Landing Page',
    year: '2025',
    blurb: 'A short line about the problem, what you built and the result.',
    role: 'Development',
    stack: ['React', 'Framer Motion'],
    problem: 'What the client needed and why it mattered.',
    solution: 'What you built, the key decisions, and the interesting technical bits.',
    result: 'The outcome: numbers, feedback, or what changed for the client.',
  },
]

export function findProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
