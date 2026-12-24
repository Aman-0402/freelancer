// The questions the contact page asks, one set per service.
import { PACKAGES, priceLabel } from './packages'
import { PROGRAMS } from './training'

export interface Question {
  id: string
  /** Asked on the page. */
  ask: string
  /** Short label used in the message. */
  label: string
  /** Choices; without them the visitor types the answer. */
  options?: string[]
  /** Allow more than one choice. */
  many?: boolean
  placeholder?: string
}

export interface EnquiryService {
  id: string
  name: string
  questions: Question[]
}

const business: Question = {
  id: 'business',
  ask: 'What is your business or organisation?',
  label: 'Business',
  placeholder: 'e.g. dental clinic',
}

export const ENQUIRY_SERVICES: EnquiryService[] = [
  {
    id: 'website',
    name: 'Website',
    questions: [
      {
        id: 'plan',
        ask: 'Which plan suits you?',
        label: 'Plan',
        options: [...PACKAGES.map((p) => `${p.name} (${priceLabel(p)})`), 'Not sure, suggest one'],
      },
      business,
      {
        id: 'ready',
        ask: 'What do you already have?',
        label: 'Already have',
        options: ['Logo', 'Photos', 'Written content', 'Domain', 'An old website', 'Nothing yet'],
        many: true,
      },
    ],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp automation',
    questions: [
      {
        id: 'tasks',
        ask: 'What should WhatsApp do for you?',
        label: 'Needed',
        options: ['Auto replies', 'Catalogue or menu in chat', 'Orders or bookings', 'Reminders', 'Offers to customers'],
        many: true,
      },
      business,
      {
        id: 'volume',
        ask: 'How many messages do you get a day?',
        label: 'Messages a day',
        options: ['Under 20', '20 to 100', 'Over 100'],
      },
    ],
  },
  {
    id: 'automation',
    name: 'Business automation',
    questions: [
      {
        id: 'tasks',
        ask: 'Which work do you want automated?',
        label: 'Automate',
        options: ['Enquiry follow-up', 'Bills and receipts', 'Reports', 'Excel or Sheets work', 'Emails and reminders', 'AI chatbot'],
        many: true,
      },
      business,
      { id: 'now', ask: 'How do you do it today?', label: 'Today', placeholder: 'e.g. by hand in a notebook and Excel' },
    ],
  },
  {
    id: 'marketing',
    name: 'Digital marketing',
    questions: [
      {
        id: 'goal',
        ask: 'What do you want more of?',
        label: 'Goal',
        options: ['Calls and enquiries', 'Walk-in visitors', 'Online orders', 'Followers', 'Google ranking'],
        many: true,
      },
      business,
      {
        id: 'ads',
        ask: 'Monthly ad budget, paid to Google or Instagram?',
        label: 'Ad budget',
        options: ['No ads yet', 'Under ₹5,000', '₹5,000 to ₹15,000', 'Over ₹15,000'],
      },
    ],
  },
  {
    id: 'care',
    name: 'Care and add-ons',
    questions: [
      {
        id: 'need',
        ask: 'What do you need?',
        label: 'Needed',
        options: ['Website updates', 'Fixes and backups', 'Domain setup', 'Logo design', 'Content writing', 'Business email'],
        many: true,
      },
      { id: 'site', ask: 'Your website address, if you have one', label: 'Website', placeholder: 'e.g. yourname.in' },
    ],
  },
  {
    id: 'saas',
    name: 'SaaS or web app',
    questions: [
      {
        id: 'idea',
        ask: 'What should the product do?',
        label: 'Product',
        placeholder: 'e.g. fee and attendance system for coaching centres',
      },
      {
        id: 'stage',
        ask: 'Where are you now?',
        label: 'Stage',
        options: ['Just an idea', 'Have a design', 'Have a prototype', 'Already live'],
      },
      {
        id: 'needs',
        ask: 'What must it have?',
        label: 'Must have',
        options: ['Login and roles', 'Online payments', 'Admin dashboard', 'Mobile friendly', 'AI features'],
        many: true,
      },
    ],
  },
  {
    id: 'ai',
    name: 'AI integration',
    questions: [
      {
        id: 'feature',
        ask: 'Which AI feature do you want?',
        label: 'AI feature',
        options: ['Chatbot', 'Search over documents', 'Content generation', 'Workflow automation', 'Not sure yet'],
        many: true,
      },
      { id: 'product', ask: 'What will it be added to?', label: 'Added to', placeholder: 'e.g. our React web app' },
    ],
  },
  {
    id: 'training',
    name: 'Training',
    questions: [
      { id: 'who', ask: 'Who will learn?', label: 'Learners', options: ['College students', 'Company team', 'Just me'] },
      { id: 'topic', ask: 'Which topics?', label: 'Topics', options: PROGRAMS.map((p) => p.title), many: true },
      { id: 'size', ask: 'How many learners?', label: 'Group size', options: ['1 to 10', '11 to 50', '51 to 200', 'Over 200'] },
      { id: 'mode', ask: 'Online or on site?', label: 'Mode', options: ['Online', 'On site', 'Either'] },
    ],
  },
]

export const TIMELINES = ['As soon as possible', 'Within a month', '1–3 months', 'Just exploring']
