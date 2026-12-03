export interface Service {
  icon: string
  title: string
  blurb: string
  includes: string[]
}

export const SERVICES: Service[] = [
  {
    icon: '◆',
    title: 'SaaS product development',
    blurb: 'From idea to launched product: multi-tenant platforms, dashboards, payments and the tests that keep them safe.',
    includes: ['Multi-tenant architecture & RBAC', 'Payments, invoices & subscriptions', 'Real-time features (WebSockets)', 'Automated testing & deployment'],
  },
  {
    icon: '✿',
    title: 'Websites & web apps',
    blurb: 'Fast, polished websites and React apps — from striking 3D landing pages to full marketplaces.',
    includes: ['React / Next.js front ends', 'Django & Node.js back ends', 'Interactive 3D with three.js', 'SEO, performance & accessibility'],
  },
  {
    icon: '✦',
    title: 'AI integration',
    blurb: 'Put LLMs to work in your product: assistants, automations and AI-powered features that actually ship.',
    includes: ['Claude API & NVIDIA NIM integration', 'Prompt & context engineering', 'Agentic workflows', 'ML models for prediction'],
  },
  {
    icon: '❖',
    title: 'Corporate & campus training',
    blurb: 'Hands-on programs in full stack, AI/ML and cloud — designed, delivered and assessed end to end.',
    includes: ['Curriculum & lab design', 'Full stack, Python, AI/ML, AWS', 'Capstone mentoring', 'Assessments & progress reports'],
  },
]
