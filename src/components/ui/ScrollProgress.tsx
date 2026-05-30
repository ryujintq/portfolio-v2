'use client'

import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] overflow-hidden">
      <div
        className="h-full w-full origin-left"
        style={{
          transform: `scaleX(${progress / 100})`,
          background: 'linear-gradient(90deg, #00d4ff 0%, #b040ff 100%)',
          boxShadow: '0 0 8px #00d4ff',
          transition: 'transform 50ms linear',
        }}
      />
    </div>
  )
}
