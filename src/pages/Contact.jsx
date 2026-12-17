import { useState } from 'react'
import { MapPin, Phone, Mail, Clock3, Send } from 'lucide-react'
import { useContent } from '../lib/ContentContext.jsx'
import { parseBlocks } from '../lib/content.js'
import PageBanner from '../components/PageBanner.jsx'
import { Socials } from '../components/Icons.jsx'
import officeMap from '../assets/office-map.png'

export default function Contact() {
  const { content: c } = useContent()
  const k = c.contact
  const [form, setForm] = useState({ name: '', email: '', interest: 'House and lot', message: '' })
  const [sent, setSent] = useState(false)
  const set = (f) => (e) => setForm({ ...form, [f]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Inquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.interest}\n\n${form.message}`)
    window.location.href = `mailto:${k.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <PageBanner title="Contact us" text="Tell us what kind of home you have in mind. We will take it from there." />
      <section className="section section-mist" id="faqs">
        <div className="wrap">
          <div className="section-head">
            <h2>Frequently asked questions</h2>
            <p>Answers to common questions about buying a property and processing your housing loan.</p>
          </div>
          <div className="faq">
            {c.faqs.map((f, i) => (
              <details key={`${f.q}-${i}`}>
                <summary>{f.q}</summary>
                <div className="faq-body">
                  {parseBlocks(f.a).map((b, j) => b.type === 'list'
                    ? <ul key={j}>{b.items.map((it, k) => <li key={k}>{it}</li>)}</ul>
                    : <p key={j}>{b.text}</p>)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-info">
            <h2>Let’s talk</h2>
            <ul>
              <li><MapPin size={22} /><span><small>Office</small>{k.address}
                {k.maps && (
                  <a className="contact-map" href={k.maps} target="_blank" rel="noreferrer" aria-label="Open the office location in Google Maps">
                    <img src={officeMap} alt="Map showing the Orange Square Realty Corporation office in Cainta, Rizal" loading="lazy" />
                  </a>
                )}
              </span></li>
              <li><Phone size={22} /><span><small>Phone</small><a href={`tel:${k.phone.replace(/\s/g, '')}`}>{k.phone}</a></span></li>
              <li><Mail size={22} /><span><small>Email</small><a href={`mailto:${k.email}`}>{k.email}</a></span></li>
              <li><Clock3 size={22} /><span><small>Office hours</small>{k.hours}</span></li>
            </ul>
            <h3>Follow us</h3>
            <Socials contact={k} />
          </div>

          <form className="form" onSubmit={submit}>
            <h3>Send an inquiry</h3>
            <label>Your name<input required value={form.name} onChange={set('name')} placeholder="Full name" autoComplete="name" /></label>
            <label>Email address<input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" /></label>
            <label>I’m interested in
              <select value={form.interest} onChange={set('interest')}>
                {c.products.map((p, i) => <option key={`${p.title}-${i}`}>{p.title}</option>)}
                <option>Sales and loan documentation</option>
                <option>Something else</option>
              </select>
            </label>
            <label>Message<textarea rows="4" value={form.message} onChange={set('message')} placeholder="Tell us about your budget, preferred location and timeline." /></label>
            <button className="btn btn-navy" type="submit">Send inquiry <Send size={16} /></button>
            {sent && <small className="form-note">Your email app should open with your inquiry.</small>}
          </form>
        </div>
      </section>
    </>
  )
}
