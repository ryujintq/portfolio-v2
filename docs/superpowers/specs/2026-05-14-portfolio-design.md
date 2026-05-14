# Portfolio Website Design Spec
**Date:** 2026-05-14  
**Owner:** Tariq Al Nabhani

---

## Overview

A single-page cyberpunk/Blade Runner-aesthetic portfolio website for Tariq Al Nabhani, Full Stack Developer & Automation Engineer. Built with Next.js (latest, App Router), deployed to Vercel, domain `tariqalnabhani.com` pointed from Hostinger DNS.

---

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js latest (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Fonts | Orbitron (display), JetBrains Mono (body/code) via `next/font/google` |
| Hosting | Vercel |
| Domain | tariqalnabhani.com (DNS via Hostinger → Vercel) |

---

## Visual Design

### Colour Palette

| Token | Value | Usage |
|---|---|---|
| Background | `#0a0e1a` | Page background |
| Primary accent | `#00d4ff` | Cyan — primary glow, borders, highlights |
| Secondary accent | `#9b59ff` | Violet — secondary elements |
| Text | `#e2e8f0` | Body copy |
| Muted | `#4a5568` | Secondary text |

### Typography

- **Orbitron** — headings, your name, section titles. Geometric, futuristic.
- **JetBrains Mono** — body text, labels, code-style elements. Reinforces hacker identity.

### Recurring UI Motifs

- Corner-bracket card borders: `⌐ ¬` styling on cards and section containers
- Scanline overlay: subtle horizontal lines across the full page (~5% opacity) via a fixed pseudo-element
- Neon glow on interactive elements: `box-shadow` with cyan/violet blur
- Subtle hex grid or circuit-board pattern in the hero background (CSS or SVG)
- Section labels styled as terminal comments: `// 01_ABOUT`, `// 02_EXPERIENCE`, etc.

---

## Architecture

### File Structure

```
src/
  app/
    page.tsx          # composes all sections in order
    layout.tsx        # fonts, metadata, global styles, scanline overlay
    globals.css       # Tailwind base + custom cyberpunk CSS vars and keyframes
  components/
    Nav.tsx           # fixed top nav, smooth-scroll links
    Hero.tsx
    About.tsx
    Experience.tsx
    Skills.tsx
    Contact.tsx
    ui/
      GlitchText.tsx       # text glitch animation component
      AnimatedCounter.tsx  # count-up animation on scroll-enter
      ScanlineOverlay.tsx  # full-page scanline effect
      CyberpunkCard.tsx    # reusable corner-bracket card wrapper
  data/
    content.ts        # all copy, links, and structured data in one place
```

### Data Model (`content.ts`)

All content is static TypeScript — no CMS, no database.

```ts
// Personal info, nav links, about bio, experience array, skills map, contact links
```

---

## Sections

### Nav

Fixed top navigation bar. Translucent dark background with a cyan bottom border. Links: `ABOUT`, `EXPERIENCE`, `SKILLS`, `CONTACT`. Smooth-scroll to section anchors. Logo/name on the left: `TARIQ.exe` or similar styled text.

### Hero

Full-viewport (`100vh`) section.

- **Name:** "TARIQ AL NABHANI" in Orbitron, large. Glitch animation plays on load via `GlitchText` component.
- **Subtitle:** Types out character-by-character: `Full Stack Developer // Automation Engineer`
- **One-liner:** Short punchy line beneath (e.g. "Building systems that scale. Automating what others accept as manual.")
- **CTAs:** Two buttons — `[ VIEW EXPERIENCE ]` (scroll to Experience) and `[ CONTACT ]` (scroll to Contact). Styled with cyan border, glow on hover.
- **Background:** Subtle animated hex grid SVG or CSS circuit pattern. Not distracting — just enough texture.
- **Separator:** Thin cyan horizontal rule at the bottom of the section.

### About

Single-column centred section. Section label: `// 01_ABOUT`.

Bio text sourced from CV summary, rendered in JetBrains Mono with key phrases (e.g. "5+ years", "automation", "AI and LLM-powered") highlighted in cyan. No stats here — those belong to the Ebury role.

### Experience

Vertical timeline. Section label: `// 02_EXPERIENCE`.

Each role is a `CyberpunkCard` with:
- Company name (cyan, Orbitron)
- Role title
- Date range + location (muted, monospace)
- 2–3 strongest bullet points from CV

Timeline: a vertical cyan line with a glowing dot marker at each role. Cards animate in from alternating sides on scroll-enter (Framer Motion `whileInView`).

**Ebury card extras:** Three animated stat callouts rendered as highlighted blocks inside the card:
- `7,000+ hrs` saved per year
- `~£200k` annual cost savings  
- `9 weeks → 2 weeks` time-to-release

These use `AnimatedCounter` and animate when the card enters the viewport.

**Roles (top to bottom):**
1. Automation Engineer — Ebury, Malaga (Aug 2022 – Present)
2. Full Stack Developer — Freelance (Mar 2021 – Aug 2022)
3. Full Stack Developer — Blue Monocle Software, Dubai (Apr 2020 – Jan 2021)

### Skills

Tag-cloud grid grouped by category. Section label: `// 03_SKILLS`.

Categories:
- Languages: TypeScript, JavaScript
- Frameworks: Node.js, Express, React, Next.js, Deno, React Native
- Cloud – AWS: ECS, DynamoDB, SQS, S3, Secrets Manager
- Cloud – GCP: Cloud Run, Pub/Sub, Cloud Scheduler, Firestore, Secret Manager, Cloud Storage
- Infrastructure: Terraform
- Databases: Firestore, DynamoDB, MongoDB
- APIs: REST, GraphQL
- Currently Learning: LLM Integration, AI Application Development

Each tag: pill shape, cyan or violet border (violet for "Currently Learning"), glow on hover. No progress bars.

### Contact

Centred section. Section label: `// 04_CONTACT`.

Short prompt text: e.g. `> Initialising connection...`

Three contact rows styled as terminal commands:
```
> open mailto:tariqnabhani@gmail.com
> open linkedin.com/in/tariq-al-nabhani
> open github.com/ryujintq
```

Each row glows cyan on hover and is a clickable link.

---

## Animations Summary

All animations use Framer Motion. Performance-conscious — no janky heavy effects.

| Element | Animation |
|---|---|
| Hero name | Glitch effect on load (CSS keyframes via `GlitchText`) |
| Hero subtitle | Character-by-character typewriter on load |
| Section cards | Fade + slide in from side on `whileInView` |
| Ebury stats | Count-up via `AnimatedCounter` on `whileInView` |
| Skill tags | Glow on hover (`whileHover`) |
| Contact rows | Glow + slight translate on hover |
| Scanline overlay | Static CSS — full page, fixed, low opacity |

---

## Deployment

1. Push to GitHub
2. Connect repo to Vercel (auto-detects Next.js)
3. In Hostinger DNS: add `A` record pointing `tariqalnabhani.com` → Vercel IP, and `CNAME` for `www`
4. Add custom domain in Vercel project settings — SSL auto-provisioned

---

## Out of Scope (v1)

- Projects section (to be added later)
- Contact form / email backend
- Blog
- Dark/light mode toggle
- Analytics
