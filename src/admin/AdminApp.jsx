import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, Navigate, Link } from 'react-router-dom'
import {
  LayoutDashboard, House, FolderKanban, Wrench, MessageSquareQuote, Users, Type, Settings,
  LogOut, ExternalLink, UserCog, Save, Undo2, Loader2, Menu, X, CheckCircle2, AlertCircle,
} from 'lucide-react'
import { supabase, DEMO } from './lib'
import { hasSupabase } from '../content/supabase'
import { AdminStore, useStore } from './store'
import { LogoMark } from '../components/Logo'
import { Btn } from './ui'
import Overview from './pages/Overview'
import HomeEditor from './pages/HomeEditor'
import ProjectsList from './pages/ProjectsList'
import ProjectEditor from './pages/ProjectEditor'
import ServicesEditor from './pages/ServicesEditor'
import TestimonialsEditor from './pages/TestimonialsEditor'
import TeamEditor from './pages/TeamEditor'
import TextsEditor from './pages/TextsEditor'
import SettingsEditor from './pages/SettingsEditor'
import AccountPage from './pages/AccountPage'
import { Login, Setup, NotAllowed } from './pages/Auth'
import { AccessProvider, Guard, useAccess } from './access'
import './admin.css'

// `page` = permission id (see access.jsx); items without one are open to every user.
const NAV = [
  { to: '', end: true, label: 'نظرة عامة', icon: LayoutDashboard },
  { to: 'home', page: 'home', label: 'الصفحة الرئيسية والصور', icon: House },
  { to: 'projects', page: 'projects', label: 'المشاريع', icon: FolderKanban },
  { to: 'services', page: 'services', label: 'الخدمات', icon: Wrench },
  { to: 'testimonials', page: 'testimonials', label: 'آراء العملاء', icon: MessageSquareQuote },
  { to: 'team', page: 'team', label: 'المؤسسون', icon: Users },
  { to: 'texts', page: 'texts', label: 'نصوص الموقع', icon: Type },
  { to: 'settings', page: 'settings', label: 'التواصل والإعدادات', icon: Settings },
  { to: 'account', label: 'الحساب والمستخدمين', icon: UserCog },
]

export default function AdminApp() {
  const [session, setSession] = useState(undefined)
  // null = checking, false = not allowed, { role, pages } = allowed
  const [access, setAccess] = useState(null)

  useEffect(() => {
    const prev = { dir: document.documentElement.dir, lang: document.documentElement.lang }
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'ar'
    document.title = 'لوحة التحكم | Design Hub'
    return () => {
      document.documentElement.dir = prev.dir
      document.documentElement.lang = prev.lang
    }
  }, [])

  useEffect(() => {
    if (!supabase || DEMO) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session || DEMO) { setAccess(null); return }
    supabase
      .from('admins')
      .select('role,pages')
      .eq('email', session.user.email)
      .maybeSingle()
      .then(({ data, error }) => setAccess(!error && data ? { role: data.role || 'admin', pages: data.pages || [] } : false))
  }, [session])

  if (DEMO) {
    // ?demo&role=editor&pages=projects,texts previews the editor view
    const q = new URLSearchParams(window.location.search)
    const demoAccess = q.get('role') === 'editor' ? { role: 'editor', pages: (q.get('pages') || '').split(',').filter(Boolean) } : { role: 'admin', pages: [] }
    return <AccessProvider value={demoAccess}><AdminStore><Shell email='demo@local' /></AdminStore></AccessProvider>
  }
  if (!hasSupabase) return <Setup />
  if (session === undefined || (session && access === null)) return <div className='adm-boot'><Loader2 className='adm-spin' /></div>
  if (!session) return <Login />
  if (!access) return <NotAllowed email={session.user.email} />

  return (
    <AccessProvider value={access}>
      <AdminStore>
        <Shell email={session.user.email} />
      </AdminStore>
    </AccessProvider>
  )
}

