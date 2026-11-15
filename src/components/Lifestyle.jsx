import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { LIFESTYLE } from '../data'
import { Tag, SplitHeading } from './ui'

export default function Lifestyle() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // translate the track so the last card ends flush right
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${(LIFESTYLE.length - 1) * 100 / LIFESTYLE.length + 6}%`])

  return (
    <section className="lifestyle" ref={ref} style={{ height: `${LIFESTYLE.length * 60 + 60}vh` }}>
      <div className="lifestyle__sticky">
        <div className="container lifestyle__head">
          <Tag>Lifestyle</Tag>
          <SplitHeading text={'Made for Motion,\nTuned for Comfort'} className="h-xl" />
        </div>
        <motion.div className="lifestyle__track" style={{ x }}>
          {LIFESTYLE.map((l, i) => (
            <Card key={l.img} item={l} i={i} progress={scrollYProgress} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Card({ item, i, progress }) {
  const n = LIFESTYLE.length
  const center = i / (n - 1)
  const imgX = useTransform(progress, [center - 0.5, center + 0.5], ['-12%', '12%'])
  return (
    <figure className="life-card">
      <div className="life-card__media">
        <motion.img src={item.img} alt="" loading="lazy" style={{ x: imgX, scale: 1.3 }} />
      </div>
      <figcaption>
        <span className="life-card__num">0{i + 1}</span>
        {item.caption}
      </figcaption>
    </figure>
  )
}
