import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '../lib/ContentContext.jsx'
import HouseScene from '../components/HouseScene.jsx'
import Skyline from '../components/Skyline.jsx'
import Video from '../components/Video.jsx'
import { productIcons } from '../components/Icons.jsx'

// groups developers by their role (for example "In property selling"), keeping the order they were added in
const groupDevs = (items) => {
  const groups = []
  items.forEach((d) => {
    const type = (d.type || '').trim()
    let g = groups.find((x) => x.type === type)
    if (!g) { g = { type, items: [] }; groups.push(g) }
    g.items.push(d)
  })
  return groups
}

export default function Home() {
  const { content: c } = useContent()
  const reduce = useReducedMotion()
  const words = c.hero.tagline.split(' ')

  return (
    <>
      <section className="hero">
        <Skyline className="hero-skyline" opacity={0.07} />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 aria-label={c.hero.tagline}>
              {words.map((w, i) => (
                <span className="mask" key={i} aria-hidden="true">
                  <motion.span
                    initial={reduce ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >{w}&nbsp;</motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              className="hero-sub"
              initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >{c.hero.subtitle}</motion.p>
            <motion.div
              className="hero-actions"
              initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
            >
              <a
                className="btn btn-orange"
                href="#/"
                onClick={(e) => { e.preventDefault(); document.getElementById('properties')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }) }}
              >See what we market <ArrowUpRight size={18} /></a>
              <a className="btn btn-outline" href="#/contact">Talk to us</a>
            </motion.div>
          </div>

          <motion.div
            className="scene-frame"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <HouseScene />
          </motion.div>
        </div>
      </section>

      <section id="properties" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{c.productsIntro.title}</h2>
            <p>{c.productsIntro.text}</p>
          </div>
          <div className="tiles">
            {c.products.map((p, i) => {
              const Icon = productIcons[p.icon] || productIcons.house
              return (
                <a className="tile" href="#/contact" key={`${p.title}-${i}`}>
                  <span className="tile-icon"><Icon size={30} strokeWidth={1.6} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <span className="tile-go"><ArrowUpRight size={20} /></span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {c.accredited.items.length > 0 && (
        <section className="section section-mist">
          <div className="wrap">
            <div className="section-head">
              <h2>{c.accredited.title}</h2>
              <p>{c.accredited.text}</p>
            </div>
            {groupDevs(c.accredited.items).map((g) => (
              <div className="dev-group" key={g.type || 'all'}>
                {g.type && <h3>{g.type}</h3>}
                <div className="devs" style={{ '--n': Math.min(g.items.length, 4) }}>
                  {g.items.map((d, i) => {
                    const projects = (d.projects || '').split('\n').map((x) => x.trim()).filter(Boolean)
                    const body = (
                      <>
                        {d.logo
                          ? <img className="dev-logo" src={d.logo} alt="" loading="lazy" />
                          : <span className="dev-mark" aria-hidden="true">{(d.name || '?').trim().charAt(0).toUpperCase()}</span>}
                        <h3>{d.name}</h3>
                        {!g.type && <small>Accredited developer</small>}
                        {projects.length > 0 && <p>{projects.join(', ')}</p>}
                      </>
                    )
                    return d.link
                      ? <a className="dev" href={d.link} target="_blank" rel="noreferrer" key={`${d.name}-${i}`}>{body}</a>
                      : <div className="dev" key={`${d.name}-${i}`}>{body}</div>
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section section-navy">
        <Skyline color="#ffffff" opacity={0.06} className="section-skyline" />
        <div className="wrap video-grid">
          <div>
            <h2>{c.hero.videoTitle}</h2>
            <p className="on-navy">{c.hero.videoText}</p>
          </div>
          <Video url={c.hero.videoUrl} poster={c.hero.videoPoster} />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-row">
          <h2>Ready to own your home?</h2>
          <a className="btn btn-navy" href="#/contact">Start with a conversation <ArrowUpRight size={18} /></a>
        </div>
      </section>
    </>
  )
}
