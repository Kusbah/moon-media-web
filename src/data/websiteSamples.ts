import type { Lang } from './content'

export type WebsiteCategory = 'all' | 'ecommerce' | 'showroom' | 'tech'

export interface WebsiteSampleItem {
  id: string
  category: Exclude<WebsiteCategory, 'all'>
  url: string
  displayUrl: string
  previewImage: string
  canEmbed: boolean
  client: Record<Lang, string>
  title: Record<Lang, string>
  badge: Record<Lang, string>
  description: Record<Lang, string>
  specs: Record<Lang, string>
  features: Record<Lang, string[]>
  accent: string
  scrollDurationSec: number
}

export const WEBSITE_SAMPLES: WebsiteSampleItem[] = [
  {
    id: 'amerco-shop',
    category: 'ecommerce',
    url: 'https://amercoshop.com/',
    displayUrl: 'amercoshop.com',
    previewImage: '/images/websites/amerco.png',
    canEmbed: true,
    client: {
      ar: 'أميركو للأحذية',
      en: 'Amerco Shop',
    },
    title: {
      ar: 'متجر أميركو للأحذية والجلديات',
      en: 'Amerco — Luxury Footwear E-Commerce',
    },
    badge: {
      ar: 'متجر إلكتروني متكامل',
      en: 'Full E-Commerce',
    },
    description: {
      ar: 'متجر إلكتروني عصري للأحذية الجلدية الطبيعية والصناعية عالية الجودة، مع اختيار المقاسات، سلة تسوق سلسة، توصيل لباب البيت، والدفع عند الاستلام.',
      en: 'Modern online footwear store for premium natural and synthetic leather shoes with size selection, smooth cart checkout, doorstep delivery, and cash-on-delivery.',
    },
    specs: {
      ar: 'متجر عربي RTL • دفع عند الاستلام • متجاوب 100% مع الجوال • سرعة تحميل فائقة',
      en: 'Arabic RTL Store • Cash on Delivery • 100% Mobile-First • High-Speed Storefront',
    },
    features: {
      ar: ['كتالوج منتجات ومقاسات', 'سلة تسوق وطلب سريع', 'توصيل ودفع عند الاستلام', 'لوحة إدارة منتجات وطلبات'],
      en: ['Product & Size Catalog', 'Fast Cart & Checkout', 'Delivery & COD Ready', 'Admin Inventory Panel'],
    },
    accent: '#FF6B00',
    scrollDurationSec: 18,
  },
  {
    id: 'al-amaneh-furniture',
    category: 'showroom',
    url: 'https://sectors-hdtv-jonathan-consumer.trycloudflare.com/',
    displayUrl: 'al-amaneh.furniture',
    previewImage: '/images/websites/alamaneh.png',
    canEmbed: true,
    client: {
      ar: 'مجموعة الأمانة للأثاث',
      en: 'AL AMANEH Furniture',
    },
    title: {
      ar: 'معرض ومتجر مجموعة الأمانة للأثاث',
      en: 'Al-Amaneh — Furniture & Home Showroom',
    },
    badge: {
      ar: 'معرض ومتجر أثاث',
      en: 'Furniture Showroom',
    },
    description: {
      ar: 'منصة عرض وتسوق فاخرة لمجموعة الأمانة للأثاث المنزلي والمكتبي، بتصميم راقٍ يبرز تفاصيل الغرف والتصاميم مع تصفح تفاعلي وطلب مباشر.',
      en: 'Editorial furniture and home decor showroom platform featuring curated room collections, rich visual galleries, smooth browsing, and direct inquiries.',
    },
    specs: {
      ar: 'تصميم فاخر للمعارض • تصنيف حسب الغرف • عرض صور عالي الدقة • ربط مباشر بواتساب',
      en: 'Luxury Showroom UI • Room Collections • HD Galleries • Direct WhatsApp Orders',
    },
    features: {
      ar: ['تشكيلات غرف ومعارض', 'تصفح بصري عالي الدقة', 'تواصل وطلب مباشر', 'تجربة مستخدم سلسة'],
      en: ['Curated Room Collections', 'High-Res Visual Showcase', 'Instant Inquiry Flow', 'Smooth Responsive UX'],
    },
    accent: '#D97706',
    scrollDurationSec: 21,
  },
  {
    id: 'valora-pastry',
    category: 'ecommerce',
    url: 'https://andreas-window-dot-frequently.trycloudflare.com/',
    displayUrl: 'valora.store',
    previewImage: '/images/websites/valora.png',
    canEmbed: true,
    client: {
      ar: 'فالوراً للحلويات',
      en: 'Valora Store',
    },
    title: {
      ar: 'فالوراً — متجر مستلزمات الكيك والحلويات',
      en: 'Valora — Cake & Pastry Supplies Store',
    },
    badge: {
      ar: 'متجر متخصص',
      en: 'Specialty Store',
    },
    description: {
      ar: 'متجر إلكتروني متكامل لمستلزمات الكيك والحلويات وأدوات التزيين، مع بحث ذكي، تصنيفات واضحة، وسلة مشتريات سريعة لتسهيل الطلب اليومي.',
      en: 'Specialized e-commerce storefront for cake decorating, bakery tools, and pastry supplies with smart category filtering, quick search, and effortless ordering.',
    },
    specs: {
      ar: 'تصنيفات متعددة • بحث فوري • سلة مشتريات تفاعلية • تصميم جذاب للمنتجات',
      en: 'Multi-Category Store • Instant Search • Interactive Cart • Conversion-Focused UI',
    },
    features: {
      ar: ['أقسام مستلزمات الكيك', 'فلترة وبحث سريع', 'سلة طلبات ذكية', 'متوافق مع جميع الشاشات'],
      en: ['Organized Pastry Sections', 'Smart Search & Filters', 'Interactive Shopping Cart', 'Fully Responsive Design'],
    },
    accent: '#EC4899',
    scrollDurationSec: 17,
  },
  {
    id: 'alahram-store',
    category: 'tech',
    url: 'https://www.alahramstore.ps/',
    displayUrl: 'alahramstore.ps',
    previewImage: '/images/websites/alahram.png',
    canEmbed: false,
    client: {
      ar: 'الأهرام ستور',
      en: 'Al-Ahram Store',
    },
    title: {
      ar: 'الأهرام لمستلزمات التصوير والموبايل',
      en: 'Al-Ahram — Photography & Mobile Gear Store',
    },
    badge: {
      ar: 'إلكترونيات وتصوير',
      en: 'Tech & Camera Gear',
    },
    description: {
      ar: 'متجر إلكتروني ضخم لمعدات التصوير الاحترافي وإكسسوارات الموبايل، مصمم لعرض مئات المنتجات بسرعة عالية وتجربة شراء واضحة وسلسة.',
      en: 'High-performance e-commerce storefront for photography equipment and mobile accessories, built for fast product discovery, clean navigation, and high conversion.',
    },
    specs: {
      ar: 'متجر تقني متكامل • أرشفة SEO قوية • تصفح سريع للمنتجات • واجهة حديثة',
      en: 'Full Tech Storefront • Strong SEO • Fast Product Discovery • Modern UI',
    },
    features: {
      ar: ['كتالوج تصوير وموبايل', 'بحث وتصفية متقدمة', 'أداء سريع وتوافق SEO', 'صفحات منتج احترافية'],
      en: ['Camera & Mobile Catalog', 'Advanced Filtering', 'Fast Performance & SEO', 'Pro Product Pages'],
    },
    accent: '#3B82F6',
    scrollDurationSec: 20,
  },
]

