import { useMemo, useState } from 'react'
import { Search, RotateCcw } from 'lucide-react'
import { useStore } from '../store'
import { PageHead, Card } from '../ui'
import { translations } from '../../i18n/translations'

const GROUPS = {
  hero: 'السلايدر الرئيسي',
  aboutIntro: 'نبذة الشركة (الرئيسية)',
  servicesSection: 'قسم الخدمات',
  workSection: 'قسم أعمالنا',
  videoBanner: 'بانر الفيديو',
  process: 'رحلة العمل',
  testimonials: 'آراء العملاء',
  cta: 'تواصل معنا / ابدأ مشروعك',
  nav: 'القائمة العلوية',
  common: 'أزرار ونصوص عامة',
  categories: 'تصنيفات المشاريع',
  footer: 'الفوتر',
  about: 'صفحة من نحن',
  servicesPage: 'صفحة الخدمات',
  portfolio: 'صفحة أعمالنا',
  project: 'صفحة المشروع',
  videos: 'صفحة الفيديوهات',
  contactPage: 'صفحة تواصل معنا',
  notFound: 'صفحة 404',
  seo: 'SEO — عناوين جوجل ووصف الصفحات',
}

// Flattens translations.ar into [['hero.title1', 'من فكرة ..'], …]
function flatten(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]
  )
}
const ALL = flatten(translations.ar)
const get = (lang, path) => path.split('.').reduce((o, k) => o?.[k], translations[lang])

export default function TextsEditor() {
  const { draft, update } = useStore()
  const [group, setGroup] = useState('hero')
  const [q, setQ] = useState('')
  const texts = useMemo(() => draft.texts || { ar: {}, en: {} }, [draft.texts])

  const rows = useMemo(() => {
    if (q.trim()) {
      const s = q.trim().toLowerCase()
      return ALL.filter(([path]) => {
        const cur = `${texts.ar?.[path] ?? get('ar', path)} ${texts.en?.[path] ?? get('en', path)}`
        return cur.toLowerCase().includes(s)
      }).map(([p]) => p)
    }
    return ALL.filter(([path]) => path.startsWith(`${group}.`)).map(([p]) => p)
  }, [group, q, texts])

  const setText = (lang, path, value) =>
    update('texts', (t) => {
      const next = { ar: { ...(t?.ar || {}) }, en: { ...(t?.en || {}) } }
      if (value === get(lang, path)) delete next[lang][path]
      else next[lang][path] = value
      return next
    })
  const reset = (path) =>
    update('texts', (t) => {
      const next = { ar: { ...(t?.ar || {}) }, en: { ...(t?.en || {}) } }
      delete next.ar[path]
      delete next.en[path]
      return next
    })

  const edited = (g) => ALL.some(([p]) => p.startsWith(`${g}.`) && (texts.ar?.[p] !== undefined || texts.en?.[p] !== undefined))

  return (
    <>
      <PageHead title='نصوص الموقع' desc='كل جملة في الموقع بالعربي والإنجليزي. اختار القسم أو ابحث عن أي كلمة. {{year}} و {{n}} أرقام بتتحط تلقائياً — سيبها زي ما هي.' />

      <div className='adm-texts'>
        <aside className='adm-texts__groups'>
          <label className='adm-search'>
            <Search size={17} />
            <input placeholder='ابحث في كل النصوص…' value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          {Object.entries(GROUPS).map(([g, label]) => (
            <button key={g} type='button' className={!q && group === g ? 'is-active' : ''} onClick={() => { setGroup(g); setQ('') }}>
              {label}
              {edited(g) && <span className='adm-dot' title='فيه تعديلات' />}
            </button>
          ))}
        </aside>

        <Card className='adm-texts__list' title={q ? `نتائج البحث (${rows.length})` : GROUPS[group]}>
          {rows.map((path) => {
            const ar = texts.ar?.[path] ?? get('ar', path)
            const en = texts.en?.[path] ?? get('en', path)
            const long = Math.max(String(get('ar', path)).length, String(get('en', path)).length) > 70
            const changed = texts.ar?.[path] !== undefined || texts.en?.[path] !== undefined
            return (
              <div key={path} className={`adm-text ${changed ? 'is-changed' : ''}`}>
                <div className='adm-text__key'>
                  <code dir='ltr'>{path}</code>
                  {changed && (
                    <button type='button' onClick={() => reset(path)} title='استرجاع النص الأصلي'>
                      <RotateCcw size={13} /> الأصلي
                    </button>
                  )}
                </div>
                <div className='adm-bi__row'>
                  {[['ar', ar, 'rtl'], ['en', en, 'ltr']].map(([lang, val, dir]) =>
                    long ? (
                      <textarea key={lang} className='adm-input' dir={dir} rows={3} value={val} onChange={(e) => setText(lang, path, e.target.value)} />
                    ) : (
                      <input key={lang} className='adm-input' dir={dir} value={val} onChange={(e) => setText(lang, path, e.target.value)} />
                    )
                  )}
                </div>
              </div>
            )
          })}
          {!rows.length && <p className='adm-empty'>مفيش نتائج.</p>}
        </Card>
      </div>
    </>
  )
}
