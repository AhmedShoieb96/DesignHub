import { useId, useRef, useState } from 'react'
import {
  ImagePlus, Trash2, ChevronRight, ChevronLeft, ChevronUp, ChevronDown, Star, Loader2, Upload, GripVertical, RotateCcw,
} from 'lucide-react'
import { uploadImage } from './lib'
import { useStore } from './store'

export function Card({ title, desc, actions, children, className = '' }) {
  return (
    <section className={`adm-card ${className}`}>
      {(title || actions) && (
        <header className='adm-card__head'>
          <div>
            {title && <h2 className='adm-card__title'>{title}</h2>}
            {desc && <p className='adm-card__desc'>{desc}</p>}
          </div>
          {actions && <div className='adm-card__actions'>{actions}</div>}
        </header>
      )}
      {children}
    </section>
  )
}

export function PageHead({ title, desc, children }) {
  return (
    <div className='adm-pagehead'>
      <div>
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
      </div>
      {children && <div className='adm-pagehead__actions'>{children}</div>}
    </div>
  )
}

export function Field({ label, hint, children, wide }) {
  return (
    <label className={`adm-field ${wide ? 'adm-field--wide' : ''}`}>
      <span className='adm-field__label'>{label}</span>
      {children}
      {hint && <small className='adm-field__hint'>{hint}</small>}
    </label>
  )
}

export function Text({ value, onChange, multiline, rows = 3, dir, ...rest }) {
  const props = { value: value ?? '', onChange: (e) => onChange(e.target.value), dir, className: 'adm-input', ...rest }
  return multiline ? <textarea rows={rows} {...props} /> : <input {...props} />
}

/** Arabic + English inputs side by side for a { ar, en } value. */
export function Bi({ label, value, onChange, multiline, rows, hint }) {
  const v = value || { ar: '', en: '' }
  return (
    <div className='adm-bi'>
      <span className='adm-field__label'>{label}</span>
      <div className='adm-bi__row'>
        <div className='adm-bi__col'>
          <span className='adm-lang'>عربي</span>
          <Text value={v.ar} onChange={(ar) => onChange({ ...v, ar })} multiline={multiline} rows={rows} dir='rtl' />
        </div>
        <div className='adm-bi__col'>
          <span className='adm-lang'>English</span>
          <Text value={v.en} onChange={(en) => onChange({ ...v, en })} multiline={multiline} rows={rows} dir='ltr' />
        </div>
      </div>
      {hint && <small className='adm-field__hint'>{hint}</small>}
    </div>
  )
}

export function Toggle({ checked, onChange, label, desc }) {
  const id = useId()
  return (
    <label className='adm-toggle' htmlFor={id}>
      <input id={id} type='checkbox' checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
      <span className='adm-toggle__track' aria-hidden='true'><span /></span>
      <span className='adm-toggle__text'>
        <strong>{label}</strong>
        {desc && <small>{desc}</small>}
      </span>
    </label>
  )
}

export function Btn({ children, variant = 'ghost', icon: Icon, busy, className = '', ...rest }) {
  return (
    <button type='button' className={`adm-btn adm-btn--${variant} ${className}`} disabled={busy || rest.disabled} {...rest}>
      {busy ? <Loader2 size={16} className='adm-spin' /> : Icon && <Icon size={16} aria-hidden='true' />}
      {children && <span>{children}</span>}
    </button>
  )
}

function useUploader() {
  const { notify } = useStore()
  const [busy, setBusy] = useState(0)
  const run = async (files, onEach) => {
    const list = [...files]
    setBusy(list.length)
    for (const f of list) {
      try {
        onEach(await uploadImage(f))
      } catch (e) {
        notify(`فشل رفع ${f.name}: ${e.message}`, 'error')
      }
      setBusy((n) => n - 1)
    }
  }
  return [busy, run]
}

/** Single image (stores the URL string). */
export function ImageInput({ label, value, onChange, hint, ratio = '16 / 10' }) {
  const ref = useRef(null)
  const [busy, run] = useUploader()
  const [over, setOver] = useState(false)
  const pick = (files) => files?.length && run([files[0]], (r) => onChange(r.src))
  return (
    <div className='adm-image'>
      {label && <span className='adm-field__label'>{label}</span>}
      <div
        className={`adm-image__box ${over ? 'is-over' : ''}`}
        style={{ aspectRatio: ratio }}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files) }}
      >
        {value ? <img src={value} alt='' /> : <span className='adm-image__empty'><ImagePlus size={28} />لا توجد صورة</span>}
        {busy > 0 && <span className='adm-image__busy'><Loader2 className='adm-spin' /> جاري الرفع…</span>}
        <button type='button' className='adm-image__change' onClick={() => ref.current.click()}>
          <Upload size={15} /> {value ? 'تغيير الصورة' : 'رفع صورة'}
        </button>
      </div>
      {hint && <small className='adm-field__hint'>{hint}</small>}
      <input ref={ref} type='file' accept='image/*' hidden onChange={(e) => { pick(e.target.files); e.target.value = '' }} />
    </div>
  )
}

