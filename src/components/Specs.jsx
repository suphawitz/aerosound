import { SPECS } from '../data'
import { Tag, SplitHeading, Reveal } from './ui'

export default function Specs() {
  return (
    <section className="specs" id="specs">
      <div className="container specs__grid">
        <div className="specs__aside">
          <div className="specs__sticky">
            <Tag>Technical Specs</Tag>
            <SplitHeading text={'Engineered\nwith Purpose'} className="h-xl" />
            <Reveal as="p" className="specs__intro" delay={0.2}>
              Every component is tuned with care to deliver <strong>consistent performance, comfort, and reliability</strong> in any environment.
            </Reveal>
          </div>
        </div>
        <div className="specs__list">
          {SPECS.map((g) => (
            <Reveal key={g.group} className="spec-group">
              <h3 className="spec-group__title"><span className="dot" />{g.group}</h3>
              <ul>
                {g.items.map(([t, d]) => (
                  <li key={t}>
                    <b>{t}</b>
                    {d && <span>{d}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
