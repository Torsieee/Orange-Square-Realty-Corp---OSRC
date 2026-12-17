import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { defaultContent, mergeContent } from './content.js'
import { supabase } from './supabase.js'

const Ctx = createContext(null)
export const useContent = () => useContext(Ctx)

const DEMO_KEY = 'osrc-demo-content'
const MAX_DEMO_IMAGE = 1.5 * 1024 * 1024

const readDemo = () => {
  try { return JSON.parse(localStorage.getItem(DEMO_KEY)) || null } catch { return null }
}

export function ContentProvider({ children }) {
  const mode = supabase ? 'live' : 'demo'
  const [content, setContent] = useState(() => mergeContent(defaultContent, mode === 'demo' ? readDemo() : null))
  const [ready, setReady] = useState(mode === 'demo')
  const [session, setSession] = useState(null)

  // Live mode: load the saved content, but never block the page for more than 4 seconds.
  useEffect(() => {
    if (mode !== 'live') return
    let done = false
    const finish = () => { if (!done) { done = true; setReady(true) } }
    const timer = setTimeout(finish, 4000)
    supabase.from('site_content').select('data').eq('id', 1).maybeSingle()
      .then(({ data }) => { if (data?.data) setContent(mergeContent(defaultContent, data.data)) })
      .catch(() => {})
      .finally(() => { clearTimeout(timer); finish() })
    return () => clearTimeout(timer)
  }, [mode])

  useEffect(() => {
    if (mode !== 'live') return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [mode])

  const save = useCallback(async (next) => {
    if (mode === 'demo') {
      localStorage.setItem(DEMO_KEY, JSON.stringify(next))
      setContent(mergeContent(defaultContent, next))
      return
    }
    const { error } = await supabase.from('site_content').upsert({ id: 1, data: next, updated_at: new Date().toISOString() })
    if (error) throw new Error(error.message)
    setContent(mergeContent(defaultContent, next))
  }, [mode])

  const resetDemo = useCallback(() => {
    localStorage.removeItem(DEMO_KEY)
    setContent(defaultContent)
  }, [])

  const upload = useCallback(async (file, kind = 'image') => {
    if (mode === 'demo') {
      if (kind === 'video') throw new Error('Video upload needs the live admin. For now, paste a YouTube or TikTok link.')
      if (file.size > MAX_DEMO_IMAGE) throw new Error('In demo mode, images must be under 1.5 MB.')
      return new Promise((resolve, reject) => {
        const r = new FileReader()
        r.onload = () => resolve(r.result)
        r.onerror = () => reject(new Error('Could not read that file.'))
        r.readAsDataURL(file)
      })
    }
    const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '')
    const path = `${kind}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error } = await supabase.storage.from('media').upload(path, file, { cacheControl: '3600' })
    if (error) throw new Error(error.message)
    return supabase.storage.from('media').getPublicUrl(path).data.publicUrl
  }, [mode])

  const signIn = useCallback(async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)
  }, [])
  const signOut = useCallback(() => supabase?.auth.signOut(), [])

  const value = useMemo(
    () => ({ content, ready, mode, session, save, upload, signIn, signOut, resetDemo }),
    [content, ready, mode, session, save, upload, signIn, signOut, resetDemo],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
