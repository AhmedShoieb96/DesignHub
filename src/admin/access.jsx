import { createContext, useContext } from 'react'
import { Navigate } from 'react-router-dom'

// Dashboard pages an editor can be given. The same ids are checked by the
// database (public.can_edit in supabase/roles.sql) and by api/users.js.
export const PAGES = [
  { id: 'home', label: 'الصفحة الرئيسية والصور' },
  { id: 'projects', label: 'المشاريع' },
  { id: 'services', label: 'الخدمات' },
  { id: 'testimonials', label: 'آراء العملاء' },
  { id: 'team', label: 'المؤسسون' },
  { id: 'texts', label: 'نصوص الموقع' },
  { id: 'settings', label: 'التواصل والإعدادات' },
]

export const ROLES = {
  admin: { label: 'مدير', desc: 'كل الأقسام + إدارة المستخدمين' },
  editor: { label: 'محرر', desc: 'الأقسام اللي تختارها بس' },
}

const AccessContext = createContext({ role: 'admin', pages: [] })

export function AccessProvider({ value, children }) {
  return <AccessContext.Provider value={value}>{children}</AccessContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAccess() {
  const a = useContext(AccessContext)
  return {
    ...a,
    isAdmin: a.role === 'admin',
    can: (page) => a.role === 'admin' || (a.pages || []).includes(page),
  }
}

/** Renders the page only if the user may open it, otherwise back to the overview. */
export function Guard({ page, children }) {
  const { can } = useAccess()
  return can(page) ? children : <Navigate to='/admin' replace />
}