/** Multiple images: [{ src, thumb }]. Drag to reorder; first image = cover. */
export function Gallery({ value = [], onChange, coverLabel = 'الغلاف' }) {
  const ref = useRef(null)
  const [busy, run] = useUploader()
  const [dragFrom, setDragFrom] = useState(null)
  const [over, setOver] = useState(false)
  const items = value

  const move = (from, to) => {
    if (to < 0 || to >= items.length || from === to) return
    const next = [...items]
    const [x] = next.splice(from, 1)
    next.splice(to, 0, x)
    onChange(next)
  }
  const remove = (i) => {
    if (!window.confirm('حذف الصورة دي من المعرض؟')) return
    onChange(items.filter((_, n) => n !== i))
  }
  // Uploads append one by one so progress is visible.
  const add = (files) => {
    let acc = items
    run(files, (img) => { acc = [...acc, img]; onChange(acc) })
  }

  return (
    <div
      className={`adm-gallery ${over ? 'is-over' : ''}`}
      onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setOver(true) } }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { if (e.dataTransfer.files.length) { e.preventDefault(); setOver(false); add(e.dataTransfer.files) } }}
    >
      <div className='adm-gallery__grid'>
        {items.map((img, i) => (
          <figure
            key={img.src + i}
            className={`adm-thumb ${dragFrom === i ? 'is-dragging' : ''}`}
            draggable
            onDragStart={() => setDragFrom(i)}
            onDragEnd={() => setDragFrom(null)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); e.stopPropagation(); if (dragFrom !== null) move(dragFrom, i); setDragFrom(null) }}
          >
            <img src={img.thumb || img.src} alt='' loading='lazy' />
            {i === 0 && <span className='adm-thumb__badge'><Star size={12} /> {coverLabel}</span>}
            <span className='adm-thumb__grip' aria-hidden='true'><GripVertical size={14} /></span>
            <div className='adm-thumb__tools'>
              <button type='button' title='تقديم' onClick={() => move(i, i - 1)} disabled={i === 0}><ChevronRight size={16} /></button>
              {i !== 0 && <button type='button' title={`اجعلها ${coverLabel}`} onClick={() => move(i, 0)}><Star size={15} /></button>}
              <button type='button' title='تأخير' onClick={() => move(i, i + 1)} disabled={i === items.length - 1}><ChevronLeft size={16} /></button>
              <button type='button' title='حذف' className='is-danger' onClick={() => remove(i)}><Trash2 size={15} /></button>
            </div>
          </figure>
        ))}
        <button type='button' className='adm-gallery__add' onClick={() => ref.current.click()} disabled={busy > 0}>
          {busy > 0 ? <><Loader2 className='adm-spin' /> باقي {busy}</> : <><ImagePlus size={26} /> إضافة صور<small>أو اسحبها هنا</small></>}
        </button>
      </div>
      <input ref={ref} type='file' accept='image/*' multiple hidden onChange={(e) => { add(e.target.files); e.target.value = '' }} />
    </div>
  )
}

/** Small up / down / delete controls for list items. */
export function RowTools({ index, length, onMove, onDelete, deleteLabel = 'حذف' }) {
  return (
    <div className='adm-rowtools'>
      <Btn icon={ChevronUp} title='لأعلى' onClick={() => onMove(index, index - 1)} disabled={index === 0} />
      <Btn icon={ChevronDown} title='لأسفل' onClick={() => onMove(index, index + 1)} disabled={index === length - 1} />
      {onDelete && <Btn icon={Trash2} variant='danger-ghost' title={deleteLabel} onClick={onDelete} />}
    </div>
  )
}

export function ResetBtn({ section, label = 'استرجاع المحتوى الأصلي' }) {
  const { resetKey } = useStore()
  return (
    <Btn
      icon={RotateCcw}
      onClick={() => window.confirm('هيرجع القسم ده لمحتواه الأصلي (لازم تضغط حفظ بعدها). متأكد؟') && resetKey(section)}
    >
      {label}
    </Btn>
  )
}

export const moveItem = (arr, from, to) => {
  if (to < 0 || to >= arr.length) return arr
  const next = [...arr]
  const [x] = next.splice(from, 1)
  next.splice(to, 0, x)
  return next
}
