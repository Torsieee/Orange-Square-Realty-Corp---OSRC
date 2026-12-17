import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Check, ExternalLink, ImagePlus, LogOut, Plus, RotateCcw, Save, Trash2, Upload } from 'lucide-react'
import { useContent } from '../lib/ContentContext.jsx'
import { iconKeys } from '../lib/content.js'
import { parseVideo } from '../components/Video.jsx'
import logoIcon from '../assets/logo-icon.png'

/* ---------- small form pieces ---------- */

function Field({ label, hint, children }) {
  return (
    <label className="afield">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  )
}

const Text = ({ label, hint, value, onChange, ...rest }) => (
  <Field label={label} hint={hint}><input value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...rest} /></Field>
)
const Area = ({ label, hint, value, onChange, rows = 4 }) => (
  <Field label={label} hint={hint}><textarea rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} /></Field>
)
const Lines = ({ label, hint, value, onChange, rows = 5 }) => (
  <Field label={label} hint={hint || 'One item per line.'}>
    <textarea rows={rows} value={(value || []).join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} />
  </Field>
)

function Media({ label, hint, value, onChange, kind = 'image' }) {
  const { upload, mode } = useContent()
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const pick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBusy(true); setErr('')
    try { onChange(await upload(file, kind)) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }

  const isImg = kind === 'image' && value
  return (
    <Field label={label} hint={hint}>
      <div className="media-row">
        {isImg && <img className="media-thumb" src={value} alt="" />}
        <input
          value={value?.startsWith('data:') ? '(image saved in this browser)' : value ?? ''}
          readOnly={value?.startsWith('data:')}
          onChange={(e) => onChange(e.target.value)}
          placeholder={kind === 'video' ? 'Paste a YouTube, TikTok or Facebook link' : 'Paste an image link, or upload'}
        />
        {(kind === 'image' || mode === 'live') && (
          <>
            <button type="button" className="abtn" onClick={() => input.current?.click()} disabled={busy}>
              {kind === 'image' ? <ImagePlus size={16} /> : <Upload size={16} />}{busy ? 'Uploading' : 'Upload'}
            </button>
            <input ref={input} type="file" hidden accept={kind === 'video' ? 'video/*' : 'image/*'} onChange={pick} />
          </>
        )}
        {value && <button type="button" className="abtn abtn-ghost" onClick={() => onChange('')}>Clear</button>}
      </div>
      {kind === 'video' && value && (
        <small className="media-note">
          {parseVideo(value)?.type === 'link' ? 'This link will open in a new tab. YouTube, TikTok and Facebook links play on the page.' : 'This video will play on the home page.'}
        </small>
      )}
      {err && <small className="field-error">{err}</small>}
    </Field>
  )
}

function ListEditor({ items, onChange, makeNew, addLabel, title, children }) {
  const update = (i, patch) => onChange(items.map((it, j) => (j === i ? { ...it, ...patch } : it)))
  const move = (i, d) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const next = [...items];[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }
  return (
    <div className="alist">
      {items.map((it, i) => (
        <fieldset className="aitem" key={i}>
          <legend>{title(it, i)}</legend>
          <div className="aitem-tools">
            <button type="button" className="icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUp size={16} /></button>
            <button type="button" className="icon-btn" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down"><ArrowDown size={16} /></button>
            <button type="button" className="icon-btn danger" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove"><Trash2 size={16} /></button>
          </div>
          {children(it, (patch) => update(i, patch), i)}
        </fieldset>
      ))}
      <button type="button" className="abtn" onClick={() => onChange([...items, makeNew()])}><Plus size={16} />{addLabel}</button>
    </div>
  )
}

/* ---------- login ---------- */

function Login() {
  const { signIn } = useContent()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErr('')
    try { await signIn(email, password) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <section className="admin-login">
      <form className="form login-card" onSubmit={submit}>
        <img src={logoIcon} alt="" width="64" height="64" />
        <h1>Admin sign in</h1>
        <p>Sign in to edit the website.</p>
        <label>Email<input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Password<input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {err && <small className="field-error" role="alert">{err}</small>}
        <button className="btn btn-navy" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button>
        <a className="back-link" href="#/">Back to the website</a>
      </form>
    </section>
  )
}

/* ---------- editor ---------- */

const tabs = [
  ['general', 'Home page'],
  ['products', 'Properties'],
  ['accredited', 'Accredited developers'],
  ['about', 'About'],
  ['services', 'Services'],
  ['team', 'Team'],
  ['faqs', 'FAQs'],
  ['contact', 'Contact and social'],
]

