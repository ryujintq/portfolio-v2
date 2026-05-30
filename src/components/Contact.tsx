'use client'

import { motion } from 'framer-motion'
import { contact } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="04" title="CONTACT" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left — CTA headline */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, type: 'spring', duration: 0.6, bounce: 0 }}
          >
            <h2 className="font-orbitron font-black leading-none tracking-wider">
              <span className="block text-5xl md:text-6xl text-cyber-text">LET'S BUILD</span>
              <span className="block text-5xl md:text-6xl text-cyber-cyan">SOMETHING</span>
              <span className="text-cyber-amber text-5xl md:text-6xl">.</span>
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-px w-16 bg-gradient-to-r from-cyber-cyan/60 to-transparent" />
              <div className="w-1.5 h-1.5 rotate-45 bg-cyber-amber" />
            </div>
            <p className="font-mono text-cyber-muted text-sm mt-6 leading-relaxed max-w-sm">
              Open to backend engineering roles and technical projects. Based in Malaga — available globally.
            </p>
          </motion.div>

          {/* Right — terminal */}
          <motion.div
            className="terminal-window"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring', duration: 0.6, bounce: 0 }}
          >
            <div className="terminal-titlebar">
              <div className="terminal-dot bg-[#ff5f56]" />
              <div className="terminal-dot bg-[#ffbd2e]" />
              <div className="terminal-dot bg-[#27c93f]" />
              <span className="font-mono text-cyber-muted/40 text-xs ml-3 tracking-wider">~/tariq/contact.sh</span>
            </div>

            <div className="p-6 md:p-8">
              <div className="font-mono text-cyber-muted/50 text-xs mb-2 tracking-wider">
                $ ./contact.sh --init
              </div>
              <div className="font-mono text-cyber-amber/60 text-xs mb-8 tracking-wider">
                &gt; Connection ready. Choose a channel:
              </div>

              <div className="space-y-4">
                {contact.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('mailto') ? undefined : '_blank'}
                    rel={item.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    className="flex items-center gap-3 font-mono text-sm text-cyber-muted hover:text-cyber-cyan focus-visible:outline-none focus-visible:text-cyber-cyan transition-colors duration-200 group"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 + 0.3, type: 'spring', duration: 0.5, bounce: 0 }}
                    whileHover={{ x: 8, transition: { type: 'spring', duration: 0.25, bounce: 0 } }}
                  >
                    <span className="text-cyber-amber/50 group-hover:text-cyber-amber transition-colors duration-200">›</span>
                    <span>{item.display}</span>
                  </motion.a>
                ))}
              </div>

              <div className="font-mono text-cyber-muted/40 text-xs mt-8 flex items-center gap-1.5">
                <span>$</span>
                <span className="inline-block w-2 h-[14px] bg-cyber-amber/60 cursor-blink ml-0.5" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
