// Website packages on /services. Frontend only, on free hosting; prices in rupees.

export interface Package {
  name: string
  price: number
  for: string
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
    features: ['1-page website', 'Works well on phones', 'WhatsApp and call buttons', 'Google Map'],
    days: 3,
    revisions: 1,
    support: 7,
  },
  {
    name: 'Basic',
    price: 9000,
    for: 'A small business with a few things to show.',
    features: ['Up to 3 pages', 'Everything in Starter', 'Photo gallery', 'Enquiry form that sends on WhatsApp'],
    days: 5,
    revisions: 2,
    support: 15,
  },
  {
    name: 'Business',
    price: 15000,
    for: 'Clinics, coaching centres, restaurants and hotels.',
    features: ['Up to 6 pages', 'Everything in Basic', 'Menu, services or batch listings', 'Basic SEO for Google search', 'Animations'],
    days: 8,
    revisions: 2,
    support: 15,
    best: true,
  },
  {
    name: 'Premium',
    price: 30000,
    for: 'A brand that wants to stand out.',
    features: ['Up to 10 pages', 'Everything in Business', 'Custom design with 3D or motion', 'Two languages', 'Speed and SEO tuning'],
    days: 15,
    revisions: 3,
    support: 30,
  },
]

export const PACKAGE_ADDONS = 'your own domain, login and admin panel, database, online payments'

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`

export const STARTING_PRICE = rupees(Math.min(...PACKAGES.map((p) => p.price)))
