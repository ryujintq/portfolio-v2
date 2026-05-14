# Task 5: AnimatedCounter UI Primitive

**Files:**
- Create: `src/components/ui/AnimatedCounter.tsx`

Counts up from `from` to `to` when the element first enters the viewport. Uses Framer Motion's `animate` function and `useInView` hook.

---

- [ ] **Step 1: Write `AnimatedCounter.tsx`**

```tsx
'use client'

import { useRef, useEffect, useState } from 'react'
import { useInView, animate } from 'framer-motion'

interface AnimatedCounterProps {
  from?: number
  to: number
  prefix?: string
  suffix?: string
  duration?: number
}

export function AnimatedCounter({
  from = 0,
  to,
  prefix = '',
  suffix = '',
  duration = 2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(from, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return controls.stop
  }, [isInView, from, to, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  )
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Visually verify the counter**

Temporarily add `<AnimatedCounter to={7000} suffix="+" />` to the default `page.tsx`, run `npm run dev`, open `http://localhost:3000`, and confirm the number counts up from 0 to 7000 on load. Remove the temporary addition afterwards.
