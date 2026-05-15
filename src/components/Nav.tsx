'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { nav } from '@/data/content'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-cyber-bg/85 backdrop-blur-md border-b border-cyber-cyan/15">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo + status badge */}
        <div className="flex items-center gap-5">
          <a
            href="#"
            className="font-orbitron text-cyber-cyan text-sm tracking-[0.2em] hover:shadow-cyan-glow transition-shadow duration-300"
          >
            TARIQ.exe
          </a>
          <div className="hidden md:flex items-center gap-2">
            <span
              className="status-dot w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"
              style={{ boxShadow: '0 0 4px #34d399' }}
            />
            <span className="font-mono text-[10px] text-emerald-400/75 tracking-widest uppercase">Available</span>
          </div>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-mono text-xs uppercase tracking-widest text-cyber-muted hover:text-cyber-cyan transition-colors duration-200 relative group pb-0.5"
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-cyber-cyan group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile: status dot + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <span
            className="status-dot w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"
            style={{ boxShadow: '0 0 4px #34d399' }}
          />
          <button
            className="p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-4">
              <span className={`absolute left-0 w-full h-px bg-cyber-cyan transition-all duration-200 ${open ? 'top-[7px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-[7px] w-full h-px bg-cyber-cyan transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 w-full h-px bg-cyber-cyan transition-all duration-200 ${open ? 'top-[7px] -rotate-45' : 'top-[14px]'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.ul
            className="md:hidden border-t border-cyber-cyan/15 bg-cyber-bg/95 backdrop-blur-md overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-3 font-mono text-xs uppercase tracking-wide text-cyber-muted hover:text-cyber-cyan hover:bg-cyber-cyan/5 transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  )
}
