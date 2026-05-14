# Task 1: Project Scaffold & Configuration

**Files:**
- Create: `src/app/layout.tsx` (replace generated version)
- Create: `src/app/globals.css` (replace generated version)
- Modify: `tailwind.config.ts`

---

- [ ] **Step 1: Scaffold the Next.js project**

Run in `C:\Users\Ryujin\Work\portfolio-v2`:

```
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-git
```

When prompted interactively, accept all defaults. The `--no-git` flag skips git init since we'll do that ourselves.

Expected output: project files created including `src/app/`, `tailwind.config.ts`, `package.json`.

- [ ] **Step 2: Install Framer Motion**

```
npm install framer-motion
```

Expected: `framer-motion` added to `node_modules` and `package.json`.

- [ ] **Step 3: Replace `tailwind.config.ts`**

Replace the entire file with:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0e1a',
          cyan: '#00d4ff',
          violet: '#9b59ff',
          text: '#e2e8f0',
          muted: '#4a5568',
        },
      },
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 8px #00d4ff, 0 0 24px rgba(0, 212, 255, 0.35)',
        'violet-glow': '0 0 8px #9b59ff, 0 0 24px rgba(155, 89, 255, 0.35)',
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 4: Replace `src/app/globals.css`**

Replace the entire file with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-bg: #0a0e1a;
  --color-cyan: #00d4ff;
  --color-violet: #9b59ff;
  --color-text: #e2e8f0;
  --color-muted: #4a5568;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0a0e1a;
  color: #e2e8f0;
  font-family: var(--font-jetbrains-mono), monospace;
}

/* Scanline overlay — fixed, full-page, pointer-events off */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 212, 255, 0.025) 2px,
    rgba(0, 212, 255, 0.025) 4px
  );
  pointer-events: none;
  z-index: 9999;
}

/* Hex grid background used by Hero */
.hex-grid {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='104'%3E%3Cpath d='M30 2L58 18V50L30 66L2 50V18L30 2Z' fill='none' stroke='%2300d4ff' stroke-width='0.5' opacity='0.12'/%3E%3Cpath d='M30 66L58 82V104H2V82L30 66Z' fill='none' stroke='%2300d4ff' stroke-width='0.5' opacity='0.12'/%3E%3C/svg%3E");
  background-size: 60px 104px;
}

/* ─── Glitch animation ──────────────────────────────────────── */

/* Main text: occasional micro-jitter */
@keyframes glitch-main {
  0%, 88%, 100% { transform: translate(0, 0); }
  90%  { transform: translate(-2px,  1px); }
  92%  { transform: translate( 2px, -1px); }
  94%  { transform: translate(-1px,  2px); }
  96%  { transform: translate( 1px, -2px); }
  98%  { transform: translate(-2px,  0  ); }
}

/* Cyan layer: clipped horizontal slices, offset left */
@keyframes glitch-cyan {
  0%, 88%, 100% { clip-path: inset(100% 0 0 0); transform: translate(0, 0); }
  90% { clip-path: inset(20% 0 60% 0); transform: translate(-3px, 0); }
  92% { clip-path: inset(60% 0 10% 0); transform: translate( 3px, 0); }
  94% { clip-path: inset(40% 0 40% 0); transform: translate(-2px, 0); }
  96% { clip-path: inset(10% 0 75% 0); transform: translate( 2px, 0); }
  98% { clip-path: inset(75% 0  5% 0); transform: translate(-1px, 0); }
}

/* Violet layer: clipped horizontal slices, offset right */
@keyframes glitch-violet {
  0%, 88%, 100% { clip-path: inset(100% 0 0 0); transform: translate(0, 0); }
  90% { clip-path: inset(50% 0 30% 0); transform: translate( 3px, 0); }
  92% { clip-path: inset(10% 0 70% 0); transform: translate(-3px, 0); }
  94% { clip-path: inset(70% 0 20% 0); transform: translate( 2px, 0); }
  96% { clip-path: inset(30% 0 50% 0); transform: translate(-2px, 0); }
  98% { clip-path: inset( 5% 0 85% 0); transform: translate( 1px, 0); }
}

.glitch-wrapper {
  position: relative;
  display: inline-block;
}

.glitch-main {
  display: block;
  animation: glitch-main 5s infinite;
}

.glitch-cyan {
  position: absolute;
  top: 0;
  left: 0;
  color: #00d4ff;
  animation: glitch-cyan 5s infinite;
}

.glitch-violet {
  position: absolute;
  top: 0;
  left: 0;
  color: #9b59ff;
  animation: glitch-violet 5s infinite;
  animation-delay: 0.05s;
}
```

- [ ] **Step 5: Replace `src/app/layout.tsx`**

Replace the entire file with:

```tsx
import type { Metadata } from 'next'
import { Orbitron, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'Tariq Al Nabhani | Full Stack Developer',
  description:
    'Full Stack Developer & Automation Engineer with 5+ years building scalable backend services and automation systems.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 6: Verify the build passes**

```
npm run build
```

Expected: build completes with no TypeScript or Tailwind errors. The default `page.tsx` still renders fine — we'll replace it in Task 12.
