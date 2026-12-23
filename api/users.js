// Vercel serverless function: manage dashboard users.
//   GET    /api/users                                  → list dashboard users
//   POST   /api/users  {email, password, role, pages}  → create a user (or grant access to an existing one)
//   PATCH  /api/users  {email, role, pages}            → change a user's role / pages
//   DELETE /api/users?email=…                          → remove a user
// Every request must carry the caller's Supabase access token
// (Authorization: Bearer …) and the caller must be an admin (role = 'admin').
// The service-role key stays on the server.

const URL_ = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const ANON = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY

const svc = { apikey: SERVICE, Authorization: `Bearer ${SERVICE}`, 'Content-Type': 'application/json' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PAGES = ['home', 'projects', 'services', 'testimonials', 'team', 'texts', 'settings']

// Normalizes { role, pages } from the request body.
function access(body) {
  const role = body.role === 'editor' ? 'editor' : 'admin'
  const pages = role === 'editor' ? [...new Set((body.pages || []).filter((p) => PAGES.includes(p)))] : []
  return { role, pages }
}

async function sb(path, init = {}) {
  const r = await fetch(`${URL_}${path}`, { ...init, headers: { ...svc, ...(init.headers || {}) } })
  const text = await r.text()
  let body = null
  try { body = text ? JSON.parse(text) : null } catch { body = text }
  return { ok: r.ok, status: r.status, body }
}

const listAdmins = async () => (await sb('/rest/v1/admins?select=email,role,pages&order=email')).body || []

async function findAuthUser(email) {
  for (let page = 1; page <= 20; page++) {
    const { body } = await sb(`/auth/v1/admin/users?page=${page}&per_page=200`)
    const users = body?.users || []
    const hit = users.find((u) => u.email?.toLowerCase() === email)
    if (hit || users.length < 200) return hit || null
  }
  return null
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const fail = (status, error) => res.status(status).json({ error })

  if (!URL_ || !ANON || !SERVICE) return fail(500, 'إعدادات Supabase ناقصة على السيرفر')

  // Who is calling?
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '')
  if (!token) return fail(401, 'سجّل الدخول الأول')
  const me = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: ANON, Authorization: `Bearer ${token}` } })
  if (!me.ok) return fail(401, 'انتهت الجلسة، سجّل الدخول تاني')
  const caller = (await me.json()).email?.toLowerCase()
  const rows = await listAdmins()
  const admins = rows.map((r) => r.email)
  const adminCount = rows.filter((r) => r.role === 'admin').length
  if (!caller || rows.find((r) => r.email === caller)?.role !== 'admin') return fail(403, 'إدارة المستخدمين للمدير بس')
  const parse = () => (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {})

  try {
    if (req.method === 'GET') {
      const users = await Promise.all(
        rows.map(async ({ email, role, pages }) => {
          const u = await findAuthUser(email)
          return { email, role, pages, created_at: u?.created_at || null, last_sign_in_at: u?.last_sign_in_at || null, me: email === caller }
        })
      )
      return res.status(200).json({ users })
    }

    if (req.method === 'POST') {
      const body = parse()
      const { role, pages } = access(body)
      if (role === 'editor' && !pages.length) return fail(400, 'اختار قسم واحد على الأقل للمحرر')
      const email = String(body.email || '').trim().toLowerCase()
      const password = String(body.password || '')
      if (!EMAIL_RE.test(email)) return fail(400, 'الإيميل مش صحيح')
      if (admins.includes(email)) return fail(409, 'المستخدم ده موجود بالفعل')

      let created = false
      if (!(await findAuthUser(email))) {
        if (password.length < 8) return fail(400, 'كلمة المرور لازم تكون 8 حروف على الأقل')
        const r = await sb('/auth/v1/admin/users', {
          method: 'POST',
          body: JSON.stringify({ email, password, email_confirm: true }),
        })
        if (!r.ok) return fail(400, r.body?.msg || r.body?.message || 'تعذّر إنشاء المستخدم')
        created = true
      }
      const ins = await sb('/rest/v1/admins', {
        method: 'POST',
        headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify({ email, role, pages }),
      })
      if (!ins.ok) return fail(500, 'تعذّر إضافة الصلاحية')
      return res.status(201).json({ email, created })
    }

    if (req.method === 'PATCH') {
      const body = parse()
      const email = String(body.email || '').trim().toLowerCase()
      const { role, pages } = access(body)
      const row = rows.find((r) => r.email === email)
      if (!row) return fail(404, 'المستخدم مش موجود')
      if (email === caller) return fail(400, 'مينفعش تغيّر صلاحياتك انت')
      if (role === 'editor' && !pages.length) return fail(400, 'اختار قسم واحد على الأقل للمحرر')
      if (row.role === 'admin' && role !== 'admin' && adminCount <= 1) return fail(400, 'لازم يفضل مدير واحد على الأقل')
      const r = await sb(`/rest/v1/admins?email=eq.${encodeURIComponent(email)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: JSON.stringify({ role, pages }),
      })
      if (!r.ok) return fail(500, 'تعذّر حفظ الصلاحيات')
      return res.status(200).json({ email, role, pages })
    }

    if (req.method === 'DELETE') {
      const email = String(req.query?.email || '').trim().toLowerCase()
      if (!admins.includes(email)) return fail(404, 'المستخدم مش موجود')
      if (email === caller) return fail(400, 'مينفعش تحذف حسابك انت')
      if (rows.find((r) => r.email === email)?.role === 'admin' && adminCount <= 1) return fail(400, 'لازم يفضل مدير واحد على الأقل')

      await sb(`/rest/v1/admins?email=eq.${encodeURIComponent(email)}`, { method: 'DELETE' })
      const u = await findAuthUser(email)
      if (u) await sb(`/auth/v1/admin/users/${u.id}`, { method: 'DELETE' })
      return res.status(200).json({ email })
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE')
    return fail(405, 'Method not allowed')
  } catch (e) {
    return fail(500, e.message || 'حصل خطأ')
  }
}