export const WEBSITE_SHOWCASE_COPY = {
  ar: {
    eyebrow: 'معرض أعمال المواقع والمتاجر',
    title: 'مواقع ومتاجر حقيقية صممناها وأطلقناها',
    subtitle:
      'تصفّح نماذج حيّة ومتحركة من المتاجر والمواقع الإلكترونية التي قمنا بتصميمها وبرمجتها — يمكنك معاينة الحركة الكاملة للموقع، تجربته مباشرة، أو طلب موقع مشابه لعلامتك التجارية.',
    searchPlaceholder: 'ابحث في نماذج المواقع...',
    liveCountLabel: 'موقع ومتجر مباشر',
    motionOn: 'الحركة التلقائية مفعّلة',
    motionOff: 'الحركة التلقائية متوقفة',
    previewBtn: 'معاينة تفاعلية',
    visitBtn: 'زيارة الموقع',
    requestSimilar: 'اطلب موقعاً مشابهاً',
    requestCustom: 'ابدأ مشروع موقعك الآن',
    backHome: 'العودة للرئيسية',
    noResults: 'لا توجد نماذج مطابقة لبحثك حالياً.',
    liveBadge: 'مباشر',
    movingHint: 'استعراض تلقائي متحرك للصفحة',
    marqueeLabel: 'مشاريع حقيقية تعمل الآن',
    modal: {
      motionMode: 'جولة متحركة',
      liveMode: 'معاينة حية (تفاعلية)',
      desktop: 'حاسوب',
      mobile: 'جوال',
      specsLabel: 'المواصفات التقنية',
      featuresLabel: 'أبرز المزايا المنفّذة',
      openExternal: 'فتح الموقع في نافذة جديدة',
      orderSimilar: 'اطلب موقعاً مشابهاً عبر واتساب',
      embedNote: 'هذا الموقع يفعّل حماية منع التضمين — يمكنك مشاهدة الجولة المتحركة الكاملة هنا أو فتحه مباشرة.',
    },
    categories: [
      { id: 'all' as WebsiteCategory, label: 'جميع المواقع' },
      { id: 'ecommerce' as WebsiteCategory, label: 'متاجر إلكترونية' },
      { id: 'showroom' as WebsiteCategory, label: 'معارض وأثاث' },
      { id: 'tech' as WebsiteCategory, label: 'تقنية وتصوير' },
    ],
  },
  en: {
    eyebrow: 'Websites & Stores Showcase',
    title: 'Live Websites & Stores We Built',
    subtitle:
      'Explore moving, interactive samples of real e-commerce stores and brand websites we designed and engineered — preview them in motion, interact live, or request a similar build for your brand.',
    searchPlaceholder: 'Search website samples...',
    liveCountLabel: 'Live Websites & Stores',
    motionOn: 'Auto-Motion Active',
    motionOff: 'Auto-Motion Paused',
    previewBtn: 'Interactive Preview',
    visitBtn: 'Visit Live Site',
    requestSimilar: 'Request Similar Site',
    requestCustom: 'Start Your Website Project',
    backHome: 'Back to Home',
    noResults: 'No website samples match your search.',
    liveBadge: 'LIVE',
    movingHint: 'Auto-scrolling live page preview',
    marqueeLabel: 'Live Projects Running Now',
    modal: {
      motionMode: 'Moving Tour',
      liveMode: 'Live Interactive',
      desktop: 'Desktop',
      mobile: 'Mobile',
      specsLabel: 'Technical Specs',
      featuresLabel: 'Key Features Built',
      openExternal: 'Open Live Website',
      orderSimilar: 'Order Similar Website on WhatsApp',
      embedNote: 'This site enforces frame protection — enjoy the full moving preview here or open the live website directly.',
    },
    categories: [
      { id: 'all' as WebsiteCategory, label: 'All Websites' },
      { id: 'ecommerce' as WebsiteCategory, label: 'E-Commerce Stores' },
      { id: 'showroom' as WebsiteCategory, label: 'Showrooms & Decor' },
      { id: 'tech' as WebsiteCategory, label: 'Tech & Gear' },
    ],
  },
} as const
