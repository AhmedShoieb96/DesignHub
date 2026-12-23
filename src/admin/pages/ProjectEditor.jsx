import { useEffect, useRef } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowRight, Trash2, ExternalLink } from 'lucide-react'
import { useStore } from '../store'
import { PageHead, Card, Field, Bi, Toggle, Gallery, Btn } from '../ui'
import { slugify } from '../lib'
import { CATEGORIES } from '../../content/defaults'
import { catLabel } from './ProjectsList'
import { SITE_URL } from '../../data/site'

const blank = (slug) => ({
  slug,
  category: 'interior',
  featured: false,
  hidden: false,
  title: { ar: 'مشروع جديد', en: 'New project' },
  summary: { ar: '', en: '' },
  body: { ar: '', en: '' },
  style: { ar: '', en: '' },
  scope: { ar: '', en: '' },
  images: [],
})

export default function ProjectEditor() {
  const { slug } = useParams()
  const nav = useNavigate()
  const { draft, update } = useStore()
  const created = useRef(false)

  // /admin/projects/new → create a blank project at the top of the list.
  useEffect(() => {
    if (slug !== 'new' || created.current) return
    created.current = true
    const s = `project-${Date.now().toString(36)}`
    update('projects', (arr) => [blank(s), ...arr])
    nav(`/admin/projects/${s}`, { replace: true })
  }, [slug, update, nav])

  const index = draft.projects.findIndex((p) => p.slug === slug)
  if (slug === 'new') return null
  if (index < 0) {
    return (
      <div className='adm-alert'>
        المشروع غير موجود. <Link to='/admin/projects'>الرجوع للمشاريع</Link>
      </div>
    )
  }
  const p = draft.projects[index]
  const set = (changes) => update('projects', (arr) => arr.map((x, n) => (n === index ? { ...x, ...changes } : x)))

  const changeSlug = (v) => {
    const s = slugify(v)
    if (!s) return
    if (draft.projects.some((x, n) => n !== index && x.slug === s)) return
    set({ slug: s })
    nav(`/admin/projects/${s}`, { replace: true })
  }

  const remove = () => {
    if (!window.confirm('حذف المشروع ده نهائياً؟')) return
    update('projects', (arr) => arr.filter((_, n) => n !== index))
    nav('/admin/projects')
  }

  return (
    <>
      <PageHead title={p.title?.ar || 'مشروع'} desc='كل التفاصيل والصور الخاصة بالمشروع.'>
        <Btn icon={ArrowRight} onClick={() => nav('/admin/projects')}>كل المشاريع</Btn>
        <a className='adm-btn adm-btn--ghost' href={`/portfolio/${p.slug}`} target='_blank' rel='noreferrer'><ExternalLink size={16} /> <span>عرض</span></a>
        <Btn icon={Trash2} variant='danger-ghost' onClick={remove}>حذف</Btn>
      </PageHead>

      <div className='adm-split'>
        <div className='adm-split__main'>
          <Card title='صور المشروع' desc='اسحب الصور هنا أو اضغط «إضافة صور». الصورة الأولى هي الغلاف. الصور بتتضغط تلقائياً قبل الرفع.'>
            <Gallery value={p.images} onChange={(images) => set({ images })} />
          </Card>

          <Card title='النصوص'>
            <div className='adm-stack'>
              <Bi label='اسم المشروع' value={p.title} onChange={(title) => set({ title })} />
              <Bi label='وصف قصير' hint='بيظهر في كروت المشاريع وتحت العنوان.' value={p.summary} onChange={(summary) => set({ summary })} multiline rows={3} />
              <Bi label='عن المشروع (تفاصيل)' value={p.body} onChange={(body) => set({ body })} multiline rows={6} />
            </div>
          </Card>
        </div>

        <aside className='adm-split__side'>
          <Card title='الإعدادات'>
            <div className='adm-stack'>
              <Field label='التصنيف'>
                <select className='adm-input' value={p.category} onChange={(e) => set({ category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{catLabel(c)}</option>)}
                </select>
              </Field>
              <Toggle label='مشروع مميز' desc='يظهر في صفحة «مشاريع متكاملة» وأماكن مميزة.' checked={p.featured} onChange={(featured) => set({ featured })} />
              <Toggle label='إخفاء من الموقع' desc='يفضل محفوظ هنا بس مش ظاهر للزوار.' checked={p.hidden} onChange={(hidden) => set({ hidden })} />
              <Bi label='الطابع' value={p.style} onChange={(style) => set({ style })} />
              <Bi label='نطاق العمل' value={p.scope} onChange={(scope) => set({ scope })} />
              <Field label='رابط المشروع (slug)' hint={`${SITE_URL.replace(/^https?:\/\//, '')}/portfolio/${p.slug}`}>
                <input
                  key={p.slug}
                  className='adm-input'
                  dir='ltr'
                  defaultValue={p.slug}
                  onBlur={(e) => changeSlug(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), changeSlug(e.currentTarget.value))}
                />
              </Field>
            </div>
          </Card>
        </aside>
      </div>
    </>
  )
}
