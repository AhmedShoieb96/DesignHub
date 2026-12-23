import { Plus } from 'lucide-react'
import { useStore } from '../store'
import { PageHead, Card, Bi, Field, Text, ImageInput, Btn, RowTools, moveItem } from '../ui'

export default function TeamEditor() {
  const { draft, update } = useStore()
  const list = draft.founders
  const set = (i, changes) => update('founders', (arr) => arr.map((x, n) => (n === i ? { ...x, ...changes } : x)))
  const add = () => update('founders', (arr) => [...arr, { name: { ar: '', en: '' }, role: { ar: 'شريك مؤسس', en: 'Co-founder' }, initials: '', photo: '' }])

  return (
    <>
      <PageHead title='المؤسسون والفريق' desc='بيظهروا في صفحة «من نحن». لو مفيش صورة، بتظهر الحروف الأولى من الاسم.'>
        <Btn variant='primary' icon={Plus} onClick={add}>إضافة شخص</Btn>
      </PageHead>

      <div className='adm-grid adm-grid--3'>
        {list.map((f, i) => (
          <Card
            key={i}
            actions={<RowTools index={i} length={list.length} onMove={(a, b) => update('founders', (arr) => moveItem(arr, a, b))} onDelete={() => window.confirm('حذف؟') && update('founders', (arr) => arr.filter((_, n) => n !== i))} />}
          >
            <div className='adm-stack'>
              <ImageInput label='الصورة (اختياري)' value={f.photo} onChange={(photo) => set(i, { photo })} ratio='1 / 1' />
              {f.photo && <Btn variant='danger-ghost' onClick={() => set(i, { photo: '' })}>إزالة الصورة</Btn>}
              <Bi label='الاسم' value={f.name} onChange={(name) => set(i, { name })} />
              <Bi label='المسمى' value={f.role} onChange={(role) => set(i, { role })} />
              <Field label='الحروف الأولى (بالإنجليزي)'>
                <Text value={f.initials} dir='ltr' maxLength={3} onChange={(initials) => set(i, { initials: initials.toUpperCase() })} />
              </Field>
            </div>
          </Card>
        ))}
      </div>
    </>
  )
}
