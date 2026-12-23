// The site's public address: used for canonical links, the sitemap, robots.txt,
// social previews and structured data. When the own domain is bought, change it
// here (e.g. 'https://designhub.uno') and push — everything else follows.
export const SITE_URL = 'https://designhub-eg.vercel.app'

export const contact = {
  phone: '+20 106 845 3899',
  phoneHref: 'tel:+201068453899',
  whatsapp: '201068453899',
  email: 'designhub042020@gmail.com',
  address: {
    ar: 'شارع الحلو، أمام كلية التجارة، بجوار KFC — طنطا، الغربية',
    en: 'El Helw Street, opposite the Faculty of Commerce, next to KFC — Tanta, Gharbia',
  },
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('El Helw Street, Faculty of Commerce, Tanta, Gharbia, Egypt'),
  hours: {
    ar: 'الإثنين – الجمعة 9:00 – 18:00 · السبت 10:00 – 16:00',
    en: 'Mon – Fri 9:00 – 18:00 · Sat 10:00 – 16:00',
  },
}

export const social = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/100064127791316' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/designhub946/' },
  { id: 'behance', label: 'Behance', href: 'https://www.behance.net/nourhanahmed1' },
  { id: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${contact.whatsapp}` },
]

export const founders = [
  { name: { ar: 'هشام شعيب', en: 'Hesham Shoieb' }, initials: 'HS' },
  { name: { ar: 'نورهان أحمد', en: 'Nourhan Ahmed' }, initials: 'NA' },
  { name: { ar: 'محمد سعيد', en: 'Mohamed Saied' }, initials: 'MS' },
]

// ⚠️ SAMPLE TESTIMONIALS — replace with real quotes from real clients
// (with their permission) before going live.
export const testimonials = [
  {
    name: { ar: 'م. أحمد', en: 'Ahmed M.' },
    project: { ar: 'تشطيب شقة سكنية', en: 'Apartment finishing' },
    quote: {
      ar: 'تجربة رائعة مع Design Hub .. احترافية في التعامل وجودة في التنفيذ تستحق كل التقدير.',
      en: 'A great experience with Design Hub — professional to deal with, and the quality of execution deserves every credit.',
    },
  },
  {
    name: { ar: 'أ. سارة', en: 'Sara A.' },
    project: { ar: 'تصميم داخلي', en: 'Interior design' },
    quote: {
      ar: 'شفت شقتي بالـ 3D قبل التنفيذ، والنتيجة النهائية طلعت نفس التصميم بالظبط.',
      en: 'I saw my apartment in 3D before the work started, and the finished result matched the design exactly.',
    },
  },
  {
    name: { ar: 'د. محمود', en: 'Dr. Mahmoud' },
    project: { ar: 'تصميم عيادة', en: 'Clinic design' },
    quote: {
      ar: 'فهموا طبيعة الشغل في العيادة وصمموا مساحة عملية ومريحة للمرضى.',
      en: 'They understood how a clinic works and designed a space that is practical and comfortable for patients.',
    },
  },
]
