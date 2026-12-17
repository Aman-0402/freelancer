// Website packages on /services. Frontend only, on free hosting; prices in rupees.

export interface Package {
  name: string
  price: number
  for: string
  /** Most pages in the plan. */
  pages: number
  /** The kind of pages those are. */
  pageList: string
  features: string[]
  days: number
  revisions: number
  /** Days of free bug fixes after delivery. */
  support: number
  best?: boolean
}

export const PACKAGES: Package[] = [
  {
    name: 'Starter',
    price: 5000,
    for: 'A shop or freelancer who needs to be found online.',
    pages: 3,
    pageList: 'Home, About, Contact',
    features: [
      'Hero banner with your offer',
      'Services or products section',
      'Photo gallery (up to 10 photos)',
      'Customer reviews section',
      'WhatsApp, call and email buttons',
      'Google Map and opening hours',
      'Social media links',
    ],
    days: 4,
    revisions: 2,
    support: 7,
  },
  {
    name: 'Basic',
    price: 9000,
    for: 'A small business with a few things to show.',
    pages: 6,
    pageList: 'Home, About, Services, Gallery, FAQ, Contact',
    features: [
      'Everything in Starter',
      'Photo gallery (up to 30 photos) with full-screen view',
      'Enquiry form that sends on WhatsApp',
      'Price list or rate card',
      'FAQ section',
      'Scroll animations',
      'Basic SEO for Google search',
    ],
    days: 6,
    revisions: 2,
    support: 15,
  },
  {
    name: 'Business',
    price: 15000,
    for: 'Clinics, coaching centres, restaurants and hotels.',
    pages: 10,
    pageList: 'Basic pages plus Team, Menu or Courses, Booking, Offers',
    features: [
      'Everything in Basic',
      'Menu, services or batch listings with filters',
      'Booking or order request sent on WhatsApp',
      'Cost estimate calculator',
      'Offer banner for festivals and sales',
      'Light and dark mode',
      'Full SEO: page titles, sitemap, business details for Google',
      'Visitor statistics setup',
    ],
    days: 10,
    revisions: 3,
    support: 15,
    best: true,
  },
  {
    name: 'Premium',
    price: 30000,
    for: 'A brand that wants to stand out.',
    pages: 20,
    pageList: 'Business pages plus Blog, product or project pages, Careers',
    features: [
      'Everything in Business',
      'Custom design made for your brand',
      '3D scenes or advanced animation',
      'Two languages',
      'Product catalogue with cart, order sent on WhatsApp',
      'Blog or news pages',
      'Installs on phones like an app',
      'Speed tuning and accessibility check',
    ],
    days: 18,
    revisions: 4,
    support: 30,
  },
]

export const EVERY_PLAN = [
  'Looks right on phone, tablet and computer',
  'Free hosting with HTTPS (the lock in the browser)',
  'Free web address such as yourname.netlify.app',
  'Fast loading, with compressed photos',
  'Your logo and brand colours',
  'Source code handed over to you',
]

export const PACKAGE_ADDONS = 'your own domain, login and admin panel, database, online payments'

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`

export const STARTING_PRICE = rupees(Math.min(...PACKAGES.map((p) => p.price)))

/** Shown under the name on the home page's first screen (also in vite.config.ts). */
export const HERO_OFFER = `Business websites from ${STARTING_PRICE}`

export interface Extra {
  name: string
  /** Starting price in rupees. */
  from: number
  unit: 'setup' | 'a month'
  for: string
  features: string[]
}

export const EXTRAS: Extra[] = [
  {
    name: 'WhatsApp automation',
    from: 7000,
    unit: 'setup',
    for: 'Answer customers even when you are busy.',
    features: [
      'Auto replies to common questions',
      'Menu, price list or catalogue in chat',
      'Order and booking confirmations',
      'Appointment and fee reminders',
      'Offers sent to customers who agreed to get them',
      'New enquiries saved to a Google Sheet',
    ],
  },
  {
    name: 'Business automation',
    from: 10000,
    unit: 'setup',
    for: 'Stop doing the same work by hand every day.',
    features: [
      'Website enquiries saved and followed up',
      'Bills and receipts made automatically',
      'Daily sales or enquiry report',
      'Excel and Google Sheets work automated',
      'Email replies and reminders',
      'AI chatbot trained on your business details',
    ],
  },
  {
    name: 'Digital marketing',
    from: 6000,
    unit: 'a month',
    for: 'Get found and get more enquiries.',
    features: [
      'Google Business Profile setup and updates',
      '12 social media posts a month',
      'Festival and offer creatives',
      'Local SEO for searches near you',
      'Google and Instagram ad management',
      'Monthly report in plain language',
    ],
  },
  {
    name: 'Care and add-ons',
    from: 1000,
    unit: 'a month',
    for: 'Keep the website fresh after launch.',
    features: [
      'Text, photo and price updates',
      'Backups and fixes',
      'Your own domain setup',
      'Logo design',
      'Content writing',
      'Business email setup',
    ],
  },
]

export const EXTRA_FEES = 'Ad budget, domain, WhatsApp message charges and paid tools are extra, paid by you.'
