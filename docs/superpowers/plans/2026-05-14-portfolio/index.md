# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Mark the checkbox as complete when the task is done.

**Goal:** Build a single-page cyberpunk/Blade Runner portfolio for Tariq Al Nabhani using the latest Next.js, Tailwind CSS, and Framer Motion.

**Architecture:** Single Next.js 14 App Router page composing all sections in `page.tsx`. All content is statically typed in `src/data/content.ts` — no CMS or database. Framer Motion drives scroll-triggered reveals and hover effects; glitch animation is pure CSS keyframes.

**Tech Stack:** Next.js latest (App Router), TypeScript, Tailwind CSS, Framer Motion, Orbitron + JetBrains Mono fonts via `next/font/google`, Vercel hosting, `tariqalnabhani.com` domain (DNS via Hostinger).

## File Map

```
src/
  app/
    layout.tsx          — fonts, metadata, global styles
    page.tsx            — composes all sections
    globals.css         — Tailwind + CSS vars + glitch keyframes + scanline overlay
  components/
    Nav.tsx             — fixed top nav with smooth-scroll links
    Hero.tsx            — full-viewport hero with glitch name + typewriter subtitle
    About.tsx           — bio section with highlighted phrases
    Experience.tsx      — vertical timeline with Ebury animated stats
    Skills.tsx          — tag-cloud grid grouped by category
    Contact.tsx         — terminal-style contact links
    ui/
      CyberpunkCard.tsx     — reusable corner-bracket card wrapper
      GlitchText.tsx        — three-layer CSS glitch animation
      AnimatedCounter.tsx   — count-up animation on scroll-enter
  data/
    content.ts          — all copy, typed data, links
```

## Tasks

- [x] [Task 1: Project Scaffold & Configuration](task-1.md)
- [x] [Task 2: Content Data](task-2.md)
- [ ] [Task 3: CyberpunkCard UI Primitive](task-3.md)
- [ ] [Task 4: GlitchText UI Primitive](task-4.md)
- [ ] [Task 5: AnimatedCounter UI Primitive](task-5.md)
- [ ] [Task 6: Nav Component](task-6.md)
- [ ] [Task 7: Hero Section](task-7.md)
- [ ] [Task 8: About Section](task-8.md)
- [ ] [Task 9: Experience Section](task-9.md)
- [ ] [Task 10: Skills Section](task-10.md)
- [ ] [Task 11: Contact Section](task-11.md)
- [ ] [Task 12: Page Assembly](task-12.md)
- [ ] [Task 13: Deployment](task-13.md)

---
