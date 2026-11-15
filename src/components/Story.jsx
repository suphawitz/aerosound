import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { STATS } from '../data'
import { Tag, SplitHeading, ScrollText, Counter, Reveal } from './ui'

const STORY =
  'AeroSound® began with a simple idea: high-end audio engineering should fit into everyday life. Our designers and engineers spent years refining driver architecture, tuning airflow and shaping acoustics until every note landed exactly as intended. The result is listening that feels precise, natural and deeply immersive — in a design built to stay timeless.'

export default function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const bgScale = useTransform(scrollYProgress, [0, 0.5], [1.25, 1.05])

  return (
    <section className="story section--dark" id="story" ref={ref}>
      <motion.div className="story__bg" style={{ y: bgY, scale: bgScale }} aria-hidden="true">
        <img src="/images/story-dark.jpg" alt="" loading="lazy" />
      </motion.div>
      <div className="container story__top">
        <div>
          <Tag light>Our Story</Tag>
          <SplitHeading text={'The Origin of\nPure Listening'} className="h-xl" />
        </div>
        <ScrollText text={STORY} className="story__text" dim={0.2} />
      </div>
      <div className="container story__bottom">
        <Reveal className="story__purpose">
          <Tag light>Our Purpose</Tag>
          <p>
            We build audio products that join <strong>engineering precision with everyday simplicity</strong> — sound that feels effortless,
            natural and deeply immersive.
          </p>
        </Reveal>
        <div className="stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 0.1}>
              <p className="stat__value"><Counter {...s} /></p>
              <p className="stat__label">{s.label}</p>
              <p className="stat__note">{s.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
