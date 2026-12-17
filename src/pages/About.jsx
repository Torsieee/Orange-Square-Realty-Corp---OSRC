import { useContent } from '../lib/ContentContext.jsx'
import { parseBlocks } from '../lib/content.js'
import PageBanner from '../components/PageBanner.jsx'
import logoFull from '../assets/logo-full.png'

export default function About() {
  const { content: c } = useContent()
  const a = c.about
  const [lead, ...rest] = parseBlocks(a.description).filter((b) => b.type === 'p')
  return (
    <>
      <PageBanner title="About us" text={c.company} />

      <section className="section">
        <div className="wrap about-grid">
          <div>
            <h2>Who we are</h2>
            {lead && <p className="lead">{lead.text}</p>}
            {rest.map((p, i) => <p className="about-p" key={i}>{p.text}</p>)}
          </div>
          <img className="about-logo" src={logoFull} alt={`${c.company} logo`} />
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap mv-grid">
          <article className="mv mv-navy">
            <h2>Our vision</h2>
            <p>{a.vision}</p>
          </article>
          <article className="mv mv-orange">
            <h2>Our mission</h2>
            <p>{a.mission}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap objectives">
          <h2>Our core values</h2>
          <ul>
            {a.objectives.map((o, i) => {
              const at = o.indexOf(': ')
              return <li key={`${o}-${i}`}>{at > 0 ? <><strong>{o.slice(0, at)}</strong><span>{o.slice(at + 2)}</span></> : o}</li>
            })}
          </ul>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap mv-grid">
          {a.clients.map((cl, i) => (
            <article className={`mv ${i % 2 ? 'mv-navy' : 'mv-orange'}`} key={`${cl.title}-${i}`}>
              <h2>{cl.title}</h2>
              <p>{cl.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
