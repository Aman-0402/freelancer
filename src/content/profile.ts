import { asset } from '../asset'

// Personal details, from the resume. Edit here; every page reads from this file.

export const PROFILE = {
  name: 'Aman Raj',
  initials: 'AR',
  title: 'Full-Stack Developer & AI Trainer',
  headline: 'I build SaaS products — and train the developers who build them.',
  summary:
    'Full-stack developer and IT trainer with 3+ years across industry and training. I design and ship multi-tenant SaaS platforms, marketplaces and real-time systems with Django, React and Generative AI — and I’ve trained 2500+ students across leading universities, with an overall training rating of 4.8/5.',
  location: 'Vadodara, Gujarat, India',
  email: 'think.like.ai.aman@gmail.com',
  phone: {
    display: '+91 98521 04967',
    tel: '+919852104967',
    whatsapp: 'https://wa.me/919852104967',
  },
  photo: asset('/images/aman.webp'),
  links: {
    github: 'https://github.com/Aman-0402',
    // Add your profile URLs here; empty links are hidden.
    linkedin: '',
    leetcode: '',
  },
}

export const STATS = [
  { value: '2500+', label: 'students trained' },
  { value: '4.8/5', label: 'overall training rating' },
  { value: '3+', label: 'years in industry & training' },
  { value: '10+', label: 'full-stack products shipped' },
  { value: '186', label: 'automated tests in one SaaS' },
]

export interface Role {
  title: string
  org: string
  place?: string
  period: string
  points: string[]
}

export const EXPERIENCE: Role[] = [
  {
    title: 'AI Trainer',
    org: 'CodedevH',
    place: 'Allenhouse Institute of Technology & Business School',
    period: 'Aug 2026 – Present',
    points: [
      'Deliver practical, applied AI training covering modern concepts and tools.',
      'Develop and train AI models, turning model-building workflows into structured learning material.',
    ],
  },
  {
    title: 'Sr. IT Trainer',
    org: 'Ethnotech Academic Solutions',
    place: 'Parul University, Vadodara',
    period: 'Jul 2025 – Jun 2026',
    points: [
      'Designed and delivered programs in HTML/CSS, JavaScript, Python, Django, Flask, Statistics, AWS and Cisco networking for 2000+ students.',
      'Built a Generative AI module: prompt engineering, context engineering and API-based AI systems.',
      'Ran hands-on labs and mentored capstone projects from problem definition to deployment.',
    ],
  },
  {
    title: 'Technical Trainer',
    org: 'Anuratech Solutions',
    place: 'Parul University, Vadodara',
    period: 'Apr 2025 – Jun 2025',
    points: [
      'Designed, deployed and maintained IT infrastructure for academic and training platforms.',
      'Kept digital learning systems available, secure and fast across departments.',
    ],
  },
  {
    title: 'Machine Learning Trainer',
    org: 'Databits Technologia',
    period: 'Aug 2024 – Mar 2025',
    points: [
      'Developed and deployed ML models for predictive analytics.',
      'Built automated training pipelines with Python, TensorFlow and scikit-learn.',
    ],
  },
  {
    title: 'Technical Trainer — Python Full Stack',
    org: 'Malla Reddy College',
    place: 'Hyderabad',
    period: 'May 2024 – Jul 2024',
    points: ['Taught Python full stack with hands-on exercises, mini-projects and practical assessments.'],
  },
  {
    title: 'Full Stack Intern',
    org: 'ARX Infotech',
    period: 'Aug 2023 – Feb 2024',
    points: ['Built and shipped Django + DRF applications with REST APIs, responsive front ends and MySQL.'],
  },
]

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Zustand', 'Framer Motion', 'three.js'] },
  { group: 'Backend', items: ['Django', 'Django REST Framework', 'Django Channels', 'Node.js', 'Express', 'Flask', 'Celery'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma'] },
  { group: 'AI & ML', items: ['LLM integration (Claude API, NVIDIA NIM)', 'Prompt & context engineering', 'Agentic AI tools', 'scikit-learn', 'TensorFlow', 'Pandas'] },
  { group: 'Cloud & tools', items: ['AWS', 'Git & GitHub', 'Postman', 'cPanel', 'Jupyter'] },
  { group: 'Training', items: ['Curriculum design', 'Instructional design', 'Assessment design', 'Lab management', 'Mentorship', 'Public speaking'] },
]

export const EDUCATION = [
  { degree: 'B.Tech, Computer Science & Engineering', school: 'Sambalpur University Institute of Information Technology, Odisha', detail: 'CGPA 7.86/10' },
]

export const CERTIFICATIONS = [
  'AWS Certified Data Engineer — Amazon Web Services',
  'Oracle Agentic AI Certified',
  'Python for Data Science — IBM',
  'Statistics for Data Science — IBM',
  'HTML, CSS & JavaScript — Pearson',
  'Machine Learning with Python A–Z — Udemy',
]

/** Places Aman has trained or worked (text only, no logos). */
export const TRAINED_AT = [
  'Parul University',
  'Allenhouse Institute of Technology',
  'Malla Reddy College',
  'Ethnotech Academic Solutions',
  'Databits Technologia',
]
