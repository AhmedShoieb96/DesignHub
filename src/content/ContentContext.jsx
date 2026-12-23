import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultContent, CONTENT_KEYS } from './defaults'
import { fetchPublishedContent, hasSupabase } from './supabase'

const CACHE_KEY = 'dh-content-v1'
const ContentContext = createContext(null)

const isPlainObject = (v) => v && typeof v === 'object' && !Array.isArray(v)

// Saved objects are merged over the defaults (so new fields keep working);
// saved arrays (projects, services…) replace the defaults entirely.
export function mergeContent(base, saved) {
  if (!saved) return base
  const out = { ...base }
  for (const key of CONTENT_KEYS) {
    const v = saved[key]
    if (v === undefined || v === null) continue
    out[key] = isPlainObject(base[key]) && isPlainObject(v) ? deepMerge(base[key], v) : v
  }
  return out
}

function deepMerge(a, b) {
  const out = { ...a }
  for (const [k, v] of Object.entries(b)) {
    out[k] = isPlainObject(a[k]) && isPlainObject(v) ? deepMerge(a[k], v) : v
  }
  return out
}

function readCache() {
  if (typeof window === 'undefined') return null
  try { return JSON.parse(localStorage.getItem(CACHE_KEY)) } catch { return null }
}

// Derived helpers used across the site.
export function withHelpers(c) {
  const projects = c.projects
    .filter((p) => !p.hidden && p.images?.length)
    .map((p) => ({ ...p, cover: p.images[0] }))
  const services = c.services.filter((s) => !s.hidden)
  const phoneDigits = (c.settings.contact.phone || '').replace(/[^\d+]/g, '')
  return {
    ...c,
    projects,
    services,
    contact: { ...c.settings.contact, phoneHref: `tel:${phoneDigits}` },
    social: c.settings.social.filter((s) => s.href),
    featuredProjects: projects.filter((p) => p.featured),
    getProject: (slug) => projects.find((p) => p.slug === slug),
    getService: (slug) => services.find((s) => s.slug === slug),
    projectsIn: (cats) => (cats === 'all' ? projects : projects.filter((p) => cats.includes(p.category))),
  }
}

export function ContentProvider({ children, override }) {
  const [saved, setSaved] = useState(() => (hasSupabase ? readCache() : null))

  useEffect(() => {
    if (override || !hasSupabase) return
    let alive = true
    fetchPublishedContent()
      .then((data) => {
        if (!alive || !data) return
        setSaved(data)
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)) } catch { /* quota */ }
      })
      .catch((e) => console.warn('[content]', e.message))
    return () => { alive = false }
  }, [override])

  const value = useMemo(
    () => withHelpers(mergeContent(defaultContent, override || saved)),
    [saved, override]
  )
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used within ContentProvider')
  return ctx
}
