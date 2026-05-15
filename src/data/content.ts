// ─── Types ────────────────────────────────────────────────────

export type StatItem =
  | { type: 'counter'; value: number; prefix?: string; suffix?: string; label: string }
  | { type: 'text'; display: string; label: string }

export type ExperienceItem = {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
  stats: StatItem[]
}

export type SkillCategory = {
  category: string
  items: string[]
  variant: 'primary' | 'secondary'
}

export type ContactItem = {
  display: string
  href: string
  label: string
}

// ─── Personal ─────────────────────────────────────────────────

export const personal = {
  name: 'Tariq Al Nabhani',
  title: 'Backend Engineer // Automation & Cloud',
  tagline: 'Building systems that scale. Automating what others accept as manual.',
  email: 'tariqnabhani@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/tariq-al-nabhani',
  githubUrl: 'https://github.com/ryujintq',
}

// ─── Nav ──────────────────────────────────────────────────────

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

// ─── About ────────────────────────────────────────────────────

export const about = {
  bio: 'Full Stack Developer and Automation Engineer with 5+ years in fintech. Built automation systems that eliminated 7,000+ hours of manual work annually and cut a 9-week release cycle to 2 weeks — £200k+ in savings per year. Specialise in TypeScript/Node.js backends, GCP infrastructure, and end-to-end workflow automation. Currently building with LLMs.',
  highlights: ['TypeScript/Node.js', 'GCP', 'LLMs'],
  amberHighlights: ['5+ years', '7,000+ hours', '£200k+'],
}

// ─── Experience ───────────────────────────────────────────────

export const experience: ExperienceItem[] = [
  {
    company: 'Ebury',
    role: 'Automation Engineer',
    period: 'Aug 2022 – Present',
    location: 'Malaga, Spain',
    bullets: [
      'Designed and deployed automation solutions saving 7,000+ hours of manual labour per year, equivalent to ~£200,000 in annual cost savings across multiple departments.',
      'Reduced time-to-release for legal Terms & Conditions updates from 9 weeks to 2 weeks through end-to-end workflow automation.',
      'Built scalable backend services across GCP and AWS, choosing event-driven architecture (Pub/Sub, SQS) to decouple processing from ingestion and guarantee retry durability across 10+ integrated third-party systems. Infrastructure managed as code via Terraform.',
      'Mentored new team joiners through onboarding, guiding them on internal systems, architecture patterns, and best practices — helping them become productive contributors faster.',
    ],
    stats: [
      { type: 'counter', value: 7000, suffix: '+', label: 'hrs saved / yr' },
      { type: 'counter', value: 200, prefix: '~£', suffix: 'k', label: 'annual cost savings' },
      { type: 'text', display: '9 → 2 wks', label: 'time-to-release' },
    ],
  },
  {
    company: 'Freelance',
    role: 'Full Stack Developer',
    period: 'Mar 2021 – Aug 2022',
    location: 'Remote',
    bullets: [
      'Delivered an interactive colour showcase for Jotun (global paint manufacturer) to support a brand launch event — scoped, built, and deployed end-to-end within a fixed deadline.',
      'Owned full project lifecycles for multiple clients, from requirements and architecture through to production deployment.',
      'Built full-stack applications using Node.js, React, MongoDB, and REST APIs, working directly with clients to turn requirements into working software.',
    ],
    stats: [],
  },
  {
    company: 'Blue Monocle Software',
    role: 'Full Stack Developer',
    period: 'Apr 2020 – Jan 2021',
    location: 'Dubai, UAE',
    bullets: [
      'Led development of a cross-platform salon booking app for Android and iOS from concept to App Store deployment, providing technical mentorship through code reviews and architectural decisions.',
      'Architected and implemented the backend using Node.js, GraphQL, and MongoDB, ensuring scalability and performance.',
      'Deployed serverless backend infrastructure on Google Cloud Platform to reduce operational overhead.',
    ],
    stats: [],
  },
]

// ─── Skills ───────────────────────────────────────────────────

export const skills: SkillCategory[] = [
  { category: 'Core', items: ['TypeScript', 'Node.js', 'JavaScript', 'Deno'], variant: 'primary' },
  { category: 'Frontend', items: ['React', 'Next.js', 'React Native'], variant: 'primary' },
  { category: 'Cloud – GCP', items: ['Cloud Run', 'Pub/Sub', 'Cloud Scheduler', 'Firestore', 'Secret Manager', 'Cloud Storage'], variant: 'primary' },
  { category: 'Cloud – AWS', items: ['ECS', 'DynamoDB', 'SQS', 'S3', 'Secrets Manager'], variant: 'primary' },
  { category: 'Tooling', items: ['Terraform', 'REST', 'GraphQL', 'MongoDB', 'Express'], variant: 'primary' },
  { category: 'Currently Exploring', items: ['LLM Integration', 'AI Application Development'], variant: 'secondary' },
]

// ─── Contact ──────────────────────────────────────────────────

export const contact: ContactItem[] = [
  {
    display: '> open tariqnabhani@gmail.com',
    href: 'mailto:tariqnabhani@gmail.com',
    label: 'Email',
  },
  {
    display: '> open linkedin.com/in/tariq-al-nabhani',
    href: 'https://linkedin.com/in/tariq-al-nabhani',
    label: 'LinkedIn',
  },
  {
    display: '> open github.com/ryujintq',
    href: 'https://github.com/ryujintq',
    label: 'GitHub',
  },
]
