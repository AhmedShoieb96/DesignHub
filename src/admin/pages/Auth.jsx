import { useState } from 'react'
import { LogIn, Mail, Lock, ShieldAlert, Database } from 'lucide-react'
import { supabase } from '../lib'
import { LogoMark } from '../../components/Logo'

function AuthShell({ children }) {
  return (
    <div className='adm-auth' dir='rtl'>
      <div className='adm-auth__card'>
        <div className='adm-auth__brand'>
          <LogoMark />
          <div>
            <strong>Design Hub</strong>
            <small>لوحة التحكم</small>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error) setError(error.message === 'Invalid login credentials' ? 'البريد أو كلمة المرور غير صحيحة' : error.message)
    setBusy(false)
  }

  return (
    <AuthShell>
      <h1>تسجيل الدخول</h1>
      <p className='adm-auth__lead'>ادخل ببيانات حساب الإدارة.</p>
      <form onSubmit={submit} className='adm-auth__form'>
        <label className='adm-auth__field'>
          <Mail size={18} />
          <input type='email' placeholder='البريد الإلكتروني' value={email} onChange={(e) => setEmail(e.target.value)} dir='ltr' required autoComplete='username' />
        </label>
        <label className='adm-auth__field'>
          <Lock size={18} />
          <input type='password' placeholder='كلمة المرور' value={password} onChange={(e) => setPassword(e.target.value)} dir='ltr' required autoComplete='current-password' />
        </label>
        {error && <p className='adm-auth__error'>{error}</p>}
        <button type='submit' className='adm-btn adm-btn--primary adm-btn--block' disabled={busy}>
          <LogIn size={18} /> {busy ? 'جاري الدخول…' : 'دخول'}
        </button>
      </form>
      <a href='/' className='adm-auth__back'>← الرجوع للموقع</a>
    </AuthShell>
  )
}

export function NotAllowed({ email }) {
  return (
    <AuthShell>
      <ShieldAlert size={40} className='adm-auth__icon' />
      <h1>الحساب ده مش أدمن</h1>
      <p className='adm-auth__lead'>
        الحساب <b dir='ltr'>{email}</b> مسجّل، لكنه مش مضاف في جدول <code>admins</code> في Supabase.
      </p>
      <button type='button' className='adm-btn adm-btn--primary adm-btn--block' onClick={() => supabase.auth.signOut()}>
        تسجيل الخروج
      </button>
    </AuthShell>
  )
}

export function Setup() {
  return (
    <AuthShell>
      <Database size={40} className='adm-auth__icon' />
      <h1>اربط لوحة التحكم بـ Supabase</h1>
      <ol className='adm-steps'>
        <li>اعمل مشروع مجاني على <a href='https://supabase.com' target='_blank' rel='noreferrer'>supabase.com</a>.</li>
        <li>من <b>SQL Editor</b> شغّل ملف <code>supabase/setup.sql</code> (بعد ما تكتب إيميلك في آخر سطر).</li>
        <li>من <b>Authentication → Users</b> اعمل مستخدم بنفس الإيميل وكلمة مرور.</li>
        <li>من <b>Project Settings → API</b> انسخ الـ URL والـ anon key.</li>
        <li>في Vercel (أو ملف <code>.env.local</code>) ضيف:<br /><code dir='ltr'>VITE_SUPABASE_URL</code> و <code dir='ltr'>VITE_SUPABASE_ANON_KEY</code> ثم اعمل Redeploy.</li>
      </ol>
      <a href='/' className='adm-auth__back'>← الرجوع للموقع</a>
    </AuthShell>
  )
}
