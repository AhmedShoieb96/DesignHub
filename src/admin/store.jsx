import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { supabase, DEMO } from './lib'
import { CONTENT_TABLE } from '../content/supabase'
import { defaultContent, CONTENT_KEYS } from '../content/defaults'
import { mergeContent } from '../content/ContentContext'

const StoreContext = createContext(null)

// Holds a working copy (draft) of all site content. Editors change the draft;
// "حفظ" writes only the changed sections to Supabase.
export function AdminStore({ children }) {
  const [published, setPublished] = useState(null)
  const [draft, setDraft] = useState(null)
  const [dirty, setDirty] = useState(() => new Set())
  const [updatedAt, setUpdatedAt] = useState(null)
  const [status, setStatus] = useState({ loading: true, saving: false, error: null })
  const [toast, setToast] = useState(null)

  const notify = useCallback((msg, type = 'ok') => {
    setToast({ msg, type, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(id)
  }, [toast])

  const load = useCallback(async () => {
    setStatus((s) => ({ ...s, loading: true, error: null }))
    const { data, error } = DEMO
      ? { data: [], error: null }
      : await supabase.from(CONTENT_TABLE).select('key,data,updated_at')
    if (error) {
      setStatus({ loading: false, saving: false, error: error.message })
      return
    }
    const saved = Object.fromEntries(data.map((r) => [r.key, r.data]))
    const latest = data.map((r) => r.updated_at).sort().pop() || null
    const merged = mergeContent(defaultContent, saved)
    setPublished(merged)
    setDraft(structuredClone(merged))
    setDirty(new Set())
    setUpdatedAt(latest)
    setStatus({ loading: false, saving: false, error: null })
  }, [])

  useEffect(() => { load() }, [load])

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty.size) return
    const h = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  /** update('projects', (old) => newValue) or update('projects', newValue) */
  const update = useCallback((key, value) => {
    if (!CONTENT_KEYS.includes(key)) throw new Error(`Unknown content key: ${key}`)
    setDraft((d) => ({ ...d, [key]: typeof value === 'function' ? value(d[key]) : value }))
    setDirty((s) => new Set(s).add(key))
  }, [])

  const save = useCallback(async () => {
    if (!dirty.size) return
    setStatus((s) => ({ ...s, saving: true }))
    const now = new Date().toISOString()
    const rows = [...dirty].map((key) => ({ key, data: draft[key], updated_at: now }))
    const { error } = DEMO ? { error: null } : await supabase.from(CONTENT_TABLE).upsert(rows)
    if (error) {
      setStatus((s) => ({ ...s, saving: false }))
      notify(`لم يتم الحفظ: ${error.message}`, 'error')
      return
    }
    try { localStorage.removeItem('dh-content-v1') } catch { /* ignore */ }
    setPublished(structuredClone(draft))
    setDirty(new Set())
    setUpdatedAt(now)
    setStatus((s) => ({ ...s, saving: false }))
    notify('تم الحفظ ✓ التعديلات ظاهرة على الموقع الآن')
  }, [dirty, draft, notify])

  const discard = useCallback(() => {
    setDraft(structuredClone(published))
    setDirty(new Set())
    notify('تم إلغاء التعديلات')
  }, [published, notify])

  /** Restores one section to the built-in default (still needs Save). */
  const resetKey = useCallback((key) => update(key, structuredClone(defaultContent[key])), [update])

  const value = useMemo(
    () => ({ draft, update, save, discard, resetKey, dirty, status, updatedAt, notify, toast, reload: load }),
    [draft, update, save, discard, resetKey, dirty, status, updatedAt, notify, toast, load]
  )
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext)
