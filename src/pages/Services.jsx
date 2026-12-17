import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUpRight, Megaphone, FileText, Handshake } from 'lucide-react'
import { useContent } from '../lib/ContentContext.jsx'
import PageBanner from '../components/PageBanner.jsx'

const icons = [Megaphone, FileText, Handshake]

export default function Services() {
  const { content: c } = useContent()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })

  return (
    <>
      <PageBanner title="Our services" text="Property sales and mortgage processing, from your first inquiry to loan takeout." />

      <section className="section">
        <div className="wrap services-list">
          {c.services.map((s, i) => {
            const Icon = icons[i % icons.length]
            return (
              <article className="service" key={`${s.title}-${i}`}>
                <span className="service-icon"><Icon size={34} strokeWidth={1.5} /></span>
                <div>
                  <h2>{s.title}</h2>
                  <p className="lead-sm">{s.text}</p>
                </div>
                <ul>{s.points.map((p, j) => <li key={`${p}-${j}`}>{p}</li>)}</ul>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <div className="section-head">
            <h2>How buying a home works with us</h2>
            <p>Five clear steps, and we are with you on each one.</p>
          </div>
          <div className="steps" ref={ref}>
            <span className="steps-track" />
            <motion.span className="steps-fill" style={{ scaleY: reduce ? 1 : scrollYProgress }} />
            {c.steps.map((s, i) => (
              <div className="step" key={`${s.title}-${i}`}>
                <b>{i + 1}</b>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </div>
            ))}
          </div>
          <a className="btn btn-navy steps-cta" href="#/contact">Begin your home search <ArrowUpRight size={18} /></a>
        </div>
      </section>

      <section className="section">
        <div className="wrap objectives">
          <div>
            <h2>{c.partner.title}</h2>
            <p className="lead">{c.partner.tagline}</p>
            <p className="lead-sm">{c.partner.text}</p>
          </div>
          <div>
            <h3 className="partner-why">{c.partner.whyTitle}</h3>
            <ul>{c.partner.points.map((p, i) => <li key={`${p}-${i}`}>{p}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  )
}
