# Task 6: Nav Component

**Files:**
- Create: `src/components/Nav.tsx`

Fixed top navigation bar. Translucent dark background, cyan bottom border, smooth-scroll anchor links. `scroll-behavior: smooth` is already set in `globals.css`.

---

- [x] **Step 1: Write `Nav.tsx`**

```tsx
'use client'

import { nav } from '@/data/content'

export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-cyber-bg/90 backdrop-blur-sm border-b border-cyber-cyan/20">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-orbitron text-cyber-cyan text-sm tracking-[0.2em] hover:shadow-cyan-glow transition-shadow duration-300"
        >
          TARIQ.exe
        </a>

        <ul className="flex gap-8">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-mono text-xs tracking-widest text-cyber-muted hover:text-cyber-cyan transition-colors duration-200"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
```

- [x] **Step 2: Verify TypeScript compiles**

```
npx tsc --noEmit
```

Expected: no errors.
