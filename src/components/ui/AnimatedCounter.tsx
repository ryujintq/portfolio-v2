'use client'

import { useRef, useEffect, useState } from 'react'
import { useInView, animate } from 'framer-motion'

interface AnimatedCounterProps {
  from?: number
  to: number
  prefix?: string
  suffix?: string
  duration?: number
}

export function AnimatedCounter({
  from = 0,
  to,
  prefix = '',
  suffix = '',
  duration = 2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(from, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [isInView, from, to, duration])

  return (
    <span
      ref={ref}
      className="tabular-nums"
      aria-label={`${prefix}${to.toLocaleString()}${suffix}`}
    >
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  )
}
