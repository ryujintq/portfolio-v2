interface GlitchTextProps {
  text: string
  className?: string
}

export function GlitchText({ text, className = '' }: GlitchTextProps) {
  return (
    <span className={className ? `glitch-wrapper ${className}` : 'glitch-wrapper'} aria-label={text}>
      <span className="glitch-main" aria-hidden="true">{text}</span>
      <span className="glitch-cyan"  aria-hidden="true">{text}</span>
      <span className="glitch-violet" aria-hidden="true">{text}</span>
    </span>
  )
}
