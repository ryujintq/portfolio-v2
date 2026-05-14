# Task 12: Page Assembly

**Files:**
- Modify: `src/app/page.tsx`

Replace the generated page with the final composition of all section components.

---

- [ ] **Step 1: Replace `src/app/page.tsx`**

```tsx
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Experience } from '@/components/Experience'
import { Skills } from '@/components/Skills'
import { Contact } from '@/components/Contact'

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="py-8 text-center font-mono text-cyber-muted text-xs tracking-widest border-t border-cyber-cyan/10">
        <p>TARIQ AL NABHANI // {new Date().getFullYear()}</p>
      </footer>
    </>
  )
}
```

- [ ] **Step 2: Run a full build**

```
npm run build
```

Expected: build completes with no errors. Note any warnings and resolve them.

- [ ] **Step 3: Run the dev server and do a full visual pass**

```
npm run dev
```

Open `http://localhost:3000` and verify each section:

1. **Nav** — fixed at top, `TARIQ.exe` on the left, links on the right, translucent background
2. **Hero** — full-viewport, glitch animation on name, typewriter subtitle, tagline fades in, CTA buttons visible, hex grid background subtle, cyan separator at bottom
3. **About** — `// 01_ABOUT` label, bio text with `5+ years`, `automation`, and `AI and LLM-powered` highlighted in cyan
4. **Experience** — `// 02_EXPERIENCE` label, three timeline cards with glowing dot markers; Ebury card has three stat callouts with count-up animations on scroll-enter
5. **Skills** — `// 03_SKILLS` label, tags grouped by category, cyan tags + violet "Currently Learning" tags, glow + scale on hover
6. **Contact** — `// 04_CONTACT` label, three terminal-style links that translate right and glow cyan on hover
7. **Footer** — copyright line
8. **Scanline overlay** — subtle horizontal lines visible across the entire page

Test smooth-scroll: click each nav link and verify the page scrolls to the correct section.

- [ ] **Step 4: Test on mobile viewport**

In Chrome DevTools, switch to mobile viewport (375px width). Verify:
- Nav links don't overflow (if they do, add responsive hiding — see note below)
- Hero text wraps cleanly
- Experience stats grid stacks or remains readable
- Contact links readable

> **Note on mobile nav:** If the nav links overflow on narrow screens, replace the `<ul>` in `Nav.tsx` with a hidden-on-mobile list and add a hamburger. This is not in-scope for v1 — instead, confirm the links don't break at 375px; if they do, just hide them on mobile with `hidden md:flex` and accept that mobile users navigate by scrolling.
