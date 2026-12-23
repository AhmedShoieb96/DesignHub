
// Seed content for the services (the dashboard can override all of it).
// Order matches the home page cards (Arabic reading order, right to left).
export const services = [
  {
    slug: 'turnkey',
    icon: 'House',
    image: '/media/site/svc-turnkey.webp',
    categories: 'all',
    home: true,
    title: { ar: 'مشاريع متكاملة', en: 'Turnkey Projects' },
    tagline: { ar: 'من التصميم حتى التسليم', en: 'From design to handover' },
    intro: {
      ar: 'بنمسك المشروع من أول فكرة لحد ما تستلم المفتاح: رفع مساحي، تصميم 2D و3D، مقايسة واضحة، تنفيذ وتشطيب، وتسليم نهائي. جهة واحدة مسؤولة عن كل حاجة.',
      en: 'We take the project from first idea to the day you get the keys: site survey, 2D and 3D design, a clear bill of quantities, execution, finishing and final handover. One team, accountable for everything.',
    },
    includes: {
      ar: ['رفع مساحي ودراسة الموقع', 'مخططات 2D وتصميمات 3D واقعية', 'مقايسة وجدول زمني واضح', 'تنفيذ وتشطيب بفريقنا', 'إشراف هندسي في كل مرحلة', 'تسليم نهائي وضمان'],
      en: ['Site survey and study', '2D plans and photo-real 3D design', 'Clear bill of quantities and timeline', 'Execution and finishing by our team', 'Engineering supervision at every stage', 'Final handover with warranty'],
    },
  },
  {
    slug: 'kitchens-bathrooms',
    icon: 'LayoutGrid',
    image: '/media/site/svc-kitchens.webp',
    categories: ['kitchens'],
    home: true,
    title: { ar: 'تنفيذ المطابخ والحمامات', en: 'Kitchens & Bathrooms' },
    tagline: { ar: 'بأعلى جودة وأدق تفصيلة', en: 'Top quality, precise detail' },
    intro: {
      ar: 'المطبخ والحمام أكتر مساحتين محتاجين دقة. بنصمم وننفّذ حسب استخدامك: توزيع عملي، خامات تستحمل الحرارة والرطوبة، عزل وصرف مضبوط، وتشطيب نظيف.',
      en: 'Kitchens and bathrooms demand the most precision. We design and build around how you use them: a practical layout, materials that handle heat and humidity, proper waterproofing and drainage, and a clean finish.',
    },
    includes: {
      ar: ['تصميم التوزيع ومثلث العمل', 'اختيار الخامات والأجهزة', 'تأسيس صحي وكهربائي', 'عزل ومعالجة الرطوبة', 'تصنيع وتركيب الوحدات', 'إضاءة أسطح العمل'],
      en: ['Layout and work-triangle planning', 'Materials and appliance selection', 'Plumbing and electrical first fix', 'Waterproofing and damp treatment', 'Fabrication and installation of units', 'Worktop task lighting'],
    },
  },
  {
    slug: 'interior-design',
    icon: 'Sofa',
    image: '/media/site/svc-interior.webp',
    categories: ['interior', 'classic'],
    home: true,
    title: { ar: 'التصميم الداخلي', en: 'Interior Design' },
    tagline: { ar: 'تصاميم عصرية تناسب ذوقك', en: 'Contemporary design that fits your taste' },
    intro: {
      ar: 'بنصمم مساحات بتعكس ذوقك وأسلوب حياتك، مودرن أو كلاسيك. هتشوف بيتك بتصميمات 3D واقعية قبل التنفيذ، ومعاها كل المخططات اللي المنفّذ محتاجها.',
      en: 'We design spaces that reflect your taste and the way you live, modern or classic. You see your home in photo-real 3D before anything is built, along with every drawing the builder needs.',
    },
    includes: {
      ar: ['تخطيط المساحات والتوزيع', 'تصميمات 3D واقعية', 'اختيار الخامات والألوان', 'تصميم الإضاءة', 'تنسيق الأثاث والإكسسوارات', 'مخططات تنفيذية تفصيلية'],
      en: ['Space planning and layout', 'Photo-real 3D visualisation', 'Material and colour selection', 'Lighting design', 'Furniture and accessory styling', 'Detailed working drawings'],
    },
  },
  {
    slug: 'finishing',
    icon: 'PaintRoller',
    image: '/media/site/svc-finishing.webp',
    categories: ['execution'],
    home: true,
    title: { ar: 'التشطيبات', en: 'Finishing Works' },
    tagline: { ar: 'تنفيذ احترافي بأعلى معايير الجودة', en: 'Professional execution to the highest standard' },
    intro: {
      ar: 'تشطيب كامل بفريق فني متخصص: محارة، كهرباء، سباكة، جبس، دهانات، أرضيات وتجاليد. كل بند ليه مواصفات واضحة ومراجعة جودة قبل ما ننتقل للي بعده.',
      en: 'Complete finishing by a specialised crew: plastering, electrical, plumbing, gypsum, paint, flooring and cladding. Every item has a clear specification and a quality check before we move on.',
    },
    includes: {
      ar: ['تأسيس كهرباء وسباكة', 'أعمال المحارة والجبس', 'دهانات وديكورات حوائط', 'أرضيات وتجاليد رخام وسيراميك', 'أسقف معلّقة وإضاءة مخفية', 'مراجعة جودة لكل بند'],
      en: ['Electrical and plumbing first fix', 'Plastering and gypsum works', 'Paint and decorative wall finishes', 'Marble and ceramic floors and cladding', 'Suspended ceilings and concealed lighting', 'Quality check on every item'],
    },
  },
  {
    slug: 'exterior-design',
    icon: 'Building2',
    image: '/media/site/svc-exterior.webp',
    categories: ['exterior'],
    title: { ar: 'تصميم الواجهات واللاندسكيب', en: 'Façades & Landscape' },
    tagline: { ar: 'واجهات وحدائق بشخصية', en: 'Façades and gardens with character' },
    intro: {
      ar: 'تصميم واجهات سكنية وتجارية بتدي المبنى شخصية واضحة، وتنسيق حدائق ومساحات خارجية مناسبة للمناخ وسهلة الصيانة.',
      en: 'Residential and commercial façades that give a building a clear identity, and gardens and outdoor spaces suited to the climate and easy to maintain.',
    },
    includes: {
      ar: ['تصميم واجهات كلاسيك ومودرن', 'واجهات محلات ومعارض', 'دراسة الإضاءة الليلية', 'تنسيق حدائق وبرجولات', 'اختيار خامات الواجهة', 'مخططات تنفيذية'],
      en: ['Classic and modern façades', 'Shop and showroom fronts', 'Night-lighting studies', 'Gardens and pergolas', 'Façade material selection', 'Working drawings'],
    },
  },
  {
    slug: 'supervision',
    icon: 'HardHat',
    image: '/media/site/svc-supervision.webp',
    categories: ['execution'],
    title: { ar: 'الإشراف على التنفيذ', en: 'Site Supervision' },
    tagline: { ar: 'متابعة في كل خطوة', en: 'Follow-up at every step' },
    intro: {
      ar: 'لو عندك منفّذ، بنكون عينك في الموقع: مهندس من فريقنا بيتابع التنفيذ ويتأكد إنه مطابق للتصميم والمواصفات، وبيبعتلك تقارير دورية بالصور.',
      en: "If you already have a contractor, we are your eyes on site: an engineer from our team checks the work against the design and specification and sends you regular photo reports.",
    },
    includes: {
      ar: ['زيارات موقع دورية', 'مراجعة الخامات قبل التركيب', 'استلام البنود ومراجعة الجودة', 'تقارير دورية بالصور', 'متابعة الجدول الزمني', 'حل مشاكل الموقع فوراً'],
      en: ['Regular site visits', 'Material checks before installation', 'Item sign-off and quality review', 'Regular photo reports', 'Programme tracking', 'On-the-spot problem solving'],
    },
  },
]
