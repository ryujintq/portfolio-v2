'use client'

import { motion } from 'framer-motion'
import { about } from '@/data/content'
import { ReactNode, useState, useEffect } from 'react'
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

const PROFILE_ROWS = [
  { key: 'NODE', value: 'TARIQ_AL_NABHANI' },
  { key: 'LOC', value: 'MALAGA, ES // REMOTE' },
  { key: 'ROLE', value: 'BACKEND ENGINEER' },
  { key: 'SPEC', value: 'AUTOMATION + CLOUD' },
  { key: 'UPTIME', value: '5+ YRS PRODUCTION' },
  { key: 'STACK', value: 'NODE.JS · GCP · TS' },
]

function SysProfile() {
  const [localTime, setLocalTime] = useState('')

  useEffect(() => {
    function tick() {
      setLocalTime(
        new Date().toLocaleTimeString('en-GB', {
          hour12: false,
          timeZone: 'Europe/Madrid',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="terminal-window h-full flex flex-col">
      <div className="terminal-titlebar">
        <div className="terminal-dot bg-[#ff5f56]" />
        <div className="terminal-dot bg-[#ffbd2e]" />
        <div className="terminal-dot bg-[#27c93f]" />
        <span className="font-mono text-cyber-muted/40 text-xs ml-3 tracking-wider">sys_profile.exe</span>
      </div>

      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Status line */}
        <div>
          <div className="font-mono text-cyber-cyan/50 text-[10px] tracking-wider mb-2">$ sys --status</div>
          <div className="flex items-center gap-2.5">
            <span
              className="status-dot w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0"
              style={{ boxShadow: '0 0 6px #34d399' }}
            />
            <span className="font-mono text-emerald-400 text-xs tracking-wider font-bold">AVAILABLE FOR HIRE</span>
          </div>
        </div>

        <div className="h-px bg-cyber-cyan/10" />

        {/* Profile rows */}
        <div className="space-y-2.5">
          {PROFILE_ROWS.map(({ key, value }) => (
            <div key={key} className="font-mono text-xs flex gap-2">
              <span className="text-cyber-cyan/65 flex-shrink-0 w-14">{key}:</span>
              <span className="text-cyber-text/75 leading-tight">{value}</span>
            </div>
          ))}
        </div>

        <div className="h-px bg-cyber-cyan/10 mt-auto" />

        {/* Live clock */}
        <div className="font-mono text-xs flex gap-2">
          <span className="text-cyber-cyan/65 flex-shrink-0 w-14">LOCAL:</span>
          <span className="text-cyber-amber font-bold tabular-nums">
            {localTime || '--:--:--'} CET
          </span>
        </div>

        {/* Cursor */}
        <div className="font-mono text-cyber-muted/40 text-xs flex items-center gap-1.5">
          <span>$</span>
          <span className="inline-block w-2 h-[14px] bg-cyber-cyan/60 cursor-blink" />
        </div>
      </div>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="01" title="ABOUT" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Bio terminal — 2/3 */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, type: 'spring', duration: 0.6, bounce: 0 }}
          >
            <div className="terminal-window h-full">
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
                  <span className="inline-block w-2 h-[14px] bg-cyber-cyan/60 cursor-blink" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sys profile — 1/3 */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, type: 'spring', duration: 0.6, bounce: 0 }}
          >
            <SysProfile />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
