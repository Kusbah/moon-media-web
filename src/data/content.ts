export type Lang = 'en' | 'ar'

export const BRAND = {
  handle: '@moon.media.ps',
  instagramUrl: 'https://www.instagram.com/moon.media.ps/',
  websiteUrl: 'https://www.moon-group-pal.com/',
  phoneDisplay: '0594 666 880',
  phoneRaw: '0594666880',
  whatsappUrl: 'https://wa.me/972594666880',
  mapsUrl: 'https://maps.app.goo.gl/sGpHAhxuK1nXfLe9A',
}

export interface PortfolioItem {
  id: string
  category: 'commercial' | 'studio' | 'events'
  client: string
  title: string
  description: string
  tag: string
  image: string
  reelUrl: string
  specs: string
  deliverables: string[]
  gallery: {
    image: string
    caption: string
  }[]
}

export const CONTENT = {
  en: {
    brandName: 'Moon Media',
    brandSub: 'Creative Production & Marketing',
    nav: {
      services: 'Services',
      work: 'Portfolio',
      academy: 'Academy',
      process: 'Process',
      contact: 'Contact',
      cta: 'Book a Shoot',
    },
    hero: {
      badge: 'Hebron – Al-Jalda • @moon.media.ps',
      headlineTop: 'Your Story,',
      headlineAccent: 'Our Vision.',
      subheadline:
        'We craft visual content worthy of your brand — from commercial cinema reels and luxury product shoots to full marketing strategies, weddings, and hands-on creative training.',
      primaryCta: 'Start Your Project',
      secondaryCta: 'Explore Our Work',
      reelLabel: 'Studio Showreel',
      reelMeta: 'Filming • Lighting • Directing • Branding',
      stats: [
        { value: '180+', label: 'Reels & Productions' },
        { value: '2K+', label: 'Community & Clients' },
        { value: '5', label: 'Creative Disciplines' },
        { value: '26h', label: 'Pro Academy Courses' },
      ],
    },
    services: {
      eyebrow: 'What We Do',
      title: 'Full-Spectrum Media & Growth Under One Roof',
      subtitle:
        'Everything your brand needs to stand out on screen, on social media, and in print — executed with studio precision.',
      items: [
        {
          id: 'production',
          title: 'Photography & Video Production',
          description:
            'High-impact commercial reels, cafe & product cinematography, dark-studio talking-head series, lighting, and directing tailored for modern brands.',
          tags: ['Commercial Reels', 'Product Shoots', 'Studio Lighting', 'Directing'],
          featured: true,
        },
        {
          id: 'weddings',
          title: 'Weddings & Events',
          description:
            'Cinematic wedding films and timeless editorial photography that capture every authentic emotion with elegance and storytelling depth.',
          tags: ['Wedding Films', 'Event Coverage', 'Editorial Portraits'],
          featured: false,
        },
        {
          id: 'design',
          title: 'Social Media & Print Design',
          description:
            'Scroll-stopping social media visuals, cohesive brand identities, luxury packaging, and print stationery built to make your business unmistakable.',
          tags: ['Social Feeds', 'Brand Identity', 'Packaging & Print'],
          featured: false,
        },
        {
          id: 'marketing',
          title: 'Marketing Plans & Strategy',
          description:
            'Data-backed marketing roadmaps for companies and personal brands — content calendars, positioning, and growth campaigns that convert.',
          tags: ['Growth Plans', 'Corporate & Personal', 'Content Strategy'],
          featured: false,
        },
        {
          id: 'training',
          title: 'Creative Training Courses',
          description:
            'Practical, studio-led workshops in photography, mobile video & editing, and graphic design led by active industry professionals.',
          tags: ['Photography', 'Mobile Video & Editing', 'Graphic Design'],
          featured: true,
        },
      ],
    },
    portfolio: {
      eyebrow: 'Selected Work',
      title: 'Content Crafted to Command Attention',
      subtitle:
        'Click any project to preview sample frames, production details, and deliverables from our commercial, studio, and event work.',
      viewAll: 'View All on Instagram',
      viewSample: 'View Work Sample',
      modal: {
        deliverablesLabel: 'Deliverables & Scope',
        specsLabel: 'Production Specs',
        watchInstagram: 'Watch Full Reel on Instagram',
        bookSimilar: 'Request Similar Project',
        sampleFrames: 'Sample Frames',
      },
      categories: [
        { id: 'all', label: 'All Work' },
        { id: 'commercial', label: 'Commercial' },
        { id: 'studio', label: 'Studio & Brand' },
        { id: 'events', label: 'Weddings & Lifestyle' },
      ],
      items: [
        {
          id: 'piko-cafe',
          category: 'commercial',
          client: 'Piko Cafe',
          title: 'Commercial Beverage & Lifestyle Reel',
          description:
            'Warm editorial cinematography and fast-cut commercial visuals showcasing specialty drinks and cafe ambiance — built to stop the scroll and drive foot traffic.',
          tag: 'Commercial Reel',
          image: '/images/portfolio-commercial.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1tJbZol15/',
          specs: '4K 60fps • 9:16 Reels + 4:5 Stills • Macro Lighting',
          deliverables: ['Commercial Reel', 'Macro Beverage Photography', 'Color Grading', 'Sound Design'],
          gallery: [
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'Signature iced espresso hero shot with warm studio edge lighting',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'Behind-the-scenes cinema rig & tungsten rim light setup',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'Branded table-top & packaging detail composition',
            },
          ],
        },
        {
          id: 'nerd-platform',
          category: 'studio',
          client: 'Nerd Educational Platform',
          title: 'Dark-Studio Educational Content Series',
          description:
            'End-to-end studio filming, dramatic lighting, directing, and bold kinetic Arabic typography for high-retention educational reels and course launches.',
          tag: 'Studio Production',
          image: '/images/hero-studio.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/Dd30W6gEazc/',
          specs: '4K Cinema Log • Multi-Light Dark Studio • Crisp Lavalier Audio',
          deliverables: ['Studio Filming', 'Lighting & Directing', 'Kinetic Typography', 'Multi-Reel Series'],
          gallery: [
            {
              image: '/images/hero-studio.jpg',
              caption: 'Dark obsidian studio set with dramatic orange key/rim lighting',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'Course guide & print stationery visual styling',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'High-contrast moody color grade reference',
            },
          ],
        },
        {
          id: 'brand-print',
          category: 'studio',
          client: 'Moon Brand & Print Studio',
          title: 'Brand Identity, Packaging & Stationery',
          description:
            'Matte-black luxury print collateral, packaging systems, and cohesive social media visual kits engineered to elevate local and regional brands.',
          tag: 'Design & Print',
          image: '/images/portfolio-academy.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/DeY3_uJgasO/',
          specs: 'CMYK Print-Ready • Vector Brand Book • Social Kit',
          deliverables: ['Visual Identity', 'Packaging Design', 'Print Stationery', 'Social Media Templates'],
          gallery: [
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'Matte-black packaging & stationery suite with signature orange accents',
            },
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'Brand lookbook & editorial product presentation',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'Studio art direction for launch campaign',
            },
          ],
        },
        {
          id: 'tawseel-khalil',
          category: 'commercial',
          client: 'Tawseel Al-Khalil',
          title: 'Local Business & Delivery Promo Campaign',
          description:
            'Energetic storefront and delivery promotional reels crafted to highlight speed, reliability, and real local engagement across Hebron.',
          tag: 'Campaign',
          image: '/images/portfolio-delivery.jpg',
          reelUrl: 'https://www.instagram.com/tawseel.alkhalil/reel/DaQt5qpEVII/',
          specs: '4K Vertical Reels • Fast-Cut Edit • Local Ad Campaign',
          deliverables: ['Promo Reels', 'Script & Hooks', 'Storefront Coverage', 'Paid Ad Cuts'],
          gallery: [
            {
              image: '/images/portfolio-delivery.jpg',
              caption: 'Evening urban commercial shoot with warm city bokeh',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'Partner cafe & merchant highlight sequence',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'Studio voiceover & dynamic lighting setup',
            },
          ],
        },
        {
          id: 'luxury-lifestyle',
          category: 'events',
          client: 'Fashion & Interiors',
          title: 'Home Interiors, Footwear & Menswear Shoots',
          description:
            'Clean editorial product cinematography for luxury bedding, footwear, and bespoke business attire — tailored for e-commerce and Instagram catalogs.',
          tag: 'Product & Fashion',
          image: '/images/portfolio-fashion.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1r5eHIXgn/',
          specs: 'Full-Frame Stills + 4K Reels • Editorial Retouching',
          deliverables: ['Product Photography', 'Fashion Reels', 'Studio Styling', 'Catalog Retouching'],
          gallery: [
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'Minimalist footwear & tailored menswear studio frame',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'Luxury accessory & packaging flatlay composition',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'Warm editorial lighting study',
            },
          ],
        },
        {
          id: 'weddings',
          category: 'events',
          client: 'Weddings & Celebrations',
          title: 'Cinematic Wedding Films & Photography',
          description:
            'Story-driven wedding coverage blending timeless black-and-white moments with cinematic color grading, drone accents, and emotional soundtracks.',
          tag: 'Weddings',
          image: '/images/portfolio-wedding.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/DZNtUWkqI1y/',
          specs: 'Full-Day Coverage • Highlight Film + Full Edit • Photo Album',
          deliverables: ['Cinematic Highlight Film', 'Editorial Portraits', 'Event Coverage', 'Luxury Print Album'],
          gallery: [
            {
              image: '/images/portfolio-wedding.jpg',
              caption: 'Golden-hour cinematic portrait with warm film tones',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'Cinema camera & stabilizer production setup',
            },
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'Groom attire & detail editorial framing',
            },
          ],
        },
      ] as PortfolioItem[],
    },
    academy: {
      eyebrow: 'Moon Academy',
      title: 'Learn Photography, Video & Design From Working Creators',
      subtitle:
        'Turn your passion into a marketable skill with practical, hands-on training in Hebron — from shooting with a smartphone to professional editing and graphic design.',
      featuredBadge: 'Flagship Program',
      featuredTitle: 'Mobile Photography, Video & Editing Course',
      featuredDesc:
        'Master framing, lighting, camera movement, and professional editing directly from your phone — built for content creators, business owners, and aspiring filmmakers.',
      highlights: [
        { label: 'Duration', value: '1 Month' },
        { label: 'Schedule', value: '3 Days / Week' },
        { label: 'Hands-On', value: '26 Training Hours' },
      ],
      otherTracks: [
        {
          title: 'Photography Mastery',
          desc: 'Camera fundamentals, studio lighting, product & portrait composition.',
        },
        {
          title: 'Graphic & Social Media Design',
          desc: 'Visual hierarchy, brand systems, commercial posts, and print-ready artwork.',
        },
      ],
      cta: 'Enroll via WhatsApp',
    },
    process: {
      eyebrow: 'How We Work',
      title: 'From First Idea to Final Cut',
      steps: [
        {
          num: '01',
          title: 'Discovery & Strategy',
          desc: 'We align on your brand voice, target audience, and campaign goals to build a focused creative brief.',
        },
        {
          num: '02',
          title: 'Concept & Direction',
          desc: 'Hooks, shot lists, lighting plans, and visual direction designed to hold attention from second one.',
        },
        {
          num: '03',
          title: 'Studio Production',
          desc: 'Cinema-grade filming, photography, sound, and editing executed with precision and speed.',
        },
        {
          num: '04',
          title: 'Launch & Growth',
          desc: 'Delivered in ready-to-publish formats paired with marketing plans that turn views into customers.',
        },
      ],
    },
    contact: {
      eyebrow: 'Let’s Create Together',
      title: 'Ready to Elevate Your Brand?',
      subtitle:
        'Book a commercial shoot, request a custom marketing plan, reserve your wedding date, or enroll in our next training course.',
      locationLabel: 'Studio Location',
      locationValue: 'Hebron – Al-Jalda, Palestine',
      whatsappLabel: 'WhatsApp & Direct Call',
      instagramLabel: 'Instagram Portfolio',
      form: {
        name: 'Your Name',
        namePlaceholder: 'e.g. Ahmad Al-Tamimi',
        service: 'What do you need?',
        servicesList: [
          'Photography & Video Production',
          'Social Media & Print Design',
          'Marketing Plan & Strategy',
          'Weddings & Events Coverage',
          'Training Courses (Academy)',
        ],
        details: 'Project Details',
        detailsPlaceholder: 'Tell us about your brand, product, event date, or course interest...',
        submit: 'Send via WhatsApp',
        note: 'Opens a pre-filled WhatsApp message directly with Moon Media (0594666880).',
      },
    },
    footer: {
      tagline: 'Your Story, Our Vision — Craft content worthy of your brand.',
      rights: 'Moon Media (شركة مون ميديا). All rights reserved.',
    },
  },
  ar: {
    brandName: 'شركة مون ميديا',
    brandSub: 'للإنتاج الإعلامي والتسويق الإبداعي',
    nav: {
      services: 'خدماتنا',
      work: 'أعمالنا',
      academy: 'الدورات',
      process: 'آلية العمل',
      contact: 'تواصل معنا',
      cta: 'احجز تصويرك الآن',
    },
    hero: {
      badge: 'الخليل - الجلدة • @moon.media.ps',
      headlineTop: 'نصنع محتوى',
      headlineAccent: 'يليق بعلامتك.',
      subheadline:
        'رؤيتنا تصنع قصتك — نقدم التصوير الفوتوغرافي والفيديو التجاري، تغطية المناسبات والأفراح، تصاميم السوشال ميديا والمطبوعات، الخطط التسويقية، والدورات التدريبية الاحترافية.',
      primaryCta: 'ابدأ مشروعك الآن',
      secondaryCta: 'تصفح أعمالنا',
      reelLabel: 'استوديو مون ميديا',
      reelMeta: 'تصوير • إضاءة • إخراج • هوية بصرية',
      stats: [
        { value: '+180', label: 'عمل وفيديو احترافي' },
        { value: '+2K', label: 'متابع وعميل' },
        { value: '5', label: 'تخصصات إبداعية' },
        { value: '26', label: 'ساعة تدريبية عملية' },
      ],
    },
    services: {
      eyebrow: 'خدماتنا',
      title: 'حلول إعلامية وتسويقية متكاملة تحت سقف واحد',
      subtitle:
        'كل ما تحتاجه علامتك التجارية لتتميز على منصات التواصل، في السوق، وفي المطبوعات بأعلى معايير الجودة.',
      items: [
        {
          id: 'production',
          title: 'تصوير فوتوغرافي وفيديو',
          description:
            'إنتاج ريلز إعلانية، تصوير منتجات وكافيهات، حلقات استوديو بإضاءة سينمائية، وإخراج احترافي يعكس قوة علامتك التجارية.',
          tags: ['ريلز تجارية', 'تصوير منتجات', 'إضاءة استوديو', 'إخراج'],
          featured: true,
        },
        {
          id: 'weddings',
          title: 'مناسبات وأفراح',
          description:
            'تغطية سينمائية للأعراس والمناسبات الخاصة بتفاصيل راقية ولقطات خالدة تحكي أجمل لحظاتكم.',
          tags: ['أفلام أعراس', 'تغطية مناسبات', 'جلسات تصوير'],
          featured: false,
        },
        {
          id: 'design',
          title: 'تصاميم سوشال ميديا ومطبوعات',
          description:
            'تصاميم جذابة لمنصات التواصل، هويات بصرية متكاملة، وتصاميم مطبوعات وتغليف احترافية ترفع قيمة مشروعك.',
          tags: ['سوشال ميديا', 'هوية بصرية', 'مطبوعات وتغليف'],
          featured: false,
        },
        {
          id: 'marketing',
          title: 'خطط تسويقية للشركات والأفراد',
          description:
            'استراتيجيات تسويق مدروسة، خطط محتوى شهرية، وحملات إعلانية مصممة لزيادة المبيعات وبناء حضور رقمي قوي.',
          tags: ['خطط نمو', 'شركات وأفراد', 'استراتيجية محتوى'],
          featured: false,
        },
        {
          id: 'training',
          title: 'دورات تدريبية عملية',
          description:
            'دورات تطبيقية في التصوير الفوتوغرافي، تصوير الفيديو والمونتاج بالموبايل، والتصميم الجرافيكي بإشراف مدربين محترفين.',
          tags: ['دورات التصوير', 'مونتاج بالموبايل', 'دورات التصميم'],
          featured: true,
        },
      ],
    },
    portfolio: {
      eyebrow: 'مختارات من أعمالنا',
      title: 'محتوى بصري يلفت الأنظار ويحقق النتائج',
      subtitle:
        'اضغط على أي عمل لمشاهدة لقطات ونماذج من الإنتاج، تفاصيل التنفيذ، ومخرجات المشروع.',
      viewAll: 'شاهد كل الأعمال على إنستغرام',
      viewSample: 'شاهد نموذج العمل',
      modal: {
        deliverablesLabel: 'مخرجات ونطاق العمل',
        specsLabel: 'مواصفات الإنتاج',
        watchInstagram: 'شاهد الفيديو الكامل على إنستغرام',
        bookSimilar: 'اطلب عملاً مشابهاً',
        sampleFrames: 'لقطات من العمل',
      },
      categories: [
        { id: 'all', label: 'الكل' },
        { id: 'commercial', label: 'تجاري وإعلاني' },
        { id: 'studio', label: 'استوديو وتصميم' },
        { id: 'events', label: 'أعراس ومنتجات' },
      ],
      items: [
        {
          id: 'piko-cafe',
          category: 'commercial',
          client: 'بيكو كافيه',
          title: 'إعلان تجاري وريلز للمشروبات والأجواء',
          description:
            'تصوير سينمائي دافئ وإخراج سريع الإيقاع لإبراز جودة المشروبات وتجربة الكافيه بأسلوب عصري يجذب العملاء.',
          tag: 'ريلز تجارية',
          image: '/images/portfolio-commercial.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1tJbZol15/',
          specs: '4K 60fps • ريلز طولية 9:16 + صور إعلانية • إضاءة ماكرو',
          deliverables: ['ريلز تجارية', 'تصوير ماكرو للمشروبات', 'تلوين سينمائي', 'هندسة صوتية'],
          gallery: [
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'لقطة رئيسية للمشروبات الباردة بإضاءة استوديو دافئة',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'كواليس تجهيز الكاميرا السينمائية والإضاءة الخلفية',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'تنسيق التفاصيل والهوية البصرية للمنتجات',
            },
          ],
        },
        {
          id: 'nerd-platform',
          category: 'studio',
          client: 'منصة نيرد التعليمية',
          title: 'سلسلة محتوى تعليمي داخل الاستوديو',
          description:
            'تصوير، إضاءة استوديو داكنة، إخراج، ومونتاج احترافي بعناوين جذابة لتحقيق أعلى تفاعل ومشاهدة للمحتوى التعليمي.',
          tag: 'إنتاج استوديو',
          image: '/images/hero-studio.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/Dd30W6gEazc/',
          specs: 'تصوير 4K سينمائي • إضاءة استوديو داكنة • صوت نقي',
          deliverables: ['تصوير استوديو', 'إضاءة وإخراج', 'مونتاج وعناوين حركية', 'سلسلة ريلز'],
          gallery: [
            {
              image: '/images/hero-studio.jpg',
              caption: 'تجهيز الاستوديو الداكن مع إضاءة برتقالية مميزة',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'تصوير وإبراز المطبوعات والدوسيات التعليمية',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'معالجة لونية سينمائية عالية التباين',
            },
          ],
        },
        {
          id: 'brand-print',
          category: 'studio',
          client: 'تصاميم ومطبوعات مون ميديا',
          title: 'هوية بصرية، تغليف ومطبوعات فاخرة',
          description:
            'تصاميم مطبوعات وتغليف بهوية متناسقة وحضور احترافي يعكس تميز الشركات والمتاجر على أرض الواقع والمنصات الرقمية.',
          tag: 'تصاميم ومطبوعات',
          image: '/images/portfolio-academy.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/DeY3_uJgasO/',
          specs: 'ملفات جاهزة للطباعة CMYK • دليل هوية • قوالب سوشال ميديا',
          deliverables: ['هوية بصرية', 'تصميم تغليف', 'مطبوعات مكتبية', 'قوالب سوشال ميديا'],
          gallery: [
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'مطبوعات وتغليف أسود مطفي بلمسات برتقالية فاخرة',
            },
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'عرض المنتجات بأسلوب تحريري متناسق مع الهوية',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'إخراج بصري لحملة إطلاق العلامة التجارية',
            },
          ],
        },
        {
          id: 'tawseel-khalil',
          category: 'commercial',
          client: 'توصيل الخليل',
          title: 'حملة فيديوهات ترويجية للأعمال المحلية',
          description:
            'إنتاج ريلز ترويجية حيوية للمحلات وخدمات التوصيل لتعزيز الوصول والمبيعات وزيادة التفاعل المحلي في الخليل.',
          tag: 'حملة إعلانية',
          image: '/images/portfolio-delivery.jpg',
          reelUrl: 'https://www.instagram.com/tawseel.alkhalil/reel/DaQt5qpEVII/',
          specs: 'ريلز 4K سريعة الإيقاع • سيناريو تسويقي • حملات ممولة',
          deliverables: ['فيديوهات ترويجية', 'كتابة سيناريو وهوك', 'تغطية محلات', 'نسخ للإعلانات الممولة'],
          gallery: [
            {
              image: '/images/portfolio-delivery.jpg',
              caption: 'لقطة ترويجية مسائية بإضاءة مدينة دافئة',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'تغطية المطاعم والكافيهات الشريكة في الحملة',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'تسجيل وإخراج الإعلانات بجودة استوديو',
            },
          ],
        },
        {
          id: 'luxury-lifestyle',
          category: 'events',
          client: 'أزياء ومفروشات',
          title: 'جلسات تصوير منتجات ومفروشات وأزياء',
          description:
            'تصوير منتجات بإضاءة ناعمة وتكوين راقٍ للمفروشات، الأحذية، والبدلات الرسمية — جاهز للمتاجر الإلكترونية وكتالوجات إنستغرام.',
          tag: 'تصوير منتجات',
          image: '/images/portfolio-fashion.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1r5eHIXgn/',
          specs: 'صور عالية الدقة + ريلز 4K • معالجة وتعديل احترافي',
          deliverables: ['تصوير منتجات', 'ريلز أزياء', 'تنسيق جلسة تصوير', 'تعديل ومعالجة صور'],
          gallery: [
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'لقطة استوديو فاخرة للأحذية والبدلات الرسمية',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'تصوير التفاصيل والتغليف بأسلوب عصري',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'توزيع إضاءة دافئة لإبراز الخامات',
            },
          ],
        },
        {
          id: 'weddings',
          category: 'events',
          client: 'أعراس ومناسبات',
          title: 'تغطية سينمائية للأفراح والمناسبات',
          description:
            'توثيق اللحظات الأجمل بتصوير فوتوغرافي وفيديو سينمائي يجمع بين الأناقة والعفوية مع مونتاج موسيقي وألبومات فاخرة.',
          tag: 'أعراس',
          image: '/images/portfolio-wedding.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/DZNtUWkqI1y/',
          specs: 'تغطية يوم كامل • فيلم ملخص سينمائي + تصوير فوتوغرافي',
          deliverables: ['فيلم عرس سينمائي', 'جلسات تصوير عرسان', 'تغطية الحفل', 'ألبوم مطبوع فاخر'],
          gallery: [
            {
              image: '/images/portfolio-wedding.jpg',
              caption: 'لقطة سينمائية دافئة بألوان فيلم راقية',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'معدات التصوير السينمائي والمانع للاهتزاز',
            },
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'تصوير تفاصيل إطلالة العريس والأناقة',
            },
          ],
        },
      ] as PortfolioItem[],
    },
    academy: {
      eyebrow: 'أكاديمية مون ميديا',
      title: 'تعلّم التصوير والمونتاج والتصميم بشكل عملي',
      subtitle:
        'طوّر مهاراتك وابدأ مسارك المهني مع دورات تطبيقية في الخليل — من التصوير والمونتاج بالموبايل إلى احتراف الكاميرا والتصميم الجرافيكي.',
      featuredBadge: 'الدورة الأكثر طلباً',
      featuredTitle: 'دورة التصوير الفوتوغرافي وتصوير الفيديو والمونتاج بالموبايل',
      featuredDesc:
        'تعلّم أساسيات التكوين والإضاءة وحركة الكاميرا والمونتاج الاحترافي باستخدام هاتفك فقط — مثالية لصناع المحتوى وأصحاب المشاريع.',
      highlights: [
        { label: 'المدة', value: 'شهر كامل' },
        { label: 'اللقاءات', value: '3 أيام أسبوعياً' },
        { label: 'التطبيق', value: '26 ساعة تدريبية' },
      ],
      otherTracks: [
        {
          title: 'دورات التصوير الاحترافي',
          desc: 'أساسيات الكاميرا، إضاءة الاستوديو، وتصوير المنتجات والبورتريه.',
        },
        {
          title: 'دورات التصميم الجرافيكي',
          desc: 'تصميم السوشال ميديا، الهويات البصرية، وتجهيز الملفات للطباعة.',
        },
      ],
      cta: 'سجّل الآن عبر واتساب',
    },
    process: {
      eyebrow: 'كيف نعمل',
      title: 'من الفكرة الأولى إلى النتيجة المبهرة',
      steps: [
        {
          num: '01',
          title: 'الفهم والتخطيط',
          desc: 'ندرس علامتك التجارية والجمهور المستهدف لنضع خطة إبداعية وتسويقية واضحة.',
        },
        {
          num: '02',
          title: 'الفكرة والسيناريو',
          desc: 'نجهز الأفكار، زوايا التصوير، والإضاءة لضمان محتوى يجذب المشاهد من أول ثانية.',
        },
        {
          num: '03',
          title: 'الإنتاج والمونتاج',
          desc: 'تنفيذ التصوير والمونتاج والتصميم بأحدث الأدوات وبأعلى جودة بصرية.',
        },
        {
          num: '04',
          title: 'الإطلاق والنمو',
          desc: 'تسليم المحتوى جاهزاً للنشر مع خطط تسويقية تحوّل المشاهدات إلى عملاء.',
        },
      ],
    },
    contact: {
      eyebrow: 'لنصنع التميز معاً',
      title: 'جاهز لنقل علامتك للمستوى التالي؟',
      subtitle:
        'اطلب تصويرك الآن، احصل على خطة تسويقية، احجز تغطية مناسبتك، أو سجّل في دوراتنا التدريبية القادمة.',
      locationLabel: 'موقع الشركة',
      locationValue: 'الخليل - الجلدة، فلسطين',
      whatsappLabel: 'واتساب واتصال مباشر',
      instagramLabel: 'حساب إنستغرام',
      form: {
        name: 'الاسم الكامل',
        namePlaceholder: 'مثال: أحمد التميمي',
        service: 'الخدمة المطلوبة',
        servicesList: [
          'تصوير فوتوغرافي وفيديو تجاري',
          'تصاميم سوشال ميديا ومطبوعات',
          'خطة تسويقية للشركات أو الأفراد',
          'تغطية مناسبات وأفراح',
          'التسجيل في الدورات التدريبية',
        ],
        details: 'تفاصيل المشروع',
        detailsPlaceholder: 'أخبرنا عن مشروعك، نوع التصوير، موعد المناسبة، أو الدورة التي ترغب بها...',
        submit: 'إرسال عبر واتساب',
        note: 'سيتم فتح رسالة واتساب جاهزة مباشرة مع شركة مون ميديا (0594666880).',
      },
    },
    footer: {
      tagline: 'نصنع محتوى يليق بعلامتك — Your Story, Our Vision.',
      rights: 'شركة مون ميديا (Moon Media). جميع الحقوق محفوظة.',
    },
  },
} as const
