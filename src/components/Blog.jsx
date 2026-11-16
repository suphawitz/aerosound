import { motion } from 'framer-motion'
import { POSTS } from '../data'
import { Tag, SplitHeading, Reveal, Arrow, EASE } from './ui'

export default function Blog() {
  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="blog__head">
          <div>
            <Tag>Blog</Tag>
            <SplitHeading text={'The Craft of\nListening'} className="h-xl" />
          </div>
          <Reveal as="p" className="blog__intro" delay={0.15}>
            A closer look at how careful engineering and design come together to create <strong>immersive audio experiences.</strong>
          </Reveal>
        </div>

        <div className="posts">
          {POSTS.map((p, i) => (
            <article key={p.title} className="post">
              <Reveal className="post__text">
                <span className="post__meta"><span className="dot" />{p.date}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <a href="#blog" className="link-arrow"><Arrow /> <span>Read more</span></a>
              </Reveal>
              <motion.a
                href="#blog"
                className="post__media"
                aria-label={`Read ${p.title}`}
                initial={{ clipPath: 'inset(18% 18% 18% 18% round 24px)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 1.2, ease: EASE, delay: i * 0.05 }}
              >
                <img src={p.img} alt="" loading="lazy" />
              </motion.a>
            </article>
          ))}
        </div>

        <Reveal className="blog__more">
          <p>Want more insights? Browse every article.</p>
          <a href="#blog" className="link-arrow"><Arrow /> <span>Read All Articles</span></a>
        </Reveal>
      </div>
    </section>
  )
}
