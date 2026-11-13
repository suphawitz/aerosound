import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, animate } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1]

export function Logo({ light = false }) {
  const bars = [6, 12, 18, 10, 14, 7]
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Aerosound home">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        {bars.map((h, i) => (
          <rect key={i} className="logo__bar" style={{ animationDelay: `${i * 0.12}s` }} x={1 + i * 3.6} y={11 - h / 2} width="1.8" height={h} rx="0.9" />
        ))}
      </svg>
      <span>aerosound</span>
    </a>
  )
}

export function Tag({ children, light }) {
  return (
    <p className={`tag ${light ? 'tag--light' : ''}`}>
      <span className="tag__dot" aria-hidden="true" />
      {children}
    </p>
  )
}

// Fade + rise when the element scrolls into view
export function Reveal({ children, delay = 0, y = 32, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

// Heading whose words slide up from behind a mask
export function SplitHeading({ text, as = 'h2', className, delay = 0, play }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const show = play ?? inView
  const Tag = as
  const lines = text.split('\n')
  let i = 0
  return (
    <Tag ref={ref} className={className} aria-label={text.replace('\n', ' ')}>
      {lines.map((line, li) => (
        <span key={li} className="split-line" aria-hidden="true">
          {line.split(' ').map((w) => {
            const idx = i++
            return (
              <span key={idx} className="split-mask">
                <motion.span
                  className="split-word"
                  initial={{ y: '110%' }}
                  animate={show ? { y: '0%' } : { y: '110%' }}
                  transition={{ duration: 0.9, ease: EASE, delay: delay + idx * 0.06 }}
                >
                  {w}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}

// Paragraph whose words light up as you scroll through it
export function ScrollText({ text, className, dim = 0.18 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} dim={dim}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Word({ children, progress, range, dim }) {
  const opacity = useTransform(progress, range, [dim, 1])
  return (
    <motion.span style={{ opacity }} className="scroll-word">
      {children}{' '}
    </motion.span>
  )
}

export function Counter({ value, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: setN })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function Arrow({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Waveform({ count = 90, className, seed = 1 }) {
  // deterministic pseudo-random heights so SSR/CSR and re-renders match
  const bars = Array.from({ length: count }, (_, i) => {
    const x = Math.sin(i * 12.9898 * seed) * 43758.5453
    const r = x - Math.floor(x)
    const env = Math.sin((i / count) * Math.PI)
    return 0.15 + env * (0.35 + r * 0.5)
  })
  return (
    <div className={`waveform ${className || ''}`} aria-hidden="true">
      {bars.map((h, i) => (
        <span key={i} style={{ '--h': h, animationDelay: `${(i % 12) * -0.11}s` }} />
      ))}
    </div>
  )
}
