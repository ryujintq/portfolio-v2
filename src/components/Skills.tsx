'use client'

import { motion } from 'framer-motion'
import { skills } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

function toPath(category: string) {
  return './' + category.toLowerCase().replace(/[\s–—]+/g, '-').replace(/[^a-z0-9-]/g, '') + '/'
}

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="03" title="SKILLS" />

        <div className="terminal-window overflow-hidden">
          <div className="terminal-titlebar">
            <div className="terminal-dot bg-[#ff5f56]" />
            <div className="terminal-dot bg-[#ffbd2e]" />
            <div className="terminal-dot bg-[#27c93f]" />
            <span className="font-mono text-cyber-muted/40 text-xs ml-3 tracking-wider">~/tariq/skills.sh</span>
          </div>

          <div className="divide-y divide-cyber-cyan/10">
            {skills.map((group, groupIndex) => (
              <motion.div
                key={group.category}
                className="flex flex-col sm:flex-row sm:items-start gap-3 px-6 py-5"
                initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ delay: groupIndex * 0.07, type: 'spring', duration: 0.5, bounce: 0 }}
              >
                <div className="sm:w-48 flex-shrink-0">
                  <span
                    className={`font-mono text-xs tracking-wide ${
                      group.variant === 'secondary' ? 'text-cyber-violet' : 'text-cyber-cyan'
                    }`}
                  >
                    {toPath(group.category)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, itemIndex) => (
                    <motion.span
                      key={item}
                      className={`font-mono text-xs px-2.5 py-1 border tracking-wide cursor-default select-none transition-all duration-200 ${
                        group.variant === 'secondary'
                          ? 'border-cyber-violet/35 text-cyber-violet/75 hover:border-cyber-violet hover:text-cyber-violet hover:shadow-violet-glow'
                          : 'border-cyber-cyan/25 text-cyber-text/65 hover:border-cyber-cyan hover:text-cyber-cyan hover:shadow-cyan-glow'
                      }`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: groupIndex * 0.07 + itemIndex * 0.03 }}
                      whileHover={{ scale: 1.05, transition: { type: 'spring', duration: 0.2, bounce: 0.2 } }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="px-6 py-5 border-t border-cyber-cyan/10">
            <div className="font-mono text-cyber-muted/40 text-xs flex items-center gap-1.5">
              <span>$</span>
              <span className="inline-block w-2 h-[14px] bg-cyber-cyan/60 cursor-blink" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
