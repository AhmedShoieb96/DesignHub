// Built-in portfolio content (the dashboard can override it). Plain data so
// vite.config.js can read the slugs to prerender every project page. Images live
// in public/media/projects/<slug>/NN.webp and are attached in src/content/defaults.js.
//
// To add a project:
//   1. add its source images to scripts/media-map.json and run
//      `python scripts/build-media.py`
//   2. add an entry below with the same slug.

export const CATEGORIES = ['interior', 'classic', 'kitchens', 'commercial', 'exterior', 'execution']

export const projectsMeta = [
  {
    slug: 'stad-apartment',
    category: 'execution',
    featured: true,
    style: { ar: 'نيو كلاسيك', en: 'Neo-classic' },
    scope: { ar: 'تصميم وتنفيذ وتشطيب كامل', en: 'Design, execution & full finishing' },
    title: { ar: 'شقة ستاد — تنفيذ كامل', en: 'Stad Apartment — Fully Executed' },
    summary: {
      ar: 'مشروع منفّذ على أرض الواقع من التصميم حتى التسليم: ريسبشن نيو كلاسيك، مطبخ رخامي، غرف نوم ودريسنج، وإضاءات مخفية.',
      en: 'A real, delivered project from drawing to handover: a neo-classic reception, a marble kitchen, bedrooms with dressing, and concealed lighting.',
    },
    body: {
      ar: 'استلمنا الشقة على المحارة وسلّمناها جاهزة للسكن. اشتغلنا على كل التفاصيل: أسقف جبسية بكرانيش ذهبية، تجاليد حوائط بالرخام والحجر الهاشمي، إضاءات مخفية وحوائط ديكورية، ومطبخ بخامات مقاومة للحرارة والرطوبة. كل مرحلة كانت تحت إشراف مهندس من فريقنا لضمان إن التنفيذ مطابق للتصميم المعتمد.',
      en: 'We took the apartment from bare plaster to move-in ready. Every detail was handled in-house: gypsum ceilings with gilded cornices, marble and stone wall cladding, concealed lighting and feature walls, and a kitchen in heat- and humidity-resistant finishes. An engineer from our team supervised every phase so the build matched the approved design.',
    },
  },
  {
    slug: 'teal-accent-apartment',
    category: 'interior',
    featured: true,
    style: { ar: 'مودرن', en: 'Modern' },
    scope: { ar: 'تصميم داخلي ثلاثي الأبعاد', en: '3D interior design' },
    title: { ar: 'شقة بلمسات تركواز', en: 'Teal Accent Apartment' },
    summary: {
      ar: 'ريسبشن مفتوح وسفرة بخطوط ناعمة، رخام أبيض ولمسات تركواز تدي المساحة هدوء وفخامة.',
      en: 'An open reception and dining area with soft lines, white marble and teal accents that bring calm and quiet luxury.',
    },
    body: {
      ar: 'التصميم قائم على فكرة المساحة المفتوحة بين الريسبشن والسفرة، مع تقسيم بصري بالأرضيات والإضاءة بدل الحوائط. استخدمنا ألوان محايدة كأساس، ولون التركواز كلمسة في الكنب والكراسي والحوائط الخلفية، مع وحدات إضاءة معلّقة بتصميم نحتي.',
      en: 'The concept is one open space shared by reception and dining, zoned by flooring and lighting rather than walls. A neutral base carries teal accents through the upholstery, chairs and feature walls, finished with sculptural pendant lighting.',
    },
  },
  {
    slug: 'sage-blush-residence',
    category: 'interior',
    featured: true,
    style: { ar: 'مودرن دافئ', en: 'Warm modern' },
    scope: { ar: 'تصميم داخلي ثلاثي الأبعاد', en: '3D interior design' },
    title: { ar: 'سكن بألوان المريمية والوردي', en: 'Sage & Blush Residence' },
    summary: {
      ar: 'معيشة وسفرة بدرجات الأخضر المريمي والوردي الهادئ، خشب طبيعي وإضاءات معلقة بخامات يدوية.',
      en: 'Living and dining in sage greens and soft blush, natural wood and handcrafted pendant lights.',
    },
    body: {
      ar: 'صممنا الشقة لعائلة بتحب الدفء والبساطة. الكنب الأخضر هو بطل المساحة، ومعاه خشب طبيعي وبديل رخام فاتح، ولوحات فنية بألوان ترابية. ركّزنا على التخزين الذكي ووحدات التلفزيون المدمجة عشان المساحة تفضل مرتبة ومريحة.',
      en: 'Designed for a family that loves warmth and simplicity. The sage sofa anchors the room alongside natural wood, light marble finishes and earthy artwork. Smart storage and built-in TV units keep the space calm and uncluttered.',
    },
  },
  {
    slug: 'modern-grey-apartment',
    category: 'interior',
    style: { ar: 'مودرن', en: 'Modern' },
    scope: { ar: 'تصميم داخلي ثلاثي الأبعاد', en: '3D interior design' },
    title: { ar: 'شقة مودرن بدرجات الرمادي', en: 'Modern Grey Apartment' },
    summary: {
      ar: 'ريسبشن وسفرة بدرجات الرمادي والبيج، تجاليد خشب وإضاءات خطية في الأسقف.',
      en: 'Reception and dining in greys and beige, wood cladding and linear ceiling lights.',
    },
    body: {
      ar: 'معالجة كاملة للريسبشن والسفرة والممرات بأسلوب مودرن هادئ: تجاليد خشبية رأسية، وحدة تلفزيون بإضاءة مخفية، وإضاءات خطية في السقف بتوجّه حركة الشخص داخل الشقة.',
      en: 'A full treatment of reception, dining and corridors in a calm modern language: vertical wood cladding, a backlit TV wall and linear ceiling lights that guide movement through the home.',
    },
  },
  {
    slug: 'modern-master-suites',
    category: 'interior',
    featured: true,
    style: { ar: 'مودرن', en: 'Modern' },
    scope: { ar: 'غرف نوم ودريسنج', en: 'Bedrooms & dressing' },
    title: { ar: 'غرف نوم ماستر مودرن', en: 'Modern Master Suites' },
    summary: {
      ar: 'مجموعة غرف نوم رئيسية بخامات دافئة، تسريحات مدمجة، ودريسنج زجاجي.',
      en: 'A collection of master bedrooms with warm materials, built-in vanities and glass-front dressing rooms.',
    },
    body: {
      ar: 'غرفة النوم مساحة للراحة قبل أي حاجة. استخدمنا خلفيات سرير مكسوة بالخشب والقماش، إضاءات جانبية دافئة، وحلول تخزين مدمجة تشمل دريسنج بواجهات زجاجية وتسريحات معلقة.',
      en: 'A bedroom is for rest above all. These suites use wood and upholstered headboard walls, warm side lighting and built-in storage, including glass-front dressing rooms and floating vanities.',
    },
  },
  {
    slug: 'childrens-rooms',
    category: 'interior',
    style: { ar: 'مودرن مرح', en: 'Playful modern' },
    scope: { ar: 'غرف أطفال', en: "Children's rooms" },
    title: { ar: 'غرف أطفال', en: "Children's Rooms" },
    summary: {
      ar: 'غرف أطفال مرحة وعملية بتكبر مع الطفل: رسومات حائط، مساحات مذاكرة، وتخزين ذكي.',
      en: 'Playful, practical rooms that grow with the child: wall murals, study corners and smart storage.',
    },
    body: {
      ar: 'كل غرفة مصممة حسب شخصية الطفل وعمره، مع مراعاة الأمان وسهولة التنظيف. بنوازن بين الألوان المرحة والخامات المتينة، وبنجهز الغرفة بحيث تتطور مع الطفل من غير ما تحتاج تغيير كامل.',
      en: "Each room is designed around the child's personality and age, with safety and easy cleaning in mind. We balance playful colour with durable materials, so the room can evolve with the child without a full redo.",
    },
  },
  {
    slug: 'neoclassic-residence',
    category: 'classic',
    featured: true,
    style: { ar: 'نيو كلاسيك', en: 'Neo-classic' },
    scope: { ar: 'تصميم داخلي ثلاثي الأبعاد', en: '3D interior design' },
    title: { ar: 'سكن نيو كلاسيك', en: 'Neo-classic Residence' },
    summary: {
      ar: 'ريسبشن وسفرة نيو كلاسيك بفواصل خشبية مفرّغة، نجف كريستال، وبانوهات حائط.',
      en: 'A neo-classic reception and dining room with carved wooden screens, crystal chandeliers and wall panelling.',
    },
    body: {
      ar: 'التصميم بيجمع بين فخامة الكلاسيك وبساطة الخطوط الحديثة. البانوهات الجبسية والفواصل الخشبية المفرّغة بتقسّم المساحة من غير ما تقفلها، والأثاث الكلاسيكي اتنسّق مع ألوان فاتحة عشان المكان يفضل منوّر.',
      en: 'Classic grandeur meets cleaner modern lines. Plaster panelling and carved wooden screens divide the space without closing it off, and classic furniture sits against light tones so the rooms stay bright.',
    },
  },
  {
    slug: 'royal-reception',
    category: 'classic',
    style: { ar: 'كلاسيك', en: 'Classic' },
    scope: { ar: 'تصميم داخلي ثلاثي الأبعاد', en: '3D interior design' },
    title: { ar: 'ريسبشن ملكي', en: 'Royal Reception Halls' },
    summary: {
      ar: 'قاعات استقبال كلاسيكية بتفاصيل مذهّبة، أسقف مزخرفة، وأثاث منحوت.',
      en: 'Classic reception halls with gilded details, ornate ceilings and carved furniture.',
    },
    body: {
      ar: 'مجموعة من صالات الاستقبال الكلاسيكية الفخمة. اشتغلنا على الأسقف المزخرفة، الكرانيش، البانوهات والمرايات المذهّبة، مع توزيع إضاءة يبرز التفاصيل ويخلي المساحة مناسبة للاستقبال والمناسبات.',
      en: 'A collection of grand classic reception rooms. The work covers ornate ceilings, cornices, panelling and gilded mirrors, with a lighting plan that brings out the detail and suits both everyday living and entertaining.',
    },
  },
  {
    slug: 'blush-classic-villa',
    category: 'classic',
    style: { ar: 'كلاسيك فرنسي', en: 'French classic' },
    scope: { ar: 'تصميم داخلي ثلاثي الأبعاد', en: '3D interior design' },
    title: { ar: 'فيلا كلاسيك بدرجات الوردي', en: 'Blush Classic Villa' },
    summary: {
      ar: 'صالون وسفرة بطابع فرنسي ناعم: وردي هادئ، أثاث ذهبي، وزخارف جبسية دقيقة.',
      en: 'A salon and dining room in a soft French style: quiet blush tones, gilded furniture and delicate plaster mouldings.',
    },
    body: {
      ar: 'اخترنا درجة وردي هادئة كأساس للحوائط مع زخارف جبسية بيضاء دقيقة، وأثاث كلاسيكي بلمسات ذهبية. الستائر الثقيلة والنجف الكريستال بيكمّلوا الإحساس الفرنسي الكلاسيكي.',
      en: 'A quiet blush base for the walls with fine white plaster mouldings and classic gilded furniture. Heavy drapery and crystal chandeliers complete the French classic mood.',
    },
  },
  {
    slug: 'classic-master-bedrooms',
    category: 'classic',
    style: { ar: 'كلاسيك', en: 'Classic' },
    scope: { ar: 'غرف نوم ودريسنج', en: 'Bedrooms & dressing' },
    title: { ar: 'غرف نوم كلاسيك ودريسنج', en: 'Classic Bedrooms & Dressing' },
    summary: {
      ar: 'غرف نوم كلاسيكية بخلفيات سرير منجّدة، ورق حائط دمشقي، ودريسنج روم أبيض.',
      en: 'Classic bedrooms with tufted headboards, damask wallpaper and white walk-in dressing rooms.',
    },
    body: {
      ar: 'غرف نوم بطابع كلاسيكي دافئ: أسرّة منجّدة، تسريحات بمرايات منحوتة، وأسقف بإضاءة مخفية. ومعاها دريسنج روم بتقسيمات مدروسة للهدوم والشنط والأحذية.',
      en: 'Warm classic bedrooms: upholstered beds, carved vanity mirrors and ceilings with concealed light. Paired with dressing rooms planned compartment by compartment for clothes, bags and shoes.',
    },
  },
  {
    slug: 'grand-entrances',
    category: 'classic',
    style: { ar: 'كلاسيك', en: 'Classic' },
    scope: { ar: 'مداخل عمارات وفلل', en: 'Building & villa entrances' },
    title: { ar: 'مداخل فخمة', en: 'Grand Entrances' },
    summary: {
      ar: 'مداخل عمارات وفلل برخام مطعّم، سلالم فخمة، وأبواب حديد مشغول.',
      en: 'Building and villa entrances with inlaid marble, sweeping stairs and wrought-iron doors.',
    },
    body: {
      ar: 'المدخل أول انطباع عن المبنى. صممنا أرضيات رخام مطعّمة بوحدات هندسية، تجاليد حوائط رخامية، درابزين حديد مشغول، وإضاءة تبرز ارتفاع المكان.',
      en: 'The entrance is the first impression of a building. These designs use geometric inlaid marble floors, marble wall cladding, wrought-iron balustrades and lighting that celebrates the height of the space.',
    },
  },
  {
    slug: 'modern-kitchens',
    category: 'kitchens',
    featured: true,
    style: { ar: 'مودرن', en: 'Modern' },
    scope: { ar: 'تصميم وتنفيذ مطابخ', en: 'Kitchen design & build' },
    title: { ar: 'مطابخ مودرن', en: 'Modern Kitchens' },
    summary: {
      ar: 'مطابخ عملية بخشب دافئ وأسطح رخامية، أجهزة مدمجة، وتوزيع مريح لمثلث العمل.',
      en: 'Practical kitchens in warm wood and marble-look worktops, integrated appliances and an efficient work triangle.',
    },
    body: {
      ar: 'بنصمم المطبخ حسب طريقة استخدامك ليه: توزيع الحوض والبوتجاز والثلاجة، أماكن التخزين، التهوية والإضاءة فوق أسطح الشغل. الخامات مختارة عشان تستحمل الحرارة والرطوبة والاستخدام اليومي.',
      en: 'Each kitchen is planned around how you actually cook: the sink-hob-fridge layout, storage, ventilation and task lighting over the worktops. Materials are chosen to stand up to heat, humidity and daily use.',
    },
  },
  {
    slug: 'walnut-classic-kitchen',
    category: 'kitchens',
    style: { ar: 'كلاسيك', en: 'Classic' },
    scope: { ar: 'تصميم مطابخ', en: 'Kitchen design' },
    title: { ar: 'مطبخ خشب كلاسيك', en: 'Walnut Classic Kitchen' },
    summary: {
      ar: 'مطبخ خشب بلون الجوز بواجهات زجاجية، ركن إفطار، وأرضيات خشبية دافئة.',
      en: 'A walnut-tone kitchen with glazed cabinet fronts, a breakfast corner and warm timber floors.',
    },
    body: {
      ar: 'مطبخ بطابع كلاسيكي دافئ، دواليب خشب بلون الجوز مع واجهات زجاجية لعرض الأطباق، وركن إفطار صغير جنب الشباك.',
      en: 'A warm classic kitchen: walnut-tone cabinetry with glazed fronts to display tableware, and a small breakfast nook by the window.',
    },
  },
  {
    slug: 'bathrooms',
    category: 'kitchens',
    style: { ar: 'مودرن', en: 'Modern' },
    scope: { ar: 'تصميم وتنفيذ حمامات', en: 'Bathroom design & build' },
    title: { ar: 'حمامات', en: 'Bathrooms' },
    summary: {
      ar: 'حمامات بتيرازو ملوّن، رخام رمادي، ووحدات معلّقة — تفاصيل سبا في مساحات صغيرة.',
      en: 'Bathrooms in coloured terrazzo, grey marble and floating vanities — spa detailing in compact spaces.',
    },
    body: {
      ar: 'الحمام محتاج دقة في التنفيذ قبل الشكل: عزل، ميول صرف، وتوزيع صحي صحيح. بعد كده بنشتغل على الخامات: تيرازو، رخام، ووحدات معلّقة بتوسّع المساحة.',
      en: 'A bathroom needs precise execution before looks: waterproofing, drainage falls and the right sanitary layout. Then come the materials — terrazzo, marble and wall-hung units that make small rooms feel larger.',
    },
  },
  {
    slug: 'pet-hospital-clinic',
    category: 'commercial',
    featured: true,
    style: { ar: 'تجاري', en: 'Commercial' },
    scope: { ar: 'تصميم عيادة ومتجر', en: 'Clinic & retail design' },
    title: { ar: 'مستشفى بيطري — The Pet Hospital', en: 'The Pet Hospital — Vet Clinic' },
    summary: {
      ar: 'عيادة بيطرية ومتجر مستلزمات بهوية برتقالي وأبيض، استقبال، غرفة كشف، ورفوف عرض.',
      en: 'A veterinary clinic and pet shop in an orange-and-white identity: reception, exam room and retail shelving.',
    },
    body: {
      ar: 'ترجمنا هوية العيادة لمساحة واضحة ومبهجة: منطقة انتظار، غرفة كشف بخامات سهلة التعقيم، ومتجر مستلزمات حيوانات برفوف عرض منظمة. الرسومات الحائطية بتدي المكان شخصية بدون ما تأثر على الطابع الطبي.',
      en: "We turned the clinic's identity into a clear, cheerful space: a waiting area, an exam room in easy-to-sanitise finishes and a pet-supplies shop with organised display shelving. Wall graphics add character without losing the clinical feel.",
    },
  },
  {
    slug: 'coffee-house',
    category: 'commercial',
    featured: true,
    style: { ar: 'بوهيمي', en: 'Boho' },
    scope: { ar: 'تصميم كافيه', en: 'Café design' },
    title: { ar: 'كوفي هاوس', en: 'The Coffee House' },
    summary: {
      ar: 'كافيه بطابع بوهيمي: نباتات معلّقة، أراجيح، خشب وطوب، وبار بإضاءة دافئة.',
      en: 'A boho café: hanging greenery, swing seats, timber and brick, and a warmly lit bar.',
    },
    body: {
      ar: 'صممنا الكافيه عشان يبقى مكان الناس تحب تقعد فيه وتصوّره. سقف من النباتات المعلّقة، أراجيح وكراسي راتان، طوب ظاهر وخشب، مع بار وكاونتر عرض مصممين لسرعة الخدمة.',
      en: 'Designed as a place people want to stay in — and photograph. A ceiling of hanging plants, swing seats and rattan chairs, exposed brick and timber, with a bar and display counter planned for fast service.',
    },
  },
  {
    slug: 'milky-dessert-shop',
    category: 'commercial',
    style: { ar: 'تجاري مرح', en: 'Playful retail' },
    scope: { ar: 'تصميم محل حلويات', en: 'Dessert shop design' },
    title: { ar: 'Milky — محل حلويات', en: 'Milky Dessert Shop' },
    summary: {
      ar: 'محل دونتس وآيس كريم بهوية بنفسجي، واجهة مميزة، وثلاجات عرض.',
      en: 'A doughnut and ice-cream shop in a lilac identity, with a statement façade and display fridges.',
    },
    body: {
      ar: 'هوية بنفسجي مرحة من الواجهة لحد الكاونتر. الواجهة بمجسمات دونتس وآيس كريم بتشد العين من الشارع، والداخل منظّم حوالين ثلاجات العرض ومنطقة جلوس صغيرة.',
      en: 'A playful lilac identity from façade to counter. Oversized doughnut and ice-cream forms catch the eye from the street, and the interior is organised around the display fridges and a compact seating bar.',
    },
  },
  {
    slug: 'barbershop-kids-salon',
    category: 'commercial',
    style: { ar: 'تجاري', en: 'Commercial' },
    scope: { ar: 'تصميم صالونات', en: 'Salon design' },
    title: { ar: 'صالون حلاقة وصالون أطفال', en: 'Barbershop & Kids Salon' },
    summary: {
      ar: 'صالون رجالي بطابع صناعي وصالون أطفال "Desha" بشخصيات كرتونية ومقاعد على شكل عربيات.',
      en: 'An industrial-style barbershop and "Desha", a kids\' salon with cartoon characters and car-shaped chairs.',
    },
    body: {
      ar: 'مشروعين بهويتين مختلفتين: صالون رجالي بطوب ظاهر وخشب وإضاءة نيون، وصالون أطفال بألوان مبهجة وشخصيات كرتونية ومقاعد على شكل عربيات عشان تجربة الطفل تبقى ممتعة.',
      en: "Two spaces, two identities: a men's barbershop in exposed brick, timber and neon, and a kids' salon in bright colours with cartoon characters and car-shaped chairs that make the visit fun.",
    },
  },
  {
    slug: 'ac-showroom',
    category: 'commercial',
    style: { ar: 'معارض', en: 'Showroom' },
    scope: { ar: 'تصميم معرض', en: 'Showroom design' },
    title: { ar: 'معرض تكييفات وفلاتر', en: 'Air-Conditioning Showroom' },
    summary: {
      ar: 'معرض تكييفات بتقسيم لكل براند، أرضيات تيرازو، وإضاءة تراك بتبرز المنتجات.',
      en: 'An air-conditioning showroom zoned by brand, with terrazzo floors and track lighting that spotlights the products.',
    },
    body: {
      ar: 'قسّمنا المعرض لمناطق لكل براند بخلفيات ملوّنة بتبرز المنتجات، مع مكتب استقبال ومنطقة عرض لفلاتر المياه. الإضاءة التراك بتسمح بتغيير توزيع المعروضات بسهولة.',
      en: 'The showroom is zoned by brand, each with a coloured backdrop that frames the units, plus a reception desk and a water-filter display. Track lighting lets the layout change easily as the range changes.',
    },
  },
  {
    slug: 'design-hub-office',
    category: 'commercial',
    style: { ar: 'مودرن', en: 'Modern' },
    scope: { ar: 'تصميم مكتب', en: 'Office design' },
    title: { ar: 'مكتب Design Hub', en: 'Design Hub Office' },
    summary: {
      ar: 'مقر الشركة: مكتب إداري ومنطقة استقبال عملاء بهوية البراند الزرقاء والخضراء.',
      en: "Our own studio: a director's office and client lounge in the brand's blue and green.",
    },
    body: {
      ar: 'صممنا مكتبنا بنفس المعايير اللي بنصمم بيها لعملائنا: منطقة استقبال مريحة، مكتب إداري، وحوائط بتعرض شغلنا، كله بهوية Design Hub.',
      en: 'We designed our own studio to the standard we hold for clients: a comfortable client lounge, a director’s office and walls that show our work — all in the Design Hub identity.',
    },
  },
  {
    slug: 'classic-residential-facade',
    category: 'exterior',
    featured: true,
    style: { ar: 'كلاسيك', en: 'Classic' },
    scope: { ar: 'تصميم واجهات', en: 'Façade design' },
    title: { ar: 'واجهات سكنية كلاسيك', en: 'Classic Residential Façades' },
    summary: {
      ar: 'واجهات عمارات سكنية بطابع كلاسيكي: كرانيش، أعمدة، وإضاءة ليلية.',
      en: 'Classic residential building façades: cornices, columns and night lighting.',
    },
    body: {
      ar: 'تصميم واجهات كلاسيكية متوازنة بنسب مدروسة، كرانيش وبراويز شبابيك، وإضاءة ليلية بتبرز تفاصيل الواجهة. بنراعي في التصميم سهولة التنفيذ وتكلفة الخامات.',
      en: 'Balanced classic façades with considered proportions, cornices and window surrounds, and night lighting that brings out the detail. Designed with buildability and material cost in mind.',
    },
  },
  {
    slug: 'modern-residential-buildings',
    category: 'exterior',
    style: { ar: 'مودرن', en: 'Modern' },
    scope: { ar: 'تصميم واجهات', en: 'Façade design' },
    title: { ar: 'عمارات سكنية مودرن', en: 'Modern Residential Buildings' },
    summary: {
      ar: 'واجهات عمارات مودرن بألوان ترابية، بلكونات بسيطة، وإضاءة واجهة مسائية.',
      en: 'Modern apartment buildings in earthy tones, with clean balconies and evening façade lighting.',
    },
    body: {
      ar: 'واجهات بخطوط نظيفة وتباين ألوان ترابية، مع دراسة للإضاءة المسائية وواجهة الدور الأرضي والجراج.',
      en: 'Clean lines and contrasting earthy tones, with studies for evening lighting, the ground-floor frontage and the garage entrance.',
    },
  },
  {
    slug: 'home-electricals-building',
    category: 'exterior',
    style: { ar: 'تجاري', en: 'Commercial' },
    scope: { ar: 'واجهة مبنى تجاري', en: 'Commercial building façade' },
    title: { ar: 'مبنى تجاري — HOME', en: 'HOME Commercial Building' },
    summary: {
      ar: 'واجهة مبنى تجاري لمعرض أجهزة كهربائية بكسوة كلادينج ولافتات رأسية.',
      en: 'The façade of an electrical-appliances store, in cladding with vertical signage.',
    },
    body: {
      ar: 'واجهة تجارية بتشتغل كإعلان للمحل: كسوة كلادينج رمادي، لافتات رأسية واضحة من بعيد، ومدخل بسلالم ورامب.',
      en: 'A façade that works as the store’s advertisement: grey cladding, vertical signage legible from a distance and an entrance with stairs and a ramp.',
    },
  },
  {
    slug: 'el-baraka-furniture',
    category: 'exterior',
    style: { ar: 'تجاري', en: 'Commercial' },
    scope: { ar: 'واجهة معرض', en: 'Storefront design' },
    title: { ar: 'معرض البركة للأثاث', en: 'El-Baraka Furniture Store' },
    summary: {
      ar: 'واجهة معرض أثاث بخشب وإضاءة ذهبية ولافتات عربي وإنجليزي.',
      en: 'A furniture showroom storefront in timber and golden light, with Arabic and English signage.',
    },
    body: {
      ar: 'واجهة معرض أثاث بتبرز المعروضات من الشارع: زجاج كبير، خشب دافئ، ولافتات بإضاءة ذهبية واضحة ليلاً ونهاراً.',
      en: 'A showroom front that puts the furniture on show from the street: large glazing, warm timber and signage lit in gold, clear by day and by night.',
    },
  },
  {
    slug: 'gardens-landscape',
    category: 'exterior',
    style: { ar: 'لاندسكيب', en: 'Landscape' },
    scope: { ar: 'تنسيق حدائق', en: 'Landscape design' },
    title: { ar: 'حدائق ولاندسكيب', en: 'Gardens & Landscape' },
    summary: {
      ar: 'حدائق خاصة وعامة: ممرات، برجولات، جلسات خارجية، وتنسيق نباتات.',
      en: 'Private and public gardens: pathways, pergolas, outdoor seating and planting design.',
    },
    body: {
      ar: 'تصميم مساحات خارجية للاستخدام اليومي: جلسات تحت برجولات، ممرات حجرية، نافورات صغيرة، ونباتات مناسبة للمناخ وسهلة الصيانة.',
      en: 'Outdoor spaces made for daily use: seating under pergolas, stone paths, small fountains and planting suited to the climate and easy to maintain.',
    },
  },
  {
    slug: 'site-execution',
    category: 'execution',
    featured: true,
    style: { ar: 'تنفيذ', en: 'Execution' },
    scope: { ar: 'تشطيب وتنفيذ', en: 'Finishing & execution' },
    title: { ar: 'من الموقع للتسليم', en: 'From Site to Handover' },
    summary: {
      ar: 'صور حقيقية من مواقع التنفيذ: من التكسير والتأسيس لحد التشطيب والتسليم.',
      en: 'Real photos from our sites: from demolition and first fix to finishing and handover.',
    },
    body: {
      ar: 'التشطيب الحقيقي بيبان في المراحل اللي محدش بيشوفها: التكسير، التأسيس الكهربائي والصحي، والعزل. هنا صور حقيقية من مواقعنا قبل وبعد، ومنها كافيه B12 بعد التنفيذ.',
      en: "Real finishing shows in the stages nobody sees: demolition, electrical and plumbing first fix, and waterproofing. Here are real before-and-after photos from our sites, including the B12 café after delivery.",
    },
  },
]
