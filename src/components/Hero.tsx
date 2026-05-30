'use client'

import { useState, useEffect, useMemo } from 'react'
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

const STREAM_CHARS = '0123456789ABCDEF!@#$%アイウエカキ01'

function DataStream({ right = false }: { right?: boolean }) {
  const [ready, setReady] = useState(false)
  const columns = useMemo(() => {
    return Array.from({ length: 2 }, (_, i) => ({
      chars: Array.from({ length: 32 }, () =>
        STREAM_CHARS[Math.floor(Math.random() * STREAM_CHARS.length)]
      ),
      speed: 16 + i * 6,
      delay: -(i * 7),
      opacity: 0.09 + i * 0.04,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => { setReady(true) }, [])

  if (!ready) return null

  const side = right ? { right: '2rem' } : { left: '2rem' }

  return (
    <div
      className="absolute top-0 bottom-0 hidden xl:flex gap-2 pointer-events-none overflow-hidden"
      style={{
        ...side,
        maskImage: 'linear-gradient(to bottom, transparent 5%, black 25%, black 75%, transparent 95%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 5%, black 25%, black 75%, transparent 95%)',
      }}
    >
      {columns.map((col, colIdx) => (
        <div key={colIdx} className="relative overflow-hidden" style={{ width: '11px' }}>
          <div
            className="absolute font-mono text-[9px] leading-[22px] text-cyber-cyan flex flex-col"
            style={{
              animation: `data-scroll ${col.speed}s linear infinite`,
              animationDelay: `${col.delay}s`,
              opacity: col.opacity,
            }}
          >
            {/* doubled for seamless loop */}
            {[...col.chars, ...col.chars].map((char, i) => (
              <span key={i}>{char}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Hero() {
  const subtitle = useTypewriter(personal.title)

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* Animated hex grid */}
      <div className="absolute inset-0 hex-grid-animated opacity-40" />

      {/* Edge vignette */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, #0a0e1a 100%)' }}
      />

      {/* Floating glow orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.14) 0%, transparent 70%)',
          animation: 'float-a 28s ease-in-out infinite',
        }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(155,89,255,0.12) 0%, transparent 70%)',
          animation: 'float-b 22s ease-in-out infinite',
        }}
      />

      {/* Data stream columns — xl+ only */}
      <DataStream />
      <DataStream right />

      {/* Corner decorations */}
      <div className="hidden md:block absolute top-12 left-8 w-24 h-24 border-l-2 border-t-2 border-cyber-cyan/30 pointer-events-none" />
      <div className="hidden md:block absolute top-12 right-8 w-24 h-24 border-r-2 border-t-2 border-cyber-cyan/30 pointer-events-none" />
      <div className="hidden md:block absolute bottom-16 left-8 w-24 h-24 border-l-2 border-b-2 border-cyber-cyan/30 pointer-events-none" />
      <div className="hidden md:block absolute bottom-16 right-8 w-24 h-24 border-r-2 border-b-2 border-cyber-cyan/30 pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full">
        {/* Name — cinematic scale with reveal animation */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 24, filter: 'blur(16px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.6, type: 'spring', duration: 0.8, bounce: 0 }}
        >
          <GlitchText
            text={personal.name.toUpperCase()}
            className="font-orbitron text-5xl sm:text-7xl md:text-8xl lg:text-8xl text-cyber-text font-black tracking-wider leading-none"
          />
        </motion.div>

        {/* Separator */}
        <motion.div
          className="flex items-center gap-3 justify-center mb-7"
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.0, type: 'spring', duration: 0.5, bounce: 0 }}
        >
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-cyber-cyan/60" />
          <div className="w-1.5 h-1.5 rotate-45 bg-cyber-amber" />
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-cyber-cyan/60" />
        </motion.div>

        {/* Typewriter subtitle */}
        <div className="font-mono text-cyber-cyan text-base md:text-xl tracking-[0.2em] mb-6 h-8 flex items-center justify-center">
          <span>{subtitle}</span>
          <span className="animate-pulse ml-0.5">_</span>
        </div>

        {/* Tagline */}
        <motion.p
          className="font-mono text-cyber-muted text-sm md:text-base max-w-xl mx-auto mb-14 leading-relaxed"
          initial={{ opacity: 0, filter: 'blur(8px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ delay: 3, type: 'spring', duration: 0.6, bounce: 0 }}
        >
          {personal.tagline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 3.5, type: 'spring', duration: 0.6, bounce: 0 }}
        >
          <a
            href="#experience"
            className="btn-clip font-mono text-xs tracking-[0.15em] px-8 py-3 border border-cyber-cyan text-cyber-cyan font-bold hover:bg-cyber-cyan hover:text-cyber-bg hover:shadow-cyan-glow focus-visible:outline-none focus-visible:bg-cyber-cyan focus-visible:text-cyber-bg focus-visible:shadow-cyan-glow transition-all duration-200"
          >
            VIEW EXPERIENCE
          </a>
          <a
            href="/resume.pdf"
            download
            className="btn-clip font-mono text-xs tracking-[0.15em] px-8 py-3 border border-cyber-violet text-cyber-violet hover:bg-cyber-violet hover:text-cyber-bg hover:shadow-violet-glow focus-visible:outline-none focus-visible:bg-cyber-violet focus-visible:text-cyber-bg focus-visible:shadow-violet-glow transition-all duration-200"
          >
            DOWNLOAD RESUME
          </a>
          <a
            href="#contact"
            className="btn-clip font-mono text-xs tracking-[0.15em] px-8 py-3 border border-cyber-amber text-cyber-amber hover:bg-cyber-amber hover:text-cyber-bg hover:shadow-amber-glow focus-visible:outline-none focus-visible:bg-cyber-amber focus-visible:text-cyber-bg focus-visible:shadow-amber-glow transition-all duration-200"
          >
            CONTACT
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4.5, type: 'spring', duration: 0.8, bounce: 0 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="font-mono text-[10px] text-cyber-cyan/60 tracking-[0.4em]">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-cyber-cyan/60 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-cyber-cyan/20" />
    </section>
  )
}
