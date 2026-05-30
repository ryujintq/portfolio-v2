'use client'

import { motion } from 'framer-motion'
import { experience } from '@/data/content'
import { AnimatedCounter } from './ui/AnimatedCounter'
import { SectionHeader } from './ui/SectionHeader'

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="02" title="EXPERIENCE" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-cyan/40 via-cyber-cyan/20 to-transparent" />

          {experience.map((role, index) => (
            <motion.div
              key={role.company}
              className="relative pl-14 mb-14 last:mb-0"
              initial={{ opacity: 0, x: -20, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.6, bounce: 0, delay: index * 0.1 }}
              whileHover={{ y: -3, transition: { type: 'spring', duration: 0.3, bounce: 0 } }}
            >
              {/* Timeline dot — amber pulse ring on current role */}
              <div className="absolute left-[10px] top-7 w-4 h-4">
                {index === 0 && (
                  <span className="absolute inset-0 rounded-full border border-cyber-amber animate-ping opacity-40" />
                )}
                <div className="w-full h-full rounded-full border-2 border-cyber-cyan bg-cyber-bg shadow-cyan-glow" />
              </div>

              <div className="glass-card p-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-5">
                  <div>
                    <h3 className="font-orbitron text-cyber-cyan text-xl font-bold tracking-wider">
                      {role.company}
                    </h3>
                    <p className="font-mono text-cyber-text text-sm mt-1">{role.role}</p>
                  </div>
                  <div className="font-mono text-xs mt-2 md:mt-0 md:text-right">
                    <p className="text-cyber-muted/80">{role.period}</p>
                    <p className="text-cyber-muted/50">{role.location}</p>
                  </div>
                </div>

                {/* Stats */}
                {role.stats.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {role.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="relative pt-5 pb-4 px-3 text-center border border-cyber-cyan/15 bg-cyber-cyan/5 overflow-hidden"
                      >
                        {/* Amber top accent bar */}
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-amber/60 via-cyber-amber to-cyber-amber/60" />
                        <div className="font-orbitron text-cyber-amber text-2xl md:text-3xl font-black mb-2 leading-none">
                          {stat.type === 'counter' ? (
                            <AnimatedCounter to={stat.value} prefix={stat.prefix} suffix={stat.suffix} duration={2.5} />
                          ) : (
                            stat.display
                          )}
                        </div>
                        <div className="font-mono text-cyber-muted/80 text-[10px] leading-tight uppercase tracking-widest">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bullets */}
                <ul className="space-y-2.5">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="font-mono text-cyber-muted text-sm flex gap-3">
                      <span className="text-cyber-cyan flex-shrink-0 mt-0.5">›</span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
