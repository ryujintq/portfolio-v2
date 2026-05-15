'use client'

import { useState } from 'react'
import { nav } from '@/data/content'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-cyber-bg/90 backdrop-blur-sm border-b border-cyber-cyan/20">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-orbitron text-cyber-cyan text-sm tracking-[0.2em] hover:shadow-cyan-glow transition-shadow duration-300"
        >
          TARIQ.exe
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-mono text-xs uppercase tracking-widest text-cyber-muted hover:text-cyber-cyan transition-colors duration-200"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger button */}
        <button
          className="md:hidden p-2"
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

      {/* Mobile dropdown */}
      {open && (
        <ul className="md:hidden border-t border-cyber-cyan/20 bg-cyber-bg/95">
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
        </ul>
      )}
    </nav>
  )
}
