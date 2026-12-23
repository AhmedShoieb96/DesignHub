import { Link } from 'react-router-dom'
import { FolderKanban, Images, Wrench, MessageSquareQuote, House, Type, Settings, ArrowLeft, Plus } from 'lucide-react'
import { useStore } from '../store'
import { PageHead } from '../ui'
import { useAccess } from '../access'

export default function Overview() {
  const { draft } = useStore()
  const { can } = useAccess()
  const visible = draft.projects.filter((p) => !p.hidden)
  const imageCount = draft.projects.reduce((n, p) => n + (p.images?.length || 0), 0)

  const stats = [
    { label: 'مشروع ظاهر', value: visible.length, icon: FolderKanban, to: 'projects' },
    { label: 'صورة في المعرض', value: imageCount, icon: Images, to: 'projects' },
    { label: 'خدمة', value: draft.services.filter((s) => !s.hidden).length, icon: Wrench, to: 'services' },
    { label: 'رأي عميل', value: draft.testimonials.length, icon: MessageSquareQuote, to: 'testimonials' },
  ].filter((x) => can(x.to))

  const shortcuts = [
    { to: 'projects/new', label: 'إضافة مشروع جديد', desc: 'ارفع صور مشروع واكتب تفاصيله', icon: Plus, primary: true },
    { to: 'home', label: 'صور الصفحة الرئيسية', desc: 'السلايدر، الصور، وإظهار/إخفاء الأقسام', icon: House },
    { to: 'texts', label: 'تعديل نصوص الموقع', desc: 'كل عنوان وزرار وجملة بالعربي والإنجليزي', icon: Type },
    { to: 'settings', label: 'بيانات التواصل', desc: 'التليفون، الواتساب، العنوان، والسوشيال', icon: Settings },
  ].filter((x) => can(x.to.split('/')[0]))

  return (
    <>
      <PageHead title='أهلاً بيك 👋' desc='من هنا تقدر تتحكم في كل محتوى الموقع. عدّل، وبعدين اضغط «حفظ ونشر» فوق.' />

      {stats.length > 0 && <div className='adm-stats'>
        {stats.map(({ label, value, icon: Icon, to }) => (
          <Link key={label} to={`/admin/${to}`} className='adm-stat'>
            <span className='adm-stat__icon'><Icon size={22} /></span>
            <strong>{value}</strong>
            <span>{label}</span>
          </Link>
        ))}
      </div>}

      {shortcuts.length > 0 && <h2 className='adm-h2'>اختصارات</h2>}
      <div className='adm-shortcuts'>
        {shortcuts.map(({ to, label, desc, icon: Icon, primary }) => (
          <Link key={to} to={`/admin/${to}`} className={`adm-shortcut ${primary ? 'is-primary' : ''}`}>
            <span className='adm-shortcut__icon'><Icon size={22} /></span>
            <span>
              <strong>{label}</strong>
              <small>{desc}</small>
            </span>
            <ArrowLeft size={18} className='adm-shortcut__arrow' />
          </Link>
        ))}
      </div>

      {can('projects') && <h2 className='adm-h2'>آخر المشاريع</h2>}
      {can('projects') && <div className='adm-recent'>
        {draft.projects.slice(0, 6).map((p) => (
          <Link key={p.slug} to={`/admin/projects/${p.slug}`} className='adm-recent__item'>
            {p.images?.[0] ? <img src={p.images[0].thumb || p.images[0].src} alt='' loading='lazy' /> : <span className='adm-recent__ph' />}
            <span>{p.title?.ar || p.slug}</span>
          </Link>
        ))}
      </div>}
    </>
  )
}
