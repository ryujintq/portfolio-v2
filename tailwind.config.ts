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
