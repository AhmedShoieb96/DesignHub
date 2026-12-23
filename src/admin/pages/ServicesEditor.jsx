import { useState } from 'react'
import { Plus, ChevronDown, EyeOff, House } from 'lucide-react'
import { useStore } from '../store'
import { PageHead, Card, Bi, Toggle, ImageInput, Btn, RowTools, ResetBtn, moveItem } from '../ui'
import { ICONS, iconFor } from '../../content/icons'
import { CATEGORIES } from '../../content/defaults'
import { catLabel } from './ProjectsList'
import { slugify } from '../lib'

// "includes" is { ar: [..], en: [..] } — edited as one item per line.
const linesToList = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean)

function ServiceForm({ s, set }) {
  const inc = s.includes || { ar: [], en: [] }
  const cats = s.categories === 'all' ? 'all' : s.categories || []
  const toggleCat = (c) => {
    const list = cats === 'all' ? [] : cats
    set({ categories: list.includes(c) ? list.filter((x) => x !== c) : [...list, c] })
  }

  return (
    <div className='adm-svc-form'>
      <div className='adm-split'>
        <div className='adm-split__main adm-stack'>
          <Bi label='اسم الخدمة' value={s.title} onChange={(title) => set({ title })} />
          <Bi label='الجملة المختصرة' value={s.tagline} onChange={(tagline) => set({ tagline })} />
          <Bi label='وصف الخدمة' value={s.intro} onChange={(intro) => set({ intro })} multiline rows={4} />
          <Bi
            label='الخدمة بتشمل (كل بند في سطر)'
            value={{ ar: (inc.ar || []).join('\n'), en: (inc.en || []).join('\n') }}
            onChange={(v) => set({ includes: { ar: linesToList(v.ar), en: linesToList(v.en) } })}
            multiline
            rows={6}
          />
        </div>
        <div className='adm-split__side adm-stack'>
          <ImageInput label='صورة الخدمة' value={s.image} onChange={(image) => set({ image })} ratio='4 / 3.3' />
          <div>
            <span className='adm-field__label'>الأيقونة</span>
            <div className='adm-icons'>
              {Object.entries(ICONS).map(([name, Icon]) => (
                <button key={name} type='button' className={s.icon === name ? 'is-active' : ''} onClick={() => set({ icon: name })} title={name}>
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>
          <Toggle label='تظهر في الصفحة الرئيسية' checked={s.home} onChange={(home) => set({ home })} />
          <Toggle label='إخفاء الخدمة' checked={s.hidden} onChange={(hidden) => set({ hidden })} />
          <div>
            <span className='adm-field__label'>المشاريع المرتبطة بالخدمة</span>
            <div className='adm-checks'>
              <label><input type='checkbox' checked={cats === 'all'} onChange={(e) => set({ categories: e.target.checked ? 'all' : [] })} /> المشاريع المميزة من كل الأقسام</label>
              {CATEGORIES.map((c) => (
                <label key={c}><input type='checkbox' disabled={cats === 'all'} checked={cats !== 'all' && cats.includes(c)} onChange={() => toggleCat(c)} /> {catLabel(c)}</label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ServicesEditor() {
  const { draft, update } = useStore()
  const [open, setOpen] = useState(null)
  const services = draft.services

  const set = (i) => (changes) => update('services', (arr) => arr.map((x, n) => (n === i ? { ...x, ...changes } : x)))
  const add = () => {
    const slug = `service-${Date.now().toString(36)}`
    update('services', (arr) => [
      ...arr,
      { slug, icon: 'Layers', image: '', categories: [], home: false, hidden: false, title: { ar: 'خدمة جديدة', en: 'New service' }, tagline: { ar: '', en: '' }, intro: { ar: '', en: '' }, includes: { ar: [], en: [] } },
    ])
    setOpen(slug)
  }
  const remove = (i) => window.confirm('حذف الخدمة دي؟') && update('services', (arr) => arr.filter((_, n) => n !== i))

  return (
    <>
      <PageHead title='الخدمات' desc='الترتيب هنا هو ترتيب الظهور في الموقع. أول 4 خدمات عليها «تظهر في الرئيسية» بتتعرض في الصفحة الرئيسية.'>
        <ResetBtn section='services' />
        <Btn variant='primary' icon={Plus} onClick={add}>خدمة جديدة</Btn>
      </PageHead>

      <div className='adm-accordion'>
        {services.map((s, i) => {
          const Icon = iconFor(s.icon)
          const isOpen = open === s.slug
          return (
            <Card key={s.slug} className={`adm-acc ${isOpen ? 'is-open' : ''}`}>
              <div className='adm-acc__head'>
                <button type='button' className='adm-acc__toggle' onClick={() => setOpen(isOpen ? null : s.slug)}>
                  <span className='adm-acc__icon'><Icon size={20} /></span>
                  <span className='adm-acc__title'>
                    <strong>{s.title?.ar}</strong>
                    <small>{s.tagline?.ar}</small>
                  </span>
                  {s.home && <span className='adm-tag'><House size={12} /> الرئيسية</span>}
                  {s.hidden && <span className='adm-tag adm-tag--muted'><EyeOff size={12} /> مخفية</span>}
                  <ChevronDown size={18} className='adm-acc__chev' />
                </button>
                <RowTools index={i} length={services.length} onMove={(a, b) => update('services', (arr) => moveItem(arr, a, b))} onDelete={() => remove(i)} />
              </div>
              {isOpen && (
                <>
                  <ServiceForm s={s} set={set(i)} />
                  <p className='adm-field__hint'>
                    رابط الخدمة: <span dir='ltr'>/services/{s.slug}</span>
                    {s.slug.startsWith('service-') && s.title?.en && (
                      <> — <button type='button' className='adm-link' onClick={() => set(i)({ slug: slugify(s.title.en) || s.slug })}>اجعل الرابط من الاسم الإنجليزي</button></>
                    )}
                  </p>
                </>
              )}
            </Card>
          )
        })}
      </div>
    </>
  )
}
