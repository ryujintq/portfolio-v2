import type { Metadata } from 'next'
import { Orbitron, JetBrains_Mono } from 'next/font/google'
import { Providers } from './providers'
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
    'Full Stack Developer & Automation Engineer with 5+ years in fintech. Built automation saving 7,000+ hrs/yr and £200k at Ebury. TypeScript, Node.js, GCP.',
  metadataBase: new URL('https://tariqalnabhani.com'),
  openGraph: {
    title: 'Tariq Al Nabhani | Full Stack Developer',
    description:
      'Full Stack Developer & Automation Engineer with 5+ years in fintech. Built automation saving 7,000+ hrs/yr and £200k at Ebury. TypeScript, Node.js, GCP.',
    url: 'https://tariqalnabhani.com',
    siteName: 'Tariq Al Nabhani',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tariq Al Nabhani – Full Stack Developer' }],
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
