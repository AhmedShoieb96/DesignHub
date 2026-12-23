import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from './translations'
import { useContent } from '../content/ContentContext'

const STORAGE_KEY = 'dh-lang'
const DEFAULT_LANG = 'ar'
const LanguageContext = createContext(null)

function get(obj, path) {
  return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), obj)
}

export function LanguageProvider({ children }) {
  const { texts } = useContent()
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_LANG
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'en' || stored === 'ar' ? stored : DEFAULT_LANG
  })

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  // t('nav.home') -> UI string; t('footer.rights', { year }) interpolates {{year}}
  const t = useCallback(
    (key, vars) => {
      const value = texts?.[lang]?.[key] || get(translations[lang], key) || get(translations.en, key) || key
      if (typeof value !== 'string' || !vars) return value
      return value.replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{{${k}}}`))
    },
    [lang, texts]
  )

  // L({ ar: '…', en: '…' }) -> picks the current language from a data object
  const L = useCallback((obj) => (obj ? obj[lang] ?? obj.en : ''), [lang])

  const value = useMemo(
    () => ({ lang, setLang, t, L, isRtl: lang === 'ar', toggle: () => setLang((l) => (l === 'en' ? 'ar' : 'en')) }),
    [lang, t, L]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
