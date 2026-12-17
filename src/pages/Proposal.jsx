import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll } from 'framer-motion'
import { Check, Clock3 } from 'lucide-react'

// Developer proposal page. Not linked from the site menu. Open it at  #/proposal
// Update the numbers below if the agreed price, schedule or payment split changes.
const PRICE = 18000
const SCOPE = [
  'Multi-page website: Home, About, Services, Team and Contact',
  'Orange and dark blue design built around the company logo',
  'Original animated Filipino house scene with pets and trees',
  'Faint building backdrop drawn from scratch, with no copyrighted images',
  'Promotional video section (YouTube, TikTok, Facebook or uploaded file)',
  'Admin page with secure login to edit the tagline, video, text, team photos and contact details',
  'YouTube and TikTok added to the social links',
  'Responsive layouts for desktop, tablet and mobile',
  'Online setup on GitHub Pages and Supabase, with help connecting a domain',
  'Source-code handover',
]
const STEPS = [
  ['Discovery and content', 'Collect the logo, text, photos and video from the client.'],
  ['Design direction', 'Present the look and refine it with the client.'],
  ['Development and admin', 'Build the pages, animations and the admin page.'],
  ['Review and launch', 'Final checks, domain connection and handover.'],
]
const PAYMENTS = [
  { pct: 50, label: 'Project kickoff' },
  { pct: 30, label: 'Design approval' },
  { pct: 20, label: 'Final delivery' },
]
const peso = (n) => `₱${n.toLocaleString('en-PH')}`

function CountUp({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, reduce])
  return <span ref={ref}>{peso(v)}</span>
}

export default function Proposal() {
  const reduce = useReducedMotion()
  const tl = useRef(null)
  const { scrollYProgress } = useScroll({ target: tl, offset: ['start 75%', 'end 60%'] })
  const payRef = useRef(null)
  const payIn = useInView(payRef, { once: true, margin: '-60px' })

  return (
    <section className="proposal">
      <div className="wrap">
        <div className="proposal-head">
          <div>
            <p className="kicker">Website project proposal</p>
            <h1>Orange Square Realty Corporation website with admin page</h1>
          </div>
          <div className="price">
            <small>Project investment</small>
            <b><CountUp to={PRICE} /></b>
            <span>One-time development fee</span>
          </div>
        </div>

        <div className="proposal-grid">
          <div className="panel">
            <h2>Project scope</h2>
            <ul className="scope">{SCOPE.map((x) => <li key={x}><Check size={16} />{x}</li>)}</ul>
          </div>
          <div className="panel">
            <h2>Project schedule</h2>
            <div className="timeline" ref={tl}>
              <span className="tl-track" />
              <motion.span className="tl-fill" style={{ scaleY: reduce ? 1 : scrollYProgress }} />
              {STEPS.map(([t, d], i) => (
                <div className="tl-step" key={t}><b>{i + 1}</b><div><strong>{t}</strong><small>{d}</small></div></div>
              ))}
            </div>
            <div className="eta"><Clock3 size={18} /> Estimated completion: <b>7–14 working days</b></div>
          </div>
        </div>

        <div className="payments" ref={payRef}>
          <h2>Simple, milestone-based payments</h2>
          <div className="pay-bar" aria-hidden="true">
            {PAYMENTS.map((p, i) => (
              <motion.span key={p.label} className={`pay-seg pay-${i}`}
                initial={reduce ? false : { flexGrow: 0 }}
                animate={{ flexGrow: payIn || reduce ? p.pct : 0 }}
                transition={{ duration: 1.1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }} />
            ))}
          </div>
          <div className="pay-labels">
            {PAYMENTS.map((p) => (
              <div className="pay-label" key={p.label}>
                <b>{p.pct}%</b><span>{peso(Math.round(PRICE * p.pct / 100))}</span><small>{p.label}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="notes">
          <p><strong>Included:</strong> two rounds of revisions.</p>
          <p><strong>Not included:</strong> domain name, paid hosting or storage upgrades, paid third-party tools, and ongoing maintenance.</p>
        </div>
      </div>
    </section>
  )
}
