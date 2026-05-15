# Task 10: Skills Section

**Files:**
- Create: `src/components/Skills.tsx`

Tag-cloud grid grouped by category. Each tag is a pill with a cyan border (or violet for "Currently Learning") that glows and scales slightly on hover. No progress bars.

---

- [x] **Step 1: Write `Skills.tsx`**

```tsx
'use client'

import { motion } from 'framer-motion'
import { skills } from '@/data/content'

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.p
          className="font-mono text-cyber-cyan text-sm tracking-widest mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          // 03_SKILLS
        </motion.p>

        <div className="grid gap-8">
          {skills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.05, duration: 0.5 }}
            >
              <p className="font-mono text-cyber-muted text-xs tracking-widest uppercase mb-3">
                {group.category}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    className={`font-mono text-xs px-3 py-1.5 border tracking-wide cursor-default select-none transition-shadow duration-200 ${
                      group.variant === 'secondary'
                        ? 'border-cyber-violet/50 text-cyber-violet hover:border-cyber-violet hover:shadow-violet-glow'
                        : 'border-cyber-cyan/40 text-cyber-text hover:border-cyber-cyan hover:text-cyber-cyan hover:shadow-cyan-glow'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.15 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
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
