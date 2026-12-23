// Supabase connection settings. Set these in Vercel → Project → Settings →
// Environment Variables (and in a local .env file for development):
//   VITE_SUPABASE_URL=https://xxxx.supabase.co
//   VITE_SUPABASE_ANON_KEY=eyJ...
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''
export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

export const CONTENT_TABLE = 'site_content'
export const MEDIA_BUCKET = 'media'

// Lightweight public read (no SDK in the public bundle).
export async function fetchPublishedContent() {
  if (!hasSupabase) return null
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${CONTENT_TABLE}?select=key,data`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
  })
  if (!res.ok) throw new Error(`Content fetch failed: ${res.status}`)
  const rows = await res.json()
  return Object.fromEntries(rows.map((r) => [r.key, r.data]))
}
