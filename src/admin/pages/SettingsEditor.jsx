import { useRef, useState } from 'react'
import { Upload, Loader2 } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaBehance, FaWhatsapp, FaYoutube, FaTiktok, FaLinkedinIn } from 'react-icons/fa'
import { useStore } from '../store'
import { PageHead, Card, Field, Text, Bi, ImageInput, Btn } from '../ui'
import { uploadFile } from '../lib'

const SOCIAL = [
  ['facebook', 'Facebook', FaFacebookF],
  ['instagram', 'Instagram', FaInstagram],
  ['behance', 'Behance', FaBehance],
  ['whatsapp', 'WhatsApp', FaWhatsapp],
  ['youtube', 'YouTube', FaYoutube],
  ['tiktok', 'TikTok', FaTiktok],
  ['linkedin', 'LinkedIn', FaLinkedinIn],
]

export default function SettingsEditor() {
  const { draft, update, notify } = useStore()
  const { contact, social, video } = draft.settings
  const vidRef = useRef(null)
  const [vidBusy, setVidBusy] = useState(false)

  const setContact = (changes) => update('settings', (s) => ({ ...s, contact: { ...s.contact, ...changes } }))
  const setVideo = (changes) => update('settings', (s) => ({ ...s, video: { ...s.video, ...changes } }))
  const hrefOf = (id) => social.find((x) => x.id === id)?.href || ''
  const setSocial = (id, label, href) =>
    update('settings', (s) => {
      const rest = s.social.filter((x) => x.id !== id)
      const order = SOCIAL.map(([k]) => k)
      const next = href ? [...rest, { id, label, href }] : rest
      return { ...s, social: next.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)) }
    })

  const uploadVideo = async (file) => {
    if (!file) return
    if (file.size > 50 * 1024 * 1024) {
      notify('حجم الفيديو أكبر من 50MB. اضغطه الأول أو ارفعه على يوتيوب وحط الرابط.', 'error')
      return
    }
    setVidBusy(true)
    try {
      setVideo({ src: await uploadFile(file) })
      notify('تم رفع الفيديو — اضغط حفظ ونشر')
    } catch (e) {
      notify(`فشل رفع الفيديو: ${e.message}`, 'error')
    }
    setVidBusy(false)
  }

  return (
    <>
      <PageHead title='التواصل والإعدادات' desc='البيانات دي بتظهر في الهيدر والفوتر وصفحة التواصل وزرار الواتساب.' />

      <Card title='بيانات التواصل'>
        <div className='adm-grid adm-grid--3'>
          <Field label='رقم التليفون' hint='بالصيغة الدولية، مثال: +20 106 845 3899'>
            <Text value={contact.phone} dir='ltr' onChange={(phone) => setContact({ phone })} />
          </Field>
          <Field label='رقم الواتساب' hint='أرقام فقط بكود الدولة، مثال: 201068453899'>
            <Text value={contact.whatsapp} dir='ltr' onChange={(v) => setContact({ whatsapp: v.replace(/\D/g, '') })} />
          </Field>
          <Field label='البريد الإلكتروني'>
            <Text value={contact.email} dir='ltr' type='email' onChange={(email) => setContact({ email })} />
          </Field>
        </div>
        <div className='adm-stack adm-mt'>
          <Bi label='العنوان' value={contact.address} onChange={(address) => setContact({ address })} />
          <Bi label='مواعيد العمل' value={contact.hours} onChange={(hours) => setContact({ hours })} />
          <Field label='رابط الموقع على خرائط جوجل' hint='افتح مكانكم على Google Maps ← مشاركة ← انسخ الرابط.'>
            <Text value={contact.mapsHref} dir='ltr' onChange={(mapsHref) => setContact({ mapsHref })} />
          </Field>
        </div>
      </Card>

      <Card title='السوشيال ميديا' desc='سيب الخانة فاضية عشان الأيقونة متظهرش.'>
        <div className='adm-grid adm-grid--2'>
          {SOCIAL.map(([id, label, Icon]) => (
            <label key={id} className='adm-social'>
              <span className='adm-social__icon'><Icon /></span>
              <input className='adm-input' dir='ltr' placeholder={`رابط ${label}`} value={hrefOf(id)} onChange={(e) => setSocial(id, label, e.target.value.trim())} />
            </label>
          ))}
        </div>
      </Card>

      <Card title='فيديو الموقع' desc='الفيديو اللي بيشتغل من زرار «شاهد أعمالنا» وفي صفحة الفيديوهات.'>
        <div className='adm-split'>
          <div className='adm-split__main adm-stack'>
            <video key={video.src} src={video.src} poster={video.poster} controls className='adm-video' />
            <Field label='رابط ملف الفيديو (mp4)'>
              <Text value={video.src} dir='ltr' onChange={(src) => setVideo({ src })} />
            </Field>
            <div>
              <Btn icon={vidBusy ? Loader2 : Upload} busy={vidBusy} onClick={() => vidRef.current.click()}>رفع فيديو جديد (حتى 50MB)</Btn>
              <input ref={vidRef} type='file' accept='video/mp4,video/webm' hidden onChange={(e) => { uploadVideo(e.target.files[0]); e.target.value = '' }} />
            </div>
          </div>
          <div className='adm-split__side'>
            <ImageInput label='صورة الغلاف (Poster)' value={video.poster} onChange={(poster) => setVideo({ poster })} ratio='16 / 9' />
          </div>
        </div>
      </Card>
    </>
  )
}
