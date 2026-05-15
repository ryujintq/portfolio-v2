# Task 3: CyberpunkCard UI Primitive

**Files:**
- Create: `src/components/ui/CyberpunkCard.tsx`

A reusable card wrapper that renders the corner-bracket border motif. No animation logic — purely structural.

---

- [x] **Step 1: Create the `src/components/ui/` directory and write `CyberpunkCard.tsx`**

```tsx
import { ReactNode } from 'react'

interface CyberpunkCardProps {
  children: ReactNode
  className?: string
}

export function CyberpunkCard({ children, className = '' }: CyberpunkCardProps) {
  return (
    <div className={`relative border border-cyber-cyan/20 bg-cyber-bg p-6 ${className}`}>
      {/* Corner brackets */}
      <span className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-cyber-cyan" />
      <span className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-cyber-cyan" />
      <span className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-cyber-cyan" />
      <span className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-cyber-cyan" />
      {children}
    </div>
  )
}
```

- [x] **Step 2: Verify TypeScript compiles**

```
npx tsc --noEmit
```

Expected: no errors.
