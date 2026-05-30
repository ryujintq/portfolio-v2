'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  index: string
  title: string
  className?: string
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const labelVariant = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring' as const, duration: 0.5, bounce: 0 } },
}

const headingVariant = {
  hidden: { opacity: 0, y: 16, filter: 'blur(12px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring' as const, duration: 0.65, bounce: 0 } },
}

const accentVariant = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, duration: 0.5, bounce: 0 } },
}

export function SectionHeader({ index, title, className = '' }: SectionHeaderProps) {
  return (
    <motion.div
      className={`mb-14 ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.p
        className="font-mono text-cyber-amber text-xs tracking-[0.35em] mb-3"
        variants={labelVariant}
      >
        // 0x{index} _
      </motion.p>
      <motion.h2
        className="font-orbitron text-4xl md:text-5xl font-black tracking-wider text-cyber-text"
        variants={headingVariant}
      >
        {title}<span className="text-cyber-amber">_</span>
      </motion.h2>
      <motion.div
        className="mt-4 flex items-center gap-3"
        variants={accentVariant}
      >
        <div className="h-px w-16 bg-gradient-to-r from-cyber-cyan/60 to-transparent" />
        <div className="w-1.5 h-1.5 rotate-45 bg-cyber-amber" />
      </motion.div>
    </motion.div>
  )
}
