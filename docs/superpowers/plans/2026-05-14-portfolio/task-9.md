# Task 9: Experience Section

**Files:**
- Create: `src/components/Experience.tsx`

Vertical timeline. Each role is a `CyberpunkCard` that animates in from alternating sides on scroll-enter. The Ebury card includes three stat callouts — two `AnimatedCounter` components and one static text display.

---

- [x] **Step 1: Write `Experience.tsx`**

```tsx
'use client'

import { motion } from 'framer-motion'
import { experience } from '@/data/content'
import { CyberpunkCard } from './ui/CyberpunkCard'
import { AnimatedCounter } from './ui/AnimatedCounter'

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.p
          className="font-mono text-cyber-cyan text-sm tracking-widest mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          // 02_EXPERIENCE
        </motion.p>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-cyber-cyan/20" />

          {experience.map((role, index) => (
            <motion.div
              key={role.company}
              className="relative pl-14 mb-14 last:mb-0"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              {/* Timeline dot */}
              <div className="absolute left-[11px] top-7 w-3 h-3 rounded-full bg-cyber-cyan shadow-cyan-glow" />

              <CyberpunkCard>
                {/* Card header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-5">
                  <div>
                    <h3 className="font-orbitron text-cyber-cyan text-lg font-bold tracking-wider">
                      {role.company}
                    </h3>
                    <p className="font-mono text-cyber-text text-sm mt-1">{role.role}</p>
                  </div>
                  <div className="font-mono text-cyber-muted text-xs mt-2 md:mt-0 md:text-right">
                    <p>{role.period}</p>
                    <p>{role.location}</p>
                  </div>
                </div>

                {/* Stat callouts (Ebury only) */}
                {role.stats.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {role.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="border border-cyber-cyan/20 bg-cyber-cyan/5 p-3 text-center"
                      >
                        <div className="font-orbitron text-cyber-cyan text-base font-bold">
                          {stat.type === 'counter' ? (
                            <AnimatedCounter
                              to={stat.value}
                              prefix={stat.prefix}
                              suffix={stat.suffix}
                            />
                          ) : (
                            stat.display
                          )}
                        </div>
                        <div className="font-mono text-cyber-muted text-xs mt-1 leading-tight">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bullet points */}
                <ul className="space-y-2">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="font-mono text-cyber-muted text-sm flex gap-2">
                      <span className="text-cyber-cyan flex-shrink-0 mt-0.5">›</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </CyberpunkCard>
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
