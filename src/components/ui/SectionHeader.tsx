'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  index: string
  title: string
  className?: string
}

export function SectionHeader({ index, title, className = '' }: SectionHeaderProps) {
  return (
    <motion.div
      className={`mb-14 ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <p className="font-mono text-cyber-amber text-xs tracking-[0.35em] mb-3">// {index}_</p>
      <h2 className="font-orbitron text-4xl md:text-5xl font-black tracking-wider text-cyber-text">
        {title}<span className="text-cyber-amber">_</span>
      </h2>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-px w-16 bg-gradient-to-r from-cyber-cyan/60 to-transparent" />
        <div className="w-1.5 h-1.5 rotate-45 bg-cyber-amber" />
      </div>
    </motion.div>
  )
}
