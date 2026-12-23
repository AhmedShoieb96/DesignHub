import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_ANON_KEY, hasSupabase, MEDIA_BUCKET } from '../content/supabase'

export const supabase = hasSupabase ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null

// Dev-only demo mode (/admin?demo): no login, nothing is saved or uploaded.
export const DEMO = (() => {
  if (!import.meta.env.DEV || typeof window === 'undefined') return false
  if (new URLSearchParams(window.location.search).has('demo')) sessionStorage.setItem('dh-demo', '1')
  return sessionStorage.getItem('dh-demo') === '1'
})()

// ---------- Image upload: resized + converted to WebP in the browser ----------
async function toWebp(file, maxPx, quality) {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, maxPx / Math.max(bmp.width, bmp.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bmp.width * scale)
  canvas.height = Math.round(bmp.height * scale)
  canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height)
  bmp.close?.()
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('تعذّر تحويل الصورة'))), 'image/webp', quality)
  )
}

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

async function put(path, blob, contentType) {
  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, blob, { contentType, cacheControl: '31536000', upsert: false })
  if (error) throw new Error(error.message)
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl
}

/** Uploads an image as a large WebP (max 2000px) + a thumbnail (720px). */
export async function uploadImage(file, folder = 'uploads') {
  if (!file.type.startsWith('image/')) throw new Error('الملف ليس صورة')
  if (DEMO) { const u = URL.createObjectURL(file); return { src: u, thumb: u } }
  const id = `${folder}/${uid()}`
  const [big, small] = await Promise.all([toWebp(file, 2000, 0.82), toWebp(file, 720, 0.74)])
  const [src, thumb] = await Promise.all([
    put(`${id}.webp`, big, 'image/webp'),
    put(`${id}-sm.webp`, small, 'image/webp'),
  ])
  return { src, thumb }
}

/** Uploads any file as-is (used for videos). */
export async function uploadFile(file, folder = 'videos') {
  if (DEMO) return URL.createObjectURL(file)
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase()
  return put(`${folder}/${uid()}.${ext}`, file, file.type || 'application/octet-stream')
}

export const slugify = (s) =>
  (s || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60)
