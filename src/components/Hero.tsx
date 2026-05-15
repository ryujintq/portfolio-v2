'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { GlitchText } from './ui/GlitchText'
import { personal } from '@/data/content'

function useTypewriter(text: string, speed = 60, delay = 1000) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>

    const startTimer = setTimeout(() => {
      let i = 0
      interval = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) clearInterval(interval)
      }, speed)
    }, delay)

    return () => {
      clearTimeout(startTimer)
      clearInterval(interval)
    }
  }, [text, speed, delay])

  return displayed
}

export function Hero() {
  const subtitle = useTypewriter(personal.title)

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 hex-grid overflow-hidden">
      {/* Blade Runner radial glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(0,212,255,0.07)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(155,89,255,0.05)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-4xl w-full">
        {/* Glitch name */}
        <GlitchText
          text={personal.name.toUpperCase()}
          className="font-orbitron text-5xl md:text-7xl text-cyber-text font-black tracking-wider mb-6"
        />

        {/* Typewriter subtitle */}
        <div className="font-mono text-cyber-cyan text-lg md:text-xl tracking-widest mb-6 h-8 flex items-center justify-center gap-0.5">
          <span>{subtitle}</span>
          <span className="animate-pulse ml-0.5">_</span>
        </div>

        {/* Tagline — fades in after typewriter finishes */}
        <motion.p
          className="font-mono text-cyber-muted text-sm md:text-base max-w-xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
        >
          {personal.tagline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.6 }}
        >
          <a
            href="#experience"
            className="font-mono text-xs tracking-widest px-8 py-3 border border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-bg transition-all duration-200 hover:shadow-cyan-glow"
          >
            [ VIEW EXPERIENCE ]
          </a>
          <a
            href="/resume.pdf"
            download
            className="font-mono text-xs tracking-widest px-8 py-3 border border-cyber-violet text-cyber-violet hover:bg-cyber-violet hover:text-cyber-bg transition-all duration-200 hover:shadow-violet-glow"
          >
            [ DOWNLOAD RESUME ]
          </a>
          <a
            href="#contact"
            className="font-mono text-xs tracking-widest px-8 py-3 border border-cyber-muted text-cyber-text hover:border-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-bg hover:shadow-cyan-glow transition-all duration-200"
          >
            [ CONTACT ]
          </a>
        </motion.div>
      </div>

      {/* Bottom cyan separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-cyber-cyan/30 shadow-cyan-glow" />
    </section>
  )
}
