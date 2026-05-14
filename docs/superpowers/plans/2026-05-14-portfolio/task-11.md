# Task 11: Contact Section

**Files:**
- Create: `src/components/Contact.tsx`

Centred section with terminal-style contact links. Each link glows and translates right on hover. External links open in a new tab; the mailto link opens in the default email client.

---

- [ ] **Step 1: Write `Contact.tsx`**

```tsx
'use client'

import { motion } from 'framer-motion'
import { contact } from '@/data/content'

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.p
          className="font-mono text-cyber-cyan text-sm tracking-widest mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          // 04_CONTACT
        </motion.p>

        <motion.p
          className="font-mono text-cyber-muted text-sm mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          &gt; Initialising connection...
        </motion.p>

        <div className="space-y-5">
          {contact.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('mailto') ? undefined : '_blank'}
              rel={item.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className="block font-mono text-sm text-cyber-muted hover:text-cyber-cyan transition-colors duration-200"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ x: 8 }}
            >
              {item.display}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```
npx tsc --noEmit
```

Expected: no errors.
