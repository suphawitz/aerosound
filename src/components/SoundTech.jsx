import { motion } from 'framer-motion'
import { DRIVER_FEATURES, DSP_FEATURES } from '../data'
import { Tag, SplitHeading, Reveal, Waveform, EASE } from './ui'

function Card({ className = '', children, delay = 0, img, imgAlt = '' }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <motion.article
      className={`tech-card ${className}`}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 60, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {img && (
        <div className="tech-card__media">
          <img src={img} alt={imgAlt} loading="lazy" />
        </div>
      )}
      <div className="tech-card__body">{children}</div>
    </motion.article>
  )
}

export default function SoundTech() {
  return (
    <section className="tech" id="tech">
      <div className="container">
        <div className="tech__head">
          <div>
            <Tag>Sound Tech</Tag>
            <SplitHeading text={'Built Around the\nPhysics of Sound'} className="h-xl" />
          </div>
          <Reveal as="p" className="tech__intro" delay={0.15}>
            Carefully calibrated drivers and smart processing keep things <strong>consistent across genres, volumes, and environments.</strong>
          </Reveal>
        </div>

        <div className="bento">
          <Card className="bento--a light">
            <h3>AeroCore™ Drivers</h3>
            <p className="muted">Built for clarity, control and natural dynamics across the full frequency range.</p>
            <div className="driver-viz" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ animationDelay: `${i * 0.5}s` }} />)}
              <i />
            </div>
            <ul className="bullets">{DRIVER_FEATURES.map((f) => <li key={f}>{f}</li>)}</ul>
          </Card>

          <Card className="bento--b dark" img="/images/tech-drivers.jpg" delay={0.1}>
            <h3>Adaptive Sound Engine</h3>
            <p className="big">Senses your environment, fit and listening habits — then <strong>adjusts sound in real time</strong> for clarity, balance and immersion. No manual tuning.</p>
          </Card>

          <Card className="bento--c dark" img="/images/tech-anc.jpg">
            <h3 className="center-title">Hybrid ANC Architecture</h3>
            <p className="muted center">A calmer, more focused space for commuting, working or deep listening — with cancellation that feels smooth and stable.</p>
          </Card>

          <Card className="bento--d chamber" img="/images/tech-chamber.jpg" delay={0.1}>
            <h3 className="display">Precision Acoustic Chamber</h3>
            <p className="center">A finely tuned architecture <strong>shaping airflow</strong> for clarity, balance and control.</p>
          </Card>

          <Card className="bento--e light">
            <h3>Spatial Listening Matrix™</h3>
            <p className="muted">Precise spatial processing that widens music, film and everyday listening.</p>
            <div className="spatial-viz" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => <span key={i} style={{ animationDelay: `${i * 0.9}s` }} />)}
              <i />
            </div>
          </Card>

          <Card className="bento--f dark" img="/images/tech-latency.jpg" delay={0.1}>
            <h3>Low-Latency Signal Path</h3>
            <p className="muted">Minimal delay from source to sound — instant response for music, video and games.</p>
          </Card>

          <Card className="bento--g dark" img="/images/tech-eq.jpg">
            <h3>Intelligent EQ Profile</h3>
            <p className="big">An EQ engine that keeps <strong>refining your sound profile</strong>, whether you listen casually or critically.</p>
          </Card>

          <Card className="bento--h light" delay={0.1}>
            <h3>AeroSound DSP™</h3>
            <p className="muted">Digital signal processing that respects musical intent while optimizing clarity and balance.</p>
            <Waveform count={70} className="waveform--dsp" seed={3} />
            <ul className="bullets bullets--sm">{DSP_FEATURES.map((f) => <li key={f}>{f}</li>)}</ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
