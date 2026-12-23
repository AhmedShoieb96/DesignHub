import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Search, Pencil, Eye, EyeOff, Star, ExternalLink, Images } from 'lucide-react'
import { useStore } from '../store'
import { PageHead, Btn, RowTools, moveItem } from '../ui'
import { CATEGORIES } from '../../content/defaults'
import { translations } from '../../i18n/translations'

export const catLabel = (c) => translations.ar.categories[c] || c

export default function ProjectsList() {
  const { draft, update } = useStore()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')

  const list = draft.projects
    .map((p, index) => ({ p, index }))
    .filter(({ p }) => (cat === 'all' || p.category === cat) &&
      (!q || `${p.title?.ar} ${p.title?.en} ${p.slug}`.toLowerCase().includes(q.toLowerCase())))

  const patch = (i, changes) => update('projects', (arr) => arr.map((p, n) => (n === i ? { ...p, ...changes } : p)))
  const remove = (i) => {
    const p = draft.projects[i]
    if (window.confirm(`حذف مشروع «${p.title?.ar || p.slug}» نهائياً؟`)) update('projects', (arr) => arr.filter((_, n) => n !== i))
  }

  return (
    <>
      <PageHead title='المشاريع' desc={`${draft.projects.length} مشروع — الترتيب هنا هو ترتيب ظهورها في الموقع.`}>
        <Btn variant='primary' icon={Plus} onClick={() => nav('/admin/projects/new')}>مشروع جديد</Btn>
      </PageHead>

      <div className='adm-filters'>
        <label className='adm-search'>
          <Search size={17} />
          <input placeholder='ابحث باسم المشروع…' value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className='adm-chips'>
          {['all', ...CATEGORIES].map((c) => (
            <button key={c} type='button' className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)}>
              {c === 'all' ? 'الكل' : catLabel(c)}
            </button>
          ))}
        </div>
      </div>

      <div className='adm-plist'>
        {list.map(({ p, index }) => (
          <article key={p.slug} className={`adm-prow ${p.hidden ? 'is-hidden' : ''}`}>
            <Link to={`/admin/projects/${p.slug}`} className='adm-prow__img'>
              {p.images?.[0] ? <img src={p.images[0].thumb || p.images[0].src} alt='' loading='lazy' /> : <Images />}
            </Link>
            <div className='adm-prow__body'>
              <Link to={`/admin/projects/${p.slug}`} className='adm-prow__title'>{p.title?.ar || 'بدون عنوان'}</Link>
              <div className='adm-prow__meta'>
                <span className='adm-tag'>{catLabel(p.category)}</span>
                <span><Images size={13} /> {p.images?.length || 0}</span>
                {p.featured && <span className='adm-tag adm-tag--gold'><Star size={12} /> مميز</span>}
                {p.hidden && <span className='adm-tag adm-tag--muted'><EyeOff size={12} /> مخفي</span>}
              </div>
            </div>
            <div className='adm-prow__actions'>
              <Btn icon={p.featured ? Star : Star} className={p.featured ? 'is-on' : ''} title='مشروع مميز' onClick={() => patch(index, { featured: !p.featured })} />
              <Btn icon={p.hidden ? EyeOff : Eye} title={p.hidden ? 'إظهار' : 'إخفاء'} onClick={() => patch(index, { hidden: !p.hidden })} />
              <a className='adm-btn adm-btn--ghost' href={`/portfolio/${p.slug}`} target='_blank' rel='noreferrer' title='عرض في الموقع'><ExternalLink size={16} /></a>
              <Btn icon={Pencil} variant='soft' onClick={() => nav(`/admin/projects/${p.slug}`)}>تعديل</Btn>
              {cat === 'all' && !q && (
                <RowTools index={index} length={draft.projects.length} onMove={(a, b) => update('projects', (arr) => moveItem(arr, a, b))} onDelete={() => remove(index)} />
              )}
            </div>
          </article>
        ))}
        {!list.length && <p className='adm-empty'>مفيش مشاريع مطابقة.</p>}
      </div>
    </>
  )
}