const clean = (draft) => {
  const c = structuredClone(draft)
  const tidy = (a) => (a || []).map((s) => s.trim()).filter(Boolean)
  c.about.objectives = tidy(c.about.objectives)
  c.services = c.services.map((s) => ({ ...s, points: tidy(s.points) }))
  c.partner.points = tidy(c.partner.points)
  c.accredited.items = c.accredited.items.map((d) => ({ ...d, projects: (d.projects || '').split('\n').map((x) => x.trim()).filter(Boolean).join('\n') }))
  return c
}

function Editor() {
  const { content, mode, session, save, signOut, resetDemo } = useContent()
  const [draft, setDraft] = useState(() => structuredClone(content))
  const [tab, setTab] = useState('general')
  const [status, setStatus] = useState({ type: '', msg: '' })
  const [busy, setBusy] = useState(false)

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(content), [draft, content])
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const patch = (section) => (p) => setDraft((d) => ({ ...d, [section]: { ...d[section], ...p } }))
  const setList = (key) => (items) => setDraft((d) => ({ ...d, [key]: items }))
  const hero = patch('hero'), about = patch('about'), contact = patch('contact'), intro = patch('productsIntro'), partner = patch('partner'), accredited = patch('accredited')

  const doSave = async () => {
    setBusy(true); setStatus({ type: '', msg: '' })
    try {
      const next = clean(draft)
      await save(next)
      setDraft(next)
      setStatus({ type: 'ok', msg: mode === 'live' ? 'Saved. The website is updated.' : 'Saved in this browser.' })
    } catch (x) {
      setStatus({ type: 'err', msg: `Could not save: ${x.message}` })
    } finally { setBusy(false) }
  }

  return (
    <section className="admin">
      <div className="wrap">
        <div className="admin-top">
          <div>
            <h1>Website admin</h1>
            <p>{mode === 'live' ? `Signed in as ${session?.user?.email}` : 'Demo mode'}</p>
          </div>
          <div className="admin-actions">
            <a className="abtn abtn-ghost" href="#/" target="_blank" rel="noreferrer"><ExternalLink size={16} />View site</a>
            {mode === 'live'
              ? <button className="abtn abtn-ghost" onClick={signOut}><LogOut size={16} />Sign out</button>
              : <button className="abtn abtn-ghost" onClick={() => { if (confirm('Reset all demo edits?')) { resetDemo(); setDraft(structuredClone(content)); window.location.reload() } }}><RotateCcw size={16} />Reset demo</button>}
          </div>
        </div>

        {mode === 'demo' && (
          <p className="demo-banner">
            <strong>Demo mode.</strong> This admin is not connected to a database yet, so changes are saved only in this browser and visitors will not see them. Connect Supabase (see the README) to make edits go live.
          </p>
        )}

        <div className="admin-layout">
          <nav className="admin-tabs" aria-label="Sections">
            {tabs.map(([k, label]) => (
              <button key={k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)}>{label}</button>
            ))}
          </nav>

          <div className="admin-panel">
            {tab === 'general' && (
              <>
                <h2>Home page</h2>
                <Text label="Tagline" value={draft.hero.tagline} onChange={(v) => hero({ tagline: v })} />
                <Area label="Short description under the tagline" rows={3} value={draft.hero.subtitle} onChange={(v) => hero({ subtitle: v })} />
                <h3>Video</h3>
                <Text label="Video heading" value={draft.hero.videoTitle} onChange={(v) => hero({ videoTitle: v })} />
                <Area label="Video description" rows={2} value={draft.hero.videoText} onChange={(v) => hero({ videoText: v })} />
                <Media kind="video" label="Video" hint="Easiest: upload the video to YouTube or TikTok, then paste the link here." value={draft.hero.videoUrl} onChange={(v) => hero({ videoUrl: v })} />
                {parseVideo(draft.hero.videoUrl)?.type === 'file' && (
                  <Media label="Video cover image (optional)" value={draft.hero.videoPoster} onChange={(v) => hero({ videoPoster: v })} />
                )}
              </>
            )}

            {tab === 'products' && (
              <>
                <h2>Properties we market</h2>
                <Text label="Section heading" value={draft.productsIntro.title} onChange={(v) => intro({ title: v })} />
                <Area label="Short description" rows={2} value={draft.productsIntro.text} onChange={(v) => intro({ text: v })} />
                <ListEditor items={draft.products} onChange={setList('products')} addLabel="Add property type" title={(p, i) => p.title || `Property ${i + 1}`}
                  makeNew={() => ({ icon: 'house', title: '', text: '' })}>
                  {(p, set) => (
                    <>
                      <Field label="Icon">
                        <select value={p.icon} onChange={(e) => set({ icon: e.target.value })}>{iconKeys.map((k) => <option key={k} value={k}>{k}</option>)}</select>
                      </Field>
                      <Text label="Title" value={p.title} onChange={(v) => set({ title: v })} />
                      <Area label="Description" rows={2} value={p.text} onChange={(v) => set({ text: v })} />
                    </>
                  )}
                </ListEditor>
              </>
            )}

            {tab === 'accredited' && (
              <>
                <h2>Accredited developers</h2>
                <p className="admin-note">Shown on the home page, below the properties.</p>
                <Text label="Section heading" value={draft.accredited.title} onChange={(v) => accredited({ title: v })} />
                <Area label="Short description" rows={2} value={draft.accredited.text} onChange={(v) => accredited({ text: v })} />
                <ListEditor items={draft.accredited.items} onChange={(items) => accredited({ items })} addLabel="Add developer" title={(d, i) => d.name || `Developer ${i + 1}`}
                  makeNew={() => ({ name: '', logo: '', link: '', projects: '' })}>
                  {(d, set) => (
                    <>
                      <Text label="Developer name" value={d.name} onChange={(v) => set({ name: v })} />
                      <Media label="Logo (optional)" hint="Without a logo, the first letter of the name is shown." value={d.logo} onChange={(v) => set({ logo: v })} />
                      <Text label="Website link (optional)" value={d.link} onChange={(v) => set({ link: v })} placeholder="https://" />
                      <Lines label="Projects (optional)" hint="One project per line." value={(d.projects || '').split('\n')} onChange={(v) => set({ projects: v.join('\n') })} rows={3} />
                    </>
                  )}
                </ListEditor>
              </>
            )}

            {tab === 'about' && (
              <>
                <h2>About page</h2>
                <Area label="Company description" rows={12} hint="Leave a blank line between paragraphs. The first paragraph is shown larger." value={draft.about.description} onChange={(v) => about({ description: v })} />
                <Area label="Mission" rows={3} value={draft.about.mission} onChange={(v) => about({ mission: v })} />
                <Area label="Vision" rows={3} value={draft.about.vision} onChange={(v) => about({ vision: v })} />
                <Lines label="Core values" hint="One per line, written as Title: description." value={draft.about.objectives} onChange={(v) => about({ objectives: v })} />
                <h3>Who we serve</h3>
                <ListEditor items={draft.about.clients} onChange={(items) => about({ clients: items })} addLabel="Add client group" title={(x, i) => x.title || `Group ${i + 1}`}
                  makeNew={() => ({ title: '', text: '' })}>
                  {(x, set) => (
                    <>
                      <Text label="Title" value={x.title} onChange={(v) => set({ title: v })} />
                      <Area label="Description" rows={3} value={x.text} onChange={(v) => set({ text: v })} />
                    </>
                  )}
                </ListEditor>
              </>
            )}

            {tab === 'services' && (
              <>
                <h2>Services page</h2>
                <ListEditor items={draft.services} onChange={setList('services')} addLabel="Add service" title={(s, i) => s.title || `Service ${i + 1}`}
                  makeNew={() => ({ title: '', text: '', points: [''] })}>
                  {(s, set) => (
                    <>
                      <Text label="Service name" value={s.title} onChange={(v) => set({ title: v })} />
                      <Area label="Description" rows={3} value={s.text} onChange={(v) => set({ text: v })} />
                      <Lines label="What is included" value={s.points} onChange={(v) => set({ points: v })} rows={4} />
                    </>
                  )}
                </ListEditor>
                <h3>Partner with us</h3>
                <Text label="Heading" value={draft.partner.title} onChange={(v) => partner({ title: v })} />
                <Text label="Tagline" value={draft.partner.tagline} onChange={(v) => partner({ tagline: v })} />
                <Area label="Description" rows={3} value={draft.partner.text} onChange={(v) => partner({ text: v })} />
                <Text label="List heading" value={draft.partner.whyTitle} onChange={(v) => partner({ whyTitle: v })} />
                <Lines label="Reasons to partner" value={draft.partner.points} onChange={(v) => partner({ points: v })} />
                <h3>Steps to buying a home</h3>
                <ListEditor items={draft.steps} onChange={setList('steps')} addLabel="Add step" title={(s, i) => `Step ${i + 1}: ${s.title || ''}`}
                  makeNew={() => ({ title: '', text: '' })}>
                  {(s, set) => (
                    <>
                      <Text label="Step title" value={s.title} onChange={(v) => set({ title: v })} />
                      <Text label="Short description" value={s.text} onChange={(v) => set({ text: v })} />
                    </>
                  )}
                </ListEditor>
              </>
            )}

            {tab === 'team' && (
              <>
                <h2>Team page</h2>
                <ListEditor items={draft.team} onChange={setList('team')} addLabel="Add team member" title={(m, i) => m.name || `Person ${i + 1}`}
                  makeNew={() => ({ name: '', role: '', bio: '', photo: '' })}>
                  {(m, set) => (
                    <>
                      <Text label="Name" value={m.name} onChange={(v) => set({ name: v })} />
                      <Text label="Title" value={m.role} onChange={(v) => set({ role: v })} />
                      <Area label="Short bio" rows={3} value={m.bio} onChange={(v) => set({ bio: v })} />
                      <Media label="Photo" hint="A square photo works best." value={m.photo} onChange={(v) => set({ photo: v })} />
                    </>
                  )}
                </ListEditor>
              </>
            )}

            {tab === 'faqs' && (
              <>
                <h2>Frequently asked questions</h2>
                <p className="admin-note">Shown at the top of the Contact page.</p>
                <ListEditor items={draft.faqs} onChange={setList('faqs')} addLabel="Add question" title={(f, i) => `${i + 1}. ${f.q || 'New question'}`}
                  makeNew={() => ({ q: '', a: '' })}>
                  {(f, set) => (
                    <>
                      <Text label="Question" value={f.q} onChange={(v) => set({ q: v })} />
                      <Area label="Answer" rows={6} hint="Leave a blank line between paragraphs. Start a line with “- ” to make a bullet list." value={f.a} onChange={(v) => set({ a: v })} />
                    </>
                  )}
                </ListEditor>
              </>
            )}

            {tab === 'contact' && (
              <>
                <h2>Contact and social media</h2>
                <Text label="Office address" value={draft.contact.address} onChange={(v) => contact({ address: v })} />
                <Text label="Phone" value={draft.contact.phone} onChange={(v) => contact({ phone: v })} />
                <Text label="Email" type="email" value={draft.contact.email} onChange={(v) => contact({ email: v })} hint="Inquiries from the contact form are sent to this address." />
                <Text label="Office hours" value={draft.contact.hours} onChange={(v) => contact({ hours: v })} />
                <Text label="Google Maps link" value={draft.contact.maps} onChange={(v) => contact({ maps: v })} hint="Open your office in Google Maps, click Share, and paste the link here." />
                <h3>Social media links</h3>
                <Text label="Facebook" value={draft.contact.facebook} onChange={(v) => contact({ facebook: v })} placeholder="https://facebook.com/yourpage" />
                <Text label="Instagram" value={draft.contact.instagram} onChange={(v) => contact({ instagram: v })} placeholder="https://instagram.com/yourpage" />
                <Text label="YouTube" value={draft.contact.youtube} onChange={(v) => contact({ youtube: v })} placeholder="https://youtube.com/@yourchannel" />
                <Text label="TikTok" value={draft.contact.tiktok} onChange={(v) => contact({ tiktok: v })} placeholder="https://tiktok.com/@youraccount" />
                <Text label="X (Twitter)" value={draft.contact.twitter} onChange={(v) => contact({ twitter: v })} placeholder="https://x.com/youraccount" />
                <Text label="Threads" value={draft.contact.threads} onChange={(v) => contact({ threads: v })} placeholder="https://threads.com/@youraccount" hint="Leave a link empty to hide that icon." />
              </>
            )}
          </div>
        </div>
      </div>

      <div className="savebar" role="region" aria-label="Save changes">
        <div className="wrap savebar-row">
          <span className={`save-msg ${status.type}`} role="status">
            {status.msg || (dirty ? 'You have unsaved changes.' : 'All changes saved.')}
          </span>
          <button className="btn btn-orange" onClick={doSave} disabled={busy || !dirty}>
            {status.type === 'ok' && !dirty ? <Check size={18} /> : <Save size={18} />}{busy ? 'Saving' : 'Save changes'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default function Admin() {
  const { mode, session } = useContent()
  if (mode === 'live' && !session) return <Login />
  return <Editor />
}
