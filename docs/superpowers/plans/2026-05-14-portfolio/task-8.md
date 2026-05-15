# Task 8: About Section

**Files:**
- Create: `src/components/About.tsx`

Single-column centred section. Bio text from `content.ts` with specific phrases highlighted cyan via a `highlightBio` helper. Section label styled as a terminal comment. Fades in on scroll-enter via Framer Motion `whileInView`.

---

- [x] **Step 1: Write `About.tsx`**

```tsx
'use client'

import { motion } from 'framer-motion'
import { about } from '@/data/content'
import { ReactNode } from 'react'

function highlightBio(text: string, highlights: string[]): ReactNode[] {
  const escaped = highlights.map((h) =>
    h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  )
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi')
  return text.split(pattern).map((part, i) =>
    highlights.some((h) => h.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} className="text-cyber-cyan">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.p
          className="font-mono text-cyber-cyan text-sm tracking-widest mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          // 01_ABOUT
        </motion.p>

        <motion.p
          className="font-mono text-cyber-text text-base md:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          {highlightBio(about.bio, about.highlights)}
        </motion.p>
      </div>
    </section>
  )
}
```

- [x] **Step 2: Verify TypeScript compiles**

```
npx tsc --noEmit
```

Expected: no errors.
