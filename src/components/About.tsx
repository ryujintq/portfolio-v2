'use client'

import { motion } from 'framer-motion'
import { about } from '@/data/content'
import { ReactNode } from 'react'
import { SectionHeader } from './ui/SectionHeader'

function highlightBio(text: string, cyanTerms: string[], amberTerms: string[]): ReactNode[] {
  const all = [...cyanTerms, ...amberTerms]
  const escaped = all.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi')
  return text.split(pattern).map((part, i) => {
    if (cyanTerms.some((h) => h.toLowerCase() === part.toLowerCase()))
      return <span key={i} className="text-cyber-cyan">{part}</span>
    if (amberTerms.some((h) => h.toLowerCase() === part.toLowerCase()))
      return <span key={i} className="text-cyber-amber">{part}</span>
    return <span key={i}>{part}</span>
  })
}

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader index="01" title="ABOUT" />

        <motion.div
          className="terminal-window"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <div className="terminal-titlebar">
            <div className="terminal-dot bg-[#ff5f56]" />
            <div className="terminal-dot bg-[#ffbd2e]" />
            <div className="terminal-dot bg-[#27c93f]" />
            <span className="font-mono text-cyber-muted/40 text-xs ml-3 tracking-wider">~/tariq/about.md</span>
          </div>

          <div className="p-6 md:p-8">
            <div className="font-mono text-cyber-cyan/60 text-xs mb-5 tracking-wider">
              $ cat about.md
            </div>
            <p className="font-mono text-cyber-text text-base md:text-lg leading-relaxed">
              {highlightBio(about.bio, about.highlights, about.amberHighlights)}
            </p>
            <div className="font-mono text-cyber-muted/40 text-xs mt-7 flex items-center gap-1.5">
              <span>$</span>
              <span className="inline-block w-2 h-[14px] bg-cyber-cyan/60 animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
