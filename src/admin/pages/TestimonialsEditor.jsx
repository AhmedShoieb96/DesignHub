import { Plus } from 'lucide-react'
import { useStore } from '../store'
import { PageHead, Card, Bi, Btn, RowTools, moveItem } from '../ui'

export default function TestimonialsEditor() {
  const { draft, update } = useStore()
  const list = draft.testimonials
  const set = (i, changes) => update('testimonials', (arr) => arr.map((x, n) => (n === i ? { ...x, ...changes } : x)))
  const add = () =>
    update('testimonials', (arr) => [
      ...arr,
      { name: { ar: '', en: '' }, project: { ar: '', en: '' }, quote: { ar: '', en: '' } },
    ])

  return (
    <>
      <PageHead title='آراء العملاء' desc='بتظهر في آخر الصفحة الرئيسية وبتتبدل تلقائياً. اكتب آراء حقيقية من عملاء وافقوا على نشرها.'>
        <Btn variant='primary' icon={Plus} onClick={add}>إضافة رأي</Btn>
      </PageHead>

      {list.map((item, i) => (
        <Card
          key={i}
          title={item.name?.ar || `رأي ${i + 1}`}
          actions={<RowTools index={i} length={list.length} onMove={(a, b) => update('testimonials', (arr) => moveItem(arr, a, b))} onDelete={() => window.confirm('حذف الرأي ده؟') && update('testimonials', (arr) => arr.filter((_, n) => n !== i))} />}
        >
          <div className='adm-stack'>
            <Bi label='الرأي' value={item.quote} onChange={(quote) => set(i, { quote })} multiline rows={3} />
            <div className='adm-grid adm-grid--2'>
              <Bi label='اسم العميل' value={item.name} onChange={(name) => set(i, { name })} />
              <Bi label='نوع المشروع' value={item.project} onChange={(project) => set(i, { project })} />
            </div>
          </div>
        </Card>
      ))}
      {!list.length && <p className='adm-empty'>مفيش آراء. لو القائمة فاضية، القسم هيظهر من غير آراء.</p>}
    </>
  )
}