function Shell({ email }) {
  const { status, dirty, save, discard, toast, updatedAt } = useStore()
  const [menu, setMenu] = useState(false)
  const { can, role } = useAccess()

  // Ctrl/Cmd + S saves.
  useEffect(() => {
    const h = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save() }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [save])

  return (
    <div className='adm' dir='rtl'>
      <aside className={`adm-side ${menu ? 'is-open' : ''}`}>
        <Link to='/admin' className='adm-side__brand' onClick={() => setMenu(false)}>
          <LogoMark mono />
          <span>
            <strong>Design Hub</strong>
            <small>لوحة التحكم</small>
          </span>
        </Link>
        <nav className='adm-side__nav'>
          {NAV.filter((n) => !n.page || can(n.page)).map(({ to, end, label, icon: Icon }) => (
            <NavLink key={to} to={to ? `/admin/${to}` : '/admin'} end={end} className='adm-side__link' onClick={() => setMenu(false)}>
              <Icon size={19} aria-hidden='true' /> {to === 'account' && role !== 'admin' ? 'حسابي' : label}
            </NavLink>
          ))}
        </nav>
        <div className='adm-side__foot'>
          <a href='/' target='_blank' rel='noopener noreferrer' className='adm-side__link'>
            <ExternalLink size={18} /> عرض الموقع
          </a>
          <button type='button' className='adm-side__link' onClick={() => (DEMO ? sessionStorage.removeItem('dh-demo') : supabase.auth.signOut())}>
            <LogOut size={18} /> تسجيل الخروج
          </button>
          <small className='adm-side__email'>
            <span dir='ltr'>{email}</span> · {role === 'admin' ? 'مدير' : 'محرر'}
          </small>
        </div>
      </aside>
      {menu && <div className='adm-scrim' onClick={() => setMenu(false)} />}

      <div className='adm-main'>
        <header className='adm-top'>
          <button type='button' className='adm-top__menu' onClick={() => setMenu((m) => !m)} aria-label='القائمة'>
            {menu ? <X /> : <Menu />}
          </button>
          <div className='adm-top__status'>
            {dirty.size > 0 ? (
              <span className='adm-pill adm-pill--warn'><AlertCircle size={15} /> تعديلات غير محفوظة ({dirty.size})</span>
            ) : (
              <span className='adm-pill adm-pill--ok'>
                <CheckCircle2 size={15} /> كل التعديلات محفوظة
                {updatedAt && <small> · آخر حفظ {new Date(updatedAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })}</small>}
              </span>
            )}
          </div>
          <div className='adm-top__actions'>
            {dirty.size > 0 && <Btn icon={Undo2} onClick={discard}>إلغاء</Btn>}
            <Btn variant='primary' icon={Save} onClick={save} busy={status.saving} disabled={!dirty.size}>حفظ ونشر</Btn>
          </div>
        </header>

        <main className='adm-content'>
          {status.loading ? (
            <div className='adm-boot adm-boot--inline'><Loader2 className='adm-spin' /> جاري تحميل المحتوى…</div>
          ) : status.error ? (
            <div className='adm-alert'>
              تعذّر تحميل المحتوى: {status.error}
              <br />تأكد إنك شغّلت ملف <code>supabase/setup.sql</code> في Supabase.
            </div>
          ) : (
            <Routes>
              <Route index element={<Overview />} />
              <Route path='home' element={<Guard page='home'><HomeEditor /></Guard>} />
              <Route path='projects' element={<Guard page='projects'><ProjectsList /></Guard>} />
              <Route path='projects/:slug' element={<Guard page='projects'><ProjectEditor /></Guard>} />
              <Route path='services' element={<Guard page='services'><ServicesEditor /></Guard>} />
              <Route path='testimonials' element={<Guard page='testimonials'><TestimonialsEditor /></Guard>} />
              <Route path='team' element={<Guard page='team'><TeamEditor /></Guard>} />
              <Route path='texts' element={<Guard page='texts'><TextsEditor /></Guard>} />
              <Route path='settings' element={<Guard page='settings'><SettingsEditor /></Guard>} />
              <Route path='account' element={<AccountPage email={email} />} />
              <Route path='*' element={<Navigate to='/admin' replace />} />
            </Routes>
          )}
        </main>
      </div>

      {toast && (
        <div key={toast.id} className={`adm-toast adm-toast--${toast.type}`} role='status'>
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />} {toast.msg}
        </div>
      )}
    </div>
  )
}
