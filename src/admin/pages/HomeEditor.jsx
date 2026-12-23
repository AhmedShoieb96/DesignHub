import { useStore } from '../store'
import { PageHead, Card, Toggle, Gallery, ImageInput, ResetBtn } from '../ui'

const SECTIONS = [
  ['hero', 'السلايدر الرئيسي (من فكرة .. إلى منزل أحلامك)'],
  ['about', 'نبذة عن الشركة + المميزات'],
  ['services', 'خدماتنا'],
  ['work', 'أعمالنا (شريط المشاريع)'],
  ['video', 'بانر «شاهد أعمالنا»'],
  ['process', 'رحلة العمل معنا'],
  ['testimonials', 'آراء العملاء + تواصل معنا'],
]

const IMAGES = [
  ['about', 'صورة نبذة الشركة', 'في الرئيسية بجانب «شركة متخصصة في التصميم…»', '4 / 3'],
  ['videoBanner', 'صورة بانر الفيديو', 'خلفية قسم «شاهد أعمالنا»', '21 / 9'],
  ['lounge', 'الصورة الوسطى في آخر الرئيسية', 'بين آراء العملاء وتواصل معنا', '3 / 4'],
  ['blueprint', 'خلفية مربع «تواصل معنا»', 'تظهر شفافة فوق اللون الأخضر', '4 / 3'],
  ['team', 'صورة الفريق', 'في صفحة «من نحن»', '4 / 4.4'],
]

const HEROES = [
  ['aboutHero', 'بانر صفحة من نحن'],
  ['servicesHero', 'بانر صفحة الخدمات'],
  ['portfolioHero', 'بانر صفحة أعمالنا'],
  ['videosHero', 'بانر صفحة الفيديوهات'],
  ['contactHero', 'بانر صفحة تواصل معنا'],
]

export default function HomeEditor() {
  const { draft, update } = useStore()
  const setImage = (k, v) => update('images', (im) => ({ ...im, [k]: v }))
  const slides = draft.images.heroSlides.map((src) => ({ src, thumb: src }))

  return (
    <>
      <PageHead title='الصفحة الرئيسية والصور' desc='اختار الأقسام اللي تظهر، وغيّر أي صورة في الموقع.' />

      <Card title='أقسام الصفحة الرئيسية' desc='اقفل أي قسم مش عايزه يظهر.' actions={<ResetBtn section='sections' label='إظهار الكل' />}>
        <div className='adm-toggles'>
          {SECTIONS.map(([k, label]) => (
            <Toggle key={k} label={label} checked={draft.sections[k]} onChange={(v) => update('sections', (s) => ({ ...s, [k]: v }))} />
          ))}
        </div>
      </Card>

      <Card title='صور السلايدر الرئيسي' desc='الصور بتتبدّل تلقائياً. اسحب لترتيبها — الأولى بتظهر أول ما الموقع يفتح. يفضّل صور عرضية بجودة عالية.'>
        <Gallery value={slides} onChange={(items) => update('images', (im) => ({ ...im, heroSlides: items.map((i) => i.src) }))} coverLabel='الأولى' />
      </Card>

      <Card title='صور الأقسام'>
        <div className='adm-grid adm-grid--3'>
          {IMAGES.map(([k, label, hint]) => (
            <ImageInput key={k} label={label} hint={hint} ratio='4 / 3' value={draft.images[k]} onChange={(v) => setImage(k, v)} />
          ))}
        </div>
      </Card>

      <Card title='بانرات الصفحات الداخلية' desc='الصورة اللي بتظهر أعلى كل صفحة.'>
        <div className='adm-grid adm-grid--3'>
          {HEROES.map(([k, label]) => (
            <ImageInput key={k} label={label} ratio='21 / 9' value={draft.images[k]} onChange={(v) => setImage(k, v)} />
          ))}
        </div>
      </Card>
    </>
  )
}
