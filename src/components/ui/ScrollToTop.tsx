'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-6 z-50 font-mono text-xs text-cyber-cyan border border-cyber-cyan/40 px-3 py-2 hover:border-cyber-cyan hover:shadow-cyan-glow focus-visible:outline-none focus-visible:border-cyber-cyan focus-visible:shadow-cyan-glow transition-all duration-200 bg-cyber-bg"
          initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
          transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
          whileHover={{ scale: 1.04, transition: { type: 'spring', duration: 0.2, bounce: 0 } }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          [ ↑ ]
        </motion.button>
      )}
    </AnimatePresence>
  )
}
