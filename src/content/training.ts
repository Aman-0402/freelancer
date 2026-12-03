// Training programs offered. Durations are suggestions; adjust to your real formats.

export interface Program {
  title: string
  audience: string
  topics: string[]
}

export const PROGRAMS: Program[] = [
  {
    title: 'Full Stack Development',
    audience: 'Students & junior developers',
    topics: ['HTML, CSS, JavaScript', 'React & state management', 'Django / Node.js APIs', 'Databases & deployment', 'Capstone project'],
  },
  {
    title: 'Generative AI for Developers',
    audience: 'Developers & tech teams',
    topics: ['Prompt & context engineering', 'LLM APIs (Claude, NVIDIA NIM)', 'Building AI features', 'Agentic AI tools', 'Responsible AI'],
  },
  {
    title: 'Python, Data Science & ML',
    audience: 'Students & analysts',
    topics: ['Python fundamentals', 'NumPy, Pandas, Matplotlib', 'Statistics', 'scikit-learn & TensorFlow', 'Model evaluation'],
  },
  {
    title: 'Cloud & Infrastructure',
    audience: 'Students & IT teams',
    topics: ['AWS essentials', 'Networking (Cisco)', 'Linux & servers', 'Security basics', 'Hands-on labs'],
  },
]

export const TRAINING_APPROACH = [
  { title: 'Design', text: 'Curriculum mapped to your goals, with labs and assessments for every module.' },
  { title: 'Deliver', text: 'Hands-on sessions — learners build real things, not just watch slides.' },
  { title: 'Mentor', text: 'Capstone projects guided from problem definition to deployment.' },
  { title: 'Measure', text: 'Assignments and practical evaluations, with clear progress feedback.' },
]
