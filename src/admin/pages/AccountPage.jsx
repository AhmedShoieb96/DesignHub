import { useCallback, useEffect, useState } from 'react'
import { KeyRound, UserPlus, Trash2, Eye, EyeOff, Wand2, Copy, Loader2, ShieldCheck } from 'lucide-react'
import { supabase, DEMO } from '../lib'
import { useStore } from '../store'
import { PageHead, Card, Field, Btn } from '../ui'

const fmt = (d) => (d ? new Date(d).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : '—')

function genPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
  const a = crypto.getRandomValues(new Uint32Array(12))
  return [...a].map((n) => chars[n % chars.length]).join('') + '#' + (a[0] % 90 + 10)
}

function PasswordInput({ value, onChange, placeholder, autoComplete }) {
  const [show, setShow] = useState(false)
  return (
    <div className='adm-pass'>
      <input
        className='adm-input'
        type={show ? 'text' : 'password'}
        dir='ltr'
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type='button' className='adm-pass__eye' onClick={() => setShow((s) => !s)} aria-label={show ? 'إخفاء' : 'إظهار'}>
        {show ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  )
}

async function api(method, { body, query = '' } = {}) {
  const { data } = await supabase.auth.getSession()
  const r = await fetch(`/api/users${query}`, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session?.access_token || ''}` },
    body: body ? JSON.stringify(body) : undefined,
  })
  const json = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(json.error || `خطأ ${r.status}`)
  return json
}

// ---------------- Change my password ----------------
function ChangePassword({ email }) {
  const { notify } = useStore()
  const [cur, setCur] = useState('')
  const [next, setNext] = useState('')
  const [again, setAgain] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    if (next.length < 8) return setErr('كلمة المرور الجديدة لازم تكون 8 حروف على الأقل')
    if (next !== again) return setErr('كلمتين المرور الجداد مش متطابقين')
    if (next === cur) return setErr('اختار كلمة مرور مختلفة عن الحالية')
    setBusy(true)
    try {
      if (!DEMO) {
        const check = await supabase.auth.signInWithPassword({ email, password: cur })
        if (check.error) throw new Error('كلمة المرور الحالية غلط')
        const { error } = await supabase.auth.updateUser({ password: next })
        if (error) throw new Error(error.message)
      }
      setCur(''); setNext(''); setAgain('')
      notify('تم تغيير كلمة المرور ✓')
    } catch (e2) {
      setErr(e2.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title='تغيير كلمة المرور' desc={<>للحساب <b dir='ltr'>{email}</b></>}>
      <form className='adm-stack' onSubmit={submit}>
        <input type='email' value={email} autoComplete='username' readOnly hidden />
        <div className='adm-grid adm-grid--3'>
          <Field label='كلمة المرور الحالية'>
            <PasswordInput value={cur} onChange={setCur} autoComplete='current-password' />
          </Field>
          <Field label='كلمة المرور الجديدة' hint='8 حروف على الأقل'>
            <PasswordInput value={next} onChange={setNext} autoComplete='new-password' />
          </Field>
          <Field label='تأكيد كلمة المرور الجديدة'>
            <PasswordInput value={again} onChange={setAgain} autoComplete='new-password' />
          </Field>
        </div>
        {err && <p className='adm-form-error'>{err}</p>}
        <div>
          <Btn type='submit' variant='primary' icon={KeyRound} busy={busy} disabled={!cur || !next || !again}>تغيير كلمة المرور</Btn>
        </div>
      </form>
    </Card>
  )
}

// ---------------- Users ----------------
function Users({ email: myEmail }) {
  const { notify } = useStore()
  const [users, setUsers] = useState(null)
  const [loadErr, setLoadErr] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newPass, setNewPass] = useState('')
  const [busy, setBusy] = useState(false)
  const [removing, setRemoving] = useState('')
  const [err, setErr] = useState('')
  const [created, setCreated] = useState(null)

  const load = useCallback(async () => {
    setLoadErr('')
    if (DEMO) { setUsers((u) => u || [{ email: myEmail, me: true, created_at: new Date().toISOString(), last_sign_in_at: new Date().toISOString() }]); return }
    try { setUsers((await api('GET')).users) } catch (e) { setLoadErr(e.message) }
  }, [myEmail])

  useEffect(() => { load() }, [load])

  const add = async (e) => {
    e.preventDefault()
    setErr('')
    const email = newEmail.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr('اكتب إيميل صحيح')
    if (newPass.length < 8) return setErr('كلمة المرور لازم تكون 8 حروف على الأقل')
    setBusy(true)
    try {
      if (DEMO) setUsers((u) => [...u, { email, created_at: new Date().toISOString() }])
      else { await api('POST', { body: { email, password: newPass } }); await load() }
      setCreated({ email, password: newPass })
      setNewEmail(''); setNewPass('')
      notify('تمت إضافة المستخدم ✓')
    } catch (e2) {
      setErr(e2.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (email) => {
    if (!window.confirm(`حذف المستخدم ${email}؟ مش هيقدر يدخل لوحة التحكم تاني.`)) return
    setRemoving(email)
    try {
      if (DEMO) setUsers((u) => u.filter((x) => x.email !== email))
      else { await api('DELETE', { query: `?email=${encodeURIComponent(email)}` }); await load() }
      notify('تم حذف المستخدم')
    } catch (e) {
      notify(e.message, 'error')
    } finally {
      setRemoving('')
    }
  }

  const copy = (text) => navigator.clipboard?.writeText(text).then(() => notify('تم النسخ ✓'))

  return (
    <>
      <Card title='المستخدمين' desc='كل اللي هنا يقدروا يدخلوا لوحة التحكم ويعدّلوا الموقع.'>
        {loadErr ? (
          <p className='adm-form-error'>{loadErr}</p>
        ) : !users ? (
          <div className='adm-boot adm-boot--inline'><Loader2 className='adm-spin' /> جاري التحميل…</div>
        ) : (
          <ul className='adm-users'>
            {users.map((u) => (
              <li key={u.email} className='adm-user'>
                <span className='adm-user__avatar'>{u.email[0].toUpperCase()}</span>
                <div className='adm-user__body'>
                  <strong dir='ltr'>{u.email}</strong>
                  <small>آخر دخول: {fmt(u.last_sign_in_at)} · اتضاف: {fmt(u.created_at)}</small>
                </div>
                {u.me ? (
                  <span className='adm-tag'><ShieldCheck size={14} /> انت</span>
                ) : (
                  <Btn variant='danger-ghost' icon={Trash2} busy={removing === u.email} onClick={() => remove(u.email)}>حذف</Btn>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title='إضافة مستخدم جديد' desc='اكتب إيميله واختار له كلمة مرور، وابعتهم له. يقدر يغيّر كلمة المرور بعد ما يدخل.'>
        <form className='adm-stack' onSubmit={add}>
          <div className='adm-grid adm-grid--2'>
            <Field label='الإيميل'>
              <input className='adm-input' type='email' dir='ltr' value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder='name@example.com' autoComplete='off' />
            </Field>
            <Field label='كلمة المرور'>
              <div className='adm-pass-row'>
                <PasswordInput value={newPass} onChange={setNewPass} autoComplete='new-password' />
                <Btn icon={Wand2} onClick={() => setNewPass(genPassword())}>توليد</Btn>
              </div>
            </Field>
          </div>
          {err && <p className='adm-form-error'>{err}</p>}
          <div>
            <Btn type='submit' variant='primary' icon={UserPlus} busy={busy} disabled={!newEmail || !newPass}>إضافة المستخدم</Btn>
          </div>
        </form>

        {created && (
          <div className='adm-created'>
            <p><b>تم إنشاء الحساب.</b> ابعت البيانات دي للمستخدم (مش هتظهر تاني):</p>
            <div className='adm-created__row'>
              <code dir='ltr'>{created.email}</code>
              <code dir='ltr'>{created.password}</code>
              <Btn icon={Copy} onClick={() => copy(`الرابط: ${window.location.origin}/admin\nالإيميل: ${created.email}\nكلمة المرور: ${created.password}`)}>نسخ البيانات</Btn>
            </div>
          </div>
        )}
      </Card>
    </>
  )
}

export default function AccountPage({ email }) {
  return (
    <>
      <PageHead title='الحساب والمستخدمين' desc='غيّر كلمة المرور بتاعتك، وضيف أو احذف الناس اللي تقدر تدخل لوحة التحكم.' />
      <ChangePassword email={email} />
      <Users email={email} />
    </>
  )
}
