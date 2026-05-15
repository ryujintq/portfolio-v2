# Task 2: Content Data

**Files:**
- Create: `src/data/content.ts`

All site copy and structured data lives here. Components import from this file — nothing is hard-coded in JSX.

---

- [x] **Step 1: Create `src/data/` directory and write `content.ts`**

Create `src/data/content.ts`:

```typescript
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
  title: 'Full Stack Developer // Automation Engineer',
  tagline: 'Building systems that scale. Automating what others accept as manual.',
  email: 'tariqnabhani@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/tariq-al-nabhani',
  githubUrl: 'https://github.com/ryujintq',
}

// ─── Nav ──────────────────────────────────────────────────────

export const nav = [
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
]

// ─── About ────────────────────────────────────────────────────

export const about = {
  bio: 'Results-driven Full Stack Developer and Automation Engineer with 5+ years of experience building scalable backend services and automation systems across fintech and product environments. Proven track record of delivering measurable, organisation-wide business impact through end-to-end workflow automation. Currently expanding expertise in AI and LLM-powered application development.',
  highlights: ['5+ years', 'automation', 'AI and LLM-powered'],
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
      'Built and maintained scalable backend services across GCP (Cloud Run, Pub/Sub, Firestore) and AWS (ECS, DynamoDB, SQS), with infrastructure managed via Terraform.',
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
      'Built an interactive colour showcase website for Jotun (global paint manufacturer) to support a brand event, delivering a polished, responsive experience to deadline.',
      'Designed and developed responsive, high-performance websites for diverse clients, managing full project lifecycles from requirements through deployment.',
      'Built secure, scalable solutions using the MERN stack and REST APIs, translating business needs into technical implementations.',
    ],
    stats: [],
  },
  {
    company: 'Blue Monocle Software',
    role: 'Full Stack Developer',
    period: 'Apr 2020 – Jan 2021',
    location: 'Dubai, UAE',
    bullets: [
      'Key contributor in developing a cross-platform salon booking application for Android and iOS, from concept to App Store deployment.',
      'Architected and implemented the backend using Node.js, GraphQL, and MongoDB, ensuring scalability and performance.',
      'Deployed serverless backend infrastructure on Google Cloud Platform to reduce operational overhead.',
    ],
    stats: [],
  },
]

// ─── Skills ───────────────────────────────────────────────────

export const skills: SkillCategory[] = [
  { category: 'Languages', items: ['TypeScript', 'JavaScript'], variant: 'primary' },
  { category: 'Frameworks', items: ['Node.js', 'Express', 'React', 'Next.js', 'Deno', 'React Native'], variant: 'primary' },
  { category: 'Cloud – AWS', items: ['ECS', 'DynamoDB', 'SQS', 'S3', 'Secrets Manager'], variant: 'primary' },
  { category: 'Cloud – GCP', items: ['Cloud Run', 'Pub/Sub', 'Cloud Scheduler', 'Firestore', 'Secret Manager', 'Cloud Storage'], variant: 'primary' },
  { category: 'Infrastructure', items: ['Terraform'], variant: 'primary' },
  { category: 'Databases', items: ['Firestore', 'DynamoDB', 'MongoDB'], variant: 'primary' },
  { category: 'APIs', items: ['REST', 'GraphQL'], variant: 'primary' },
  { category: 'Currently Learning', items: ['LLM Integration', 'AI Application Development'], variant: 'secondary' },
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
```

- [x] **Step 2: Verify TypeScript compiles**

```
npx tsc --noEmit
```

Expected: no errors. If you see "Cannot find module '@/data/content'", confirm the `import-alias` in `tsconfig.json` maps `@/*` to `./src/*`.
