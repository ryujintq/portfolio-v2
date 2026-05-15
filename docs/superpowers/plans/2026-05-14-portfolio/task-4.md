# Task 4: GlitchText UI Primitive

**Files:**
- Create: `src/components/ui/GlitchText.tsx`

Renders three stacked layers of the same text. The CSS keyframes defined in `globals.css` (Task 1) drive the animation — no JS needed. The component is a pure server component.

---

- [x] **Step 1: Write `GlitchText.tsx`**

```tsx
interface GlitchTextProps {
  text: string
  className?: string
}

export function GlitchText({ text, className = '' }: GlitchTextProps) {
  return (
    <span className={`glitch-wrapper ${className}`} aria-label={text}>
      {/* aria-label on wrapper; layers are decorative */}
      <span className="glitch-main" aria-hidden="true">{text}</span>
      <span className="glitch-cyan"  aria-hidden="true">{text}</span>
      <span className="glitch-violet" aria-hidden="true">{text}</span>
    </span>
  )
}
```

The `.glitch-wrapper`, `.glitch-main`, `.glitch-cyan`, and `.glitch-violet` classes are defined in `src/app/globals.css`. The cyan and violet layers use `clip-path` keyframes to simulate horizontal scan-line tears offset from the main text.

- [x] **Step 2: Verify TypeScript compiles**

```
npx tsc --noEmit
```

Expected: no errors.
