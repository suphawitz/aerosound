import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQ } from '../data'
import { Tag, SplitHeading, Reveal, Arrow, EASE } from './ui'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="faq">
      <div className="container faq__grid">
        <div className="faq__aside">
          <Tag>Questions and Answers</Tag>
          <SplitHeading text={'Everything You\nNeed to Know'} className="h-xl" />
          <Reveal className="faq__contact" delay={0.2}>
            <p>Have a more specific question? Feel free to reach out anytime.</p>
            <a href="#contact" className="link-arrow"><Arrow /> <span>Contact Us</span></a>
          </Reveal>
        </div>
        <ul className="faq__list">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={q} className={`faq__item ${isOpen ? 'is-open' : ''}`} delay={i * 0.03} y={16}>
                <button className="faq__q" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="faq__icon" aria-hidden="true" />
                  {q}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      className="faq__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
