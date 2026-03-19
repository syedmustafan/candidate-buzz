export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Talent', href: '#talent' },
  { label: 'Stories', href: '#testimonials' },
] as const

export type Candidate = {
  id: string
  name: string
  role: string
  location: string
  skills: string[]
  experience: string
  matchScore: number
  availability: string
  avatarHue: number
}

export const featuredCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Jordan Ellis',
    role: 'Senior Product Designer',
    location: 'Austin, TX',
    skills: ['Design systems', 'Figma', 'UX research'],
    experience: '8+ yrs',
    matchScore: 96,
    availability: '2 weeks',
    avatarHue: 38,
  },
  {
    id: '2',
    name: 'Priya Nair',
    role: 'ML Engineer',
    location: 'Remote — EU',
    skills: ['PyTorch', 'MLOps', 'Python'],
    experience: '6 yrs',
    matchScore: 94,
    availability: 'Immediate',
    avatarHue: 42,
  },
  {
    id: '3',
    name: 'Marcus Webb',
    role: 'RevOps Lead',
    location: 'Chicago, IL',
    skills: ['Salesforce', 'HubSpot', 'Forecasting'],
    experience: '10+ yrs',
    matchScore: 91,
    availability: '4 weeks',
    avatarHue: 35,
  },
  {
    id: '4',
    name: 'Elena Vasquez',
    role: 'Head of People',
    location: 'New York, NY',
    skills: ['Comp strategy', 'L&D', 'Executive search'],
    experience: '12 yrs',
    matchScore: 98,
    availability: 'Negotiable',
    avatarHue: 48,
  },
]

export type Testimonial = {
  quote: string
  author: string
  title: string
  company: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Candidate Buzz cut our time-to-hire by 40% without sacrificing quality. The signal from their AI screening is eerily accurate.',
    author: 'Sarah Chen',
    title: 'VP Talent',
    company: 'Northline Labs',
  },
  {
    quote:
      'Finally a partner that treats employer brand as strategy, not a job post template. Our offer acceptance rate jumped in one quarter.',
    author: 'David Okonkwo',
    title: 'COO',
    company: 'Helix Commerce',
  },
  {
    quote:
      'The automation layer plugs into our ATS cleanly. Recruiters spend time on humans, not spreadsheets.',
    author: 'Rachel Morrison',
    title: 'Director of TA',
    company: 'Stride Health',
  },
]

export const services = [
  {
    title: 'Talent sourcing',
    description:
      'Precision outbound and passive pipeline building across tech, GTM, and leadership — with diversity-first playbooks.',
    icon: 'search' as const,
  },
  {
    title: 'AI screening',
    description:
      'Role-calibrated models score fit, culture add, and growth potential — reviewed by senior recruiters, not black boxes.',
    icon: 'sparkles' as const,
  },
  {
    title: 'Recruitment automation',
    description:
      'Orchestrated workflows from intake to offer: scheduling, nudges, and analytics that your team actually uses.',
    icon: 'workflow' as const,
  },
  {
    title: 'Employer branding',
    description:
      'Narrative, microsites, and candidate journeys that make your company impossible to ignore.',
    icon: 'palette' as const,
  },
]

export const steps = [
  {
    step: 1,
    title: 'Define the role',
    description:
      'We align on outcomes, stack, and culture signals — then calibrate our models to your bar.',
    icon: 'target' as const,
  },
  {
    step: 2,
    title: 'Source & engage',
    description:
      'Multi-channel outreach with human voice and AI scale. Every touchpoint feels bespoke.',
    icon: 'users' as const,
  },
  {
    step: 3,
    title: 'Screen & shortlist',
    description:
      'Structured interviews + AI-assisted scoring. You receive a ranked slate with rationale.',
    icon: 'clipboard-check' as const,
  },
  {
    step: 4,
    title: 'Close & onboard',
    description:
      'Offer strategy, reference design, and handoff kits so new hires ramp from day zero.',
    icon: 'rocket' as const,
  },
]
