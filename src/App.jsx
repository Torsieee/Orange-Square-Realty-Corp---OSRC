import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { ContentProvider, useContent } from './lib/ContentContext.jsx'
import { useRoute } from './lib/router.js'
import { Socials } from './components/Icons.jsx'
import logoFull from './assets/logo-full.png'
import logoFullLight from './assets/logo-full-light.png'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Team from './pages/Team.jsx'
import Contact from './pages/Contact.jsx'
import Proposal from './pages/Proposal.jsx'
import Admin from './pages/Admin.jsx'
import logoIcon from './assets/logo-icon.png'

const nav = [
  ['home', 'Home'],
  ['about', 'About'],
  ['services', 'Services'],
  ['team', 'Team'],
  ['contact', 'Contact'],
]

const pages = { home: Home, about: About, services: Services, team: Team, contact: Contact, proposal: Proposal, admin: Admin }

function Lockup({ light }) {
  return (
    <a href="#/" className={`lockup${light ? ' lockup-light' : ''}`} aria-label="Orange Square Realty Corporation, home">
      <img src={light ? logoFullLight : logoFull} alt="Orange Square Realty Corporation" />
    </a>
  )
}

function Shell() {
  const route = useRoute()
  const reduce = useReducedMotion()
  const { ready, content } = useContent()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useEffect(() => { setOpen(false) }, [route])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const key = pages[route] ? route : 'home'
  const Page = pages[key]
  const isAdmin = key === 'admin'

  if (!ready) {
    return (
      <div className="boot" role="status" aria-live="polite">
        <img src={logoIcon} alt="" width="72" height="72" />
        <p>Loading</p>
      </div>
    )
  }

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <header className={`site-header${scrolled || open ? ' is-solid' : ''}`}>
        <div className="wrap header-row">
          <Lockup />
          <nav className="desktop-nav" aria-label="Main">
            {nav.map(([r, label]) => (
              <a key={r} href={r === 'home' ? '#/' : `#/${r}`} className={key === r ? 'active' : ''} aria-current={key === r ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
          <a className="btn btn-orange header-cta" href="#/contact">Talk to us</a>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div className="mobile-nav" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
              <div className="wrap">
                {nav.map(([r, label]) => (
                  <a key={r} href={r === 'home' ? '#/' : `#/${r}`}>{label}<ArrowUpRight size={16} /></a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={key}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <Page />
        </motion.main>
      </AnimatePresence>

      {!isAdmin && (
        <footer className="footer">
          <div className="wrap footer-row">
            <div>
              <Lockup light />
              <p className="footer-tag">{content.hero.tagline}.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer">
              {nav.map(([r, label]) => <a key={r} href={r === 'home' ? '#/' : `#/${r}`}>{label}</a>)}
            </nav>
            <Socials contact={content.contact} className="socials-light" />
          </div>
          <div className="wrap footer-bottom">
            <span>© {new Date().getFullYear()} {content.company}. All rights reserved.</span>
            <a href="#/admin">Admin</a>
          </div>
        </footer>
      )}
    </>
  )
}

export default function App() {
  return (
    <ContentProvider>
      <Shell />
    </ContentProvider>
  )
}
