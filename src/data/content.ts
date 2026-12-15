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

export interface ProductItem {
  id: string
  category: string
  name: string
  description: string
  price: number
  originalPrice?: number
  currency: string
  badge?: string
  image: string
  specs: string
  features: string[]
  inStock: boolean
}

export const CONTENT = {
  en: {
    brandName: 'Moon Media',
    brandSub: 'Creative Production & Marketing',
    nav: {
      services: 'Services',
      websites: 'Websites',
      work: 'Portfolio',
      products: 'Store',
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
    websites: {
      eyebrow: 'Build Your Website',
      title: 'Modern Websites Built to Convert & Scale',
      subtitle:
        'From sleek business portfolios and high-converting landing pages to full e-commerce stores — we design and engineer fast, mobile-first bilingual websites tailored to your brand.',
      ctaLabel: 'Request This Website',
      customCta: 'Start Your Website Project',
      highlights: [
        'Mobile-First & Responsive',
        'Arabic & English (RTL/LTR)',
        'Fast Performance & SEO',
        'WhatsApp & Payment Ready',
      ],
      packages: [
        {
          id: 'business-site',
          badge: 'Business',
          title: 'Company & Brand Website',
          description:
            'A polished multi-section website that showcases your brand identity, services, portfolio, and contact channels with studio-grade design.',
          features: [
            'Custom UI/UX tailored to your brand',
            'Arabic & English + Light/Dark mode',
            'Admin dashboard to edit content anytime',
            'Domain, SSL & fast cloud hosting setup',
          ],
          featured: false,
        },
        {
          id: 'ecommerce-store',
          badge: 'Most Popular',
          title: 'E-Commerce Online Store',
          description:
            'A complete online store built to sell your products 24/7 with product categories, shopping cart, order management, and WhatsApp or card checkout.',
          features: [
            'Product catalog, search & smart filters',
            'Shopping cart & instant WhatsApp/online orders',
            'Easy inventory & pricing management panel',
            'Analytics, SEO & social pixel integration',
          ],
          featured: true,
        },
        {
          id: 'landing-booking',
          badge: 'Fast Launch',
          title: 'Landing Page & Booking System',
          description:
            'High-converting campaign pages and appointment or course booking systems engineered to turn social media traffic into paying customers.',
          features: [
            'Conversion-focused layout & clear CTAs',
            'Online booking, forms & lead capture',
            'Lightning-fast load speed on mobile',
            'Direct integration with Instagram & Ads',
          ],
          featured: false,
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
          'Website Design & Development',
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
    products: {
      eyebrow: 'Moon Store',
      title: 'Creator Gear & Ready-Made Packages',
      subtitle:
        'Hand-picked studio accessories, lighting kits, and ready-to-launch content packs — browse, add to cart, and order directly via WhatsApp.',
      searchPlaceholder: 'Search products...',
      allCategoryLabel: 'All Products',
      addToCart: 'Add to Cart',
      orderNow: 'Order via WhatsApp',
      viewDetails: 'Details',
      outOfStock: 'Out of Stock',
      inStockLabel: 'In Stock',
      cartTitle: 'Your Order Cart',
      cartEmpty: 'Your cart is empty. Add products to send an order via WhatsApp.',
      cartCheckout: 'Send Order via WhatsApp',
      cartClear: 'Clear Cart',
      totalLabel: 'Total',
      categories: [
        { id: 'all', label: 'All Products' },
        { id: 'cameras', label: 'Cameras' },
        { id: 'audio', label: 'Audio & Mics' },
        { id: 'lighting', label: 'Lighting & Flash' },
        { id: 'accessories', label: 'Gimbals & Tripods' },
        { id: 'packages', label: 'Digital & Packs' },
      ],
      items: [
        {
          id: 'sony-zv-e10-ii',
          category: 'cameras',
          name: 'Sony ZV-E10 II Mirrorless Camera + 16-50mm Kit',
          description:
            '26MP APS-C creator powerhouse with 4K 60fps 10-bit video, fast Eye-AF, and vertical UI — ideal for Reels, YouTube, and product shoots.',
          price: 3850,
          originalPrice: 4100,
          currency: '₪',
          badge: 'Best for Creators',
          image: '/images/products/sony-zv-e10-ii.jpg',
          specs: '26MP APS-C • 4K 60fps 10-bit • Sony E-Mount',
          features: ['Includes 16-50mm f/3.5-5.6 OSS II lens', '10-bit 4:2:2 S-Log3 color', 'Product Showcase & Cinematic Vlog modes'],
          inStock: true,
        },
        {
          id: 'sony-a6700-kit',
          category: 'cameras',
          name: 'Sony A6700 Hybrid Camera (Pro Photo & Video)',
          description:
            'Flagship APS-C hybrid mirrorless camera with 5-axis IBIS, AI subject tracking, and 4K 120fps slow motion — built for weddings and commercial work.',
          price: 5400,
          originalPrice: 5750,
          currency: '₪',
          badge: 'Pro Choice',
          image: '/images/products/sony-a6700-kit.jpg',
          specs: '26MP BSI • 4K 120fps • 5-Axis IBIS • AI AF',
          features: ['Dedicated AI autofocus processor', 'Weather-sealed magnesium body', 'Long-life NP-FZ100 battery'],
          inStock: true,
        },
        {
          id: 'canon-eos-r50-kit',
          category: 'cameras',
          name: 'Canon EOS R50 Creator Kit + RF-S 18-45mm',
          description:
            'Compact, beginner-friendly mirrorless camera with crisp 4K oversampled video and Dual Pixel CMOS AF II for social media and product photography.',
          price: 2950,
          originalPrice: 3200,
          currency: '₪',
          badge: 'Beginner Friendly',
          image: '/images/products/canon-eos-r50-kit.jpg',
          specs: '24.2MP APS-C • 4K 30fps • Canon RF Mount',
          features: ['Includes RF-S 18-45mm IS STM lens', 'Vari-angle touch screen', 'Lightweight 375g travel body'],
          inStock: true,
        },
        {
          id: 'dji-mic-2-combo',
          category: 'audio',
          name: 'DJI Mic 2 Wireless System (2 TX + 1 RX + Case)',
          description:
            'Pro dual-channel wireless microphone with 32-bit float internal recording and intelligent noise cancelling for cameras, iPhone, and Android.',
          price: 1350,
          originalPrice: 1490,
          currency: '₪',
          badge: 'Pro Audio',
          image: '/images/products/dji-mic-2-combo.jpg',
          specs: '32-bit Float • 250m Range • 18h Charging Case',
          features: ['2 transmitters + touchscreen receiver', 'Built-in 8GB backup recording per mic', 'USB-C, Lightning & 3.5mm TRS adapters'],
          inStock: true,
        },
        {
          id: 'rode-videomic-go-ii',
          category: 'audio',
          name: 'Rode VideoMic GO II Directional Shotgun Mic',
          description:
            'Ultra-lightweight broadcast shotgun microphone that plugs straight into cameras (3.5mm) or phones/laptops (USB-C) with zero batteries needed.',
          price: 420,
          originalPrice: 480,
          currency: '₪',
          badge: 'Studio Essential',
          image: '/images/products/rode-videomic-go-ii.jpg',
          specs: 'Shotgun Condenser • 3.5mm TRS & USB-C • 89g',
          features: ['No battery required (plug-in power)', 'HELIX isolation shock mount included', 'Works with cameras, phones & PCs'],
          inStock: true,
        },
        {
          id: 'wireless-lav-mic',
          category: 'audio',
          name: 'Dual Wireless Lavalier Microphone Kit',
          description:
            'Crystal-clear budget dual wireless clip-on mics with active noise cancellation — plug & play for iPhone, Android (Type-C), and DSLR cameras.',
          price: 150,
          originalPrice: 190,
          currency: '₪',
          badge: 'Creator Pick',
          image: '/images/products/wireless-lav-mic.jpg',
          specs: '2.4GHz Wireless • 50m Range • Charging Case',
          features: ['2 transmitters + 1 receiver', 'Smart noise reduction', 'Up to 18 hours with charging case'],
          inStock: true,
        },
        {
          id: 'godox-sl60iid-kit',
          category: 'lighting',
          name: 'Godox SL60IID 60W Studio LED + Octabox Kit',
          description:
            'Continuous 60W daylight studio key light with Bowens mount, ultra-quiet cooling, and app control — perfect for YouTube, studio & product shoots.',
          price: 790,
          originalPrice: 890,
          currency: '₪',
          badge: 'Studio Key Light',
          image: '/images/products/godox-sl60iid-kit.jpg',
          specs: '60W • 5600K Daylight • CRI 96+ • Bowens Mount',
          features: ['Includes 65cm softbox & stand mount', 'Bluetooth app & remote control', '8 built-in FX lighting effects'],
          inStock: true,
        },
        {
          id: 'godox-v1-flash',
          category: 'lighting',
          name: 'Godox V1 Round-Head TTL Camera Flash',
          description:
            'Professional round-head speedlight with natural soft falloff, 1/8000s HSS, and fast-recycling Li-ion battery — essential for weddings and events.',
          price: 920,
          originalPrice: 1020,
          currency: '₪',
          badge: 'Wedding Pro',
          image: '/images/products/godox-v1-flash.jpg',
          specs: '76Ws • TTL & HSS 1/8000s • Li-ion Battery',
          features: ['Magnetic round head for modifiers', '1.5s fast recycle time (480 full flashes)', 'Available for Sony & Canon mounts'],
          inStock: true,
        },
        {
          id: 'rgb-led-panel',
          category: 'lighting',
          name: 'Pro Bi-Color & RGB LED Video Light',
          description:
            'Compact high-CRI studio light for Reels, product shoots, and interviews with adjustable color temperature (2700K–6500K) and full RGB modes.',
          price: 180,
          originalPrice: 220,
          currency: '₪',
          badge: 'Best Seller',
          image: '/images/products/rgb-led-panel.jpg',
          specs: 'CRI 96+ • 2700K–6500K • USB-C Rechargeable',
          features: ['Full 360° RGB spectrum', 'Built-in 4000mAh battery', 'Cold shoe & 1/4" tripod mount'],
          inStock: true,
        },
        {
          id: 'dji-rs3-mini-gimbal',
          category: 'accessories',
          name: 'DJI RS 3 Mini Camera Gimbal Stabilizer',
          description:
            'Featherweight 795g 3-axis mirrorless camera gimbal with 2kg payload and native vertical shooting for cinematic wedding films and Reels.',
          price: 1290,
          originalPrice: 1420,
          currency: '₪',
          badge: 'Cinema Smooth',
          image: '/images/products/dji-rs3-mini-gimbal.jpg',
          specs: '795g Weight • 2kg Payload • Native Vertical',
          features: ['Bluetooth wireless shutter control', '1.4-inch full-color touchscreen', 'Up to 10-hour battery life'],
          inStock: true,
        },
        {
          id: 'pro-carbon-tripod',
          category: 'accessories',
          name: 'Heavy-Duty Fluid Head Video Tripod (175cm)',
          description:
            'Sturdy aluminum video tripod with silky-smooth pan/tilt fluid head and quick-release plate for interviews, product shoots, and events.',
          price: 320,
          originalPrice: 380,
          currency: '₪',
          badge: 'Essential',
          image: '/images/products/pro-carbon-tripod.jpg',
          specs: 'Max Height 175cm • 8kg Load • Fluid Head',
          features: ['360° smooth pan & -75°/+90° tilt', 'Built-in bubble level & carry bag', 'Compatible with all DSLR & mirrorless cameras'],
          inStock: true,
        },
        {
          id: 'mobile-gimbal-kit',
          category: 'accessories',
          name: '3-Axis Smartphone Gimbal Stabilizer',
          description:
            'Ultra-smooth cinematic phone stabilization with AI face tracking, built-in extension rod, and mini tripod for Reels and events.',
          price: 340,
          originalPrice: 390,
          currency: '₪',
          badge: 'New',
          image: '/images/products/mobile-gimbal-kit.jpg',
          specs: '3-Axis Stabilization • AI Tracking • Foldable',
          features: ['One-tap vertical/horizontal switch', 'Gesture control & AI tracking', 'Compact travel pouch included'],
          inStock: true,
        },
        {
          id: 'reels-starter-pack',
          category: 'packages',
          name: 'Moon Media 4-Reels Business Starter Pack',
          description:
            'Ready-to-book monthly starter package: 4 filmed & edited commercial Reels + 8 edited product photos delivered ready for Instagram & TikTok.',
          price: 650,
          currency: '₪',
          badge: 'Popular Pack',
          image: '/images/portfolio-commercial.jpg',
          specs: '4K Reels • Color Graded • Fast 5-Day Delivery',
          features: ['Script & hook planning', 'On-site or studio filming', 'Captions, music & color grading'],
          inStock: true,
        },
      ],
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
      websites: 'بناء المواقع',
      work: 'أعمالنا',
      products: 'المتجر',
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
    websites: {
      eyebrow: 'بناء المواقع الإلكترونية',
      title: 'مواقع إلكترونية احترافية تصنع الفرق لعلامتك',
      subtitle:
        'من المواقع التعريفية للشركات وصفحات الهبوط عالية التحويل إلى المتاجر الإلكترونية المتكاملة — نصمم ونبرمج مواقع سريعة ومتجاوبة ثنائية اللغة تليق بعلامتك التجارية.',
      ctaLabel: 'اطلب هذا الموقع الآن',
      customCta: 'ابدأ مشروع موقعك الآن',
      highlights: [
        'متجاوب مع جميع الشاشات',
        'دعم العربية والإنجليزية',
        'سرعة عالية وتهيئة لمحركات البحث',
        'ربط واتساب والدفع الإلكتروني',
      ],
      packages: [
        {
          id: 'business-site',
          badge: 'للشركات',
          title: 'موقع تعريفي للشركات والعلامات',
          description:
            'موقع متكامل يعكس هوية علامتك التجارية ويعرض خدماتك ومعرض أعمالك وطرق التواصل بأسلوب عصري واحترافي.',
          features: [
            'تصميم واجهات مخصص لهوية علامتك',
            'دعم العربية والإنجليزية والوضع الليلي والنهاري',
            'لوحة تحكم سهلة لتعديل المحتوى بأي وقت',
            'ربط الدومين وشهادة الحماية والاستضافة',
          ],
          featured: false,
        },
        {
          id: 'ecommerce-store',
          badge: 'الأكثر طلباً',
          title: 'متجر إلكتروني متكامل',
          description:
            'متجر احترافي لبيع منتجاتك على مدار الساعة مع تصنيفات ذكية، سلة مشتريات، وطلب مباشر عبر واتساب أو الدفع الإلكتروني.',
          features: [
            'عرض المنتجات مع بحث وتصفية متقدمة',
            'سلة مشتريات وطلب فوري عبر واتساب أو أونلاين',
            'لوحة إدارة سهلة للمنتجات والأسعار والمخزون',
            'ربط بيكسل الإعلانات وتحليلات الزوار',
          ],
          featured: true,
        },
        {
          id: 'landing-booking',
          badge: 'إطلاق سريع',
          title: 'صفحة هبوط ونظام حجوزات',
          description:
            'صفحات مخصصة للحملات الإعلانية وأنظمة حجز المواعيد والدورات مصممة لتحويل زوار السوشال ميديا إلى عملاء فعليين.',
          features: [
            'تصميم مركز على زيادة المبيعات والتحويلات',
            'نماذج حجز وتسجيل ذكية ومرتبطة مباشرة',
            'أداء فائق السرعة على الهواتف الذكية',
            'جاهزة للربط مع حملات إنستغرام وفيسبوك',
          ],
          featured: false,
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
          'تصميم وبرمجة موقع إلكتروني',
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
    products: {
      eyebrow: 'متجر مون ميديا',
      title: 'معدات التصوير وباقات المحتوى الجاهزة',
      subtitle:
        'معدات وإكسسوارات تصوير مختارة بعناية لصنّاع المحتوى، بالإضافة لباقات إنتاج جاهزة — تصفّح المنتجات، أضفها للسلة، واطلب مباشرة عبر واتساب.',
      searchPlaceholder: 'ابحث عن منتج...',
      allCategoryLabel: 'كل المنتجات',
      addToCart: 'أضف للسلة',
      orderNow: 'اطلب عبر واتساب',
      viewDetails: 'التفاصيل',
      outOfStock: 'غير متوفر حالياً',
      inStockLabel: 'متوفر',
      cartTitle: 'سلة الطلبات',
      cartEmpty: 'السلة فارغة حالياً. أضف المنتجات التي تريدها لإرسال الطلب عبر واتساب.',
      cartCheckout: 'إرسال الطلب عبر واتساب',
      cartClear: 'إفراغ السلة',
      totalLabel: 'المجموع',
      categories: [
        { id: 'all', label: 'كل المنتجات' },
        { id: 'cameras', label: 'كاميرات' },
        { id: 'audio', label: 'مايكات وصوت' },
        { id: 'lighting', label: 'إضاءة وفلاش' },
        { id: 'accessories', label: 'جيمبل وترايبود' },
        { id: 'packages', label: 'باقات جاهزة' },
      ],
      items: [
        {
          id: 'sony-zv-e10-ii',
          category: 'cameras',
          name: 'كاميرا Sony ZV-E10 II مع عدسة 16-50mm',
          description:
            'كاميرا ميرورلس 26 ميجابكسل لصنّاع المحتوى بتصوير 4K 60fps 10-bit وتركيز تلقائي فائق السرعة — مثالية للريلز ويوتيوب وتصوير المنتجات.',
          price: 3850,
          originalPrice: 4100,
          currency: 'شيكل',
          badge: 'الأفضل لصنّاع المحتوى',
          image: '/images/products/sony-zv-e10-ii.jpg',
          specs: '26MP APS-C • 4K 60fps 10-bit • Sony E-Mount',
          features: ['تشمل عدسة 16-50mm OSS II', 'ألوان 10-bit S-Log3 سينمائية', 'وضع عرض المنتجات والتصوير العمودي'],
          inStock: true,
        },
        {
          id: 'sony-a6700-kit',
          category: 'cameras',
          name: 'كاميرا Sony A6700 الاحترافية (فيديو وصور)',
          description:
            'كاميرا هجينة متطورة بمانع اهتزاز داخلي خماسي المحاور، تركيز بالذكاء الاصطناعي، وتصوير 4K 120fps — مثالية للأعراس والإعلانات.',
          price: 5400,
          originalPrice: 5750,
          currency: 'شيكل',
          badge: 'اختيار المحترفين',
          image: '/images/products/sony-a6700-kit.jpg',
          specs: '26MP BSI • 4K 120fps • مانع اهتزاز IBIS',
          features: ['معالج ذكاء اصطناعي لتتبع الوجوه والعيون', 'جسم مقاوم للغبار والرطوبة', 'بطارية NP-FZ100 طويلة الأمد'],
          inStock: true,
        },
        {
          id: 'canon-eos-r50-kit',
          category: 'cameras',
          name: 'كاميرا Canon EOS R50 مع عدسة 18-45mm',
          description:
            'كاميرا خفيفة ومثالية للمبتدئين وأصحاب المتاجر بتصوير 4K واضح وألوان كانون الطبيعية وتركيز Dual Pixel سريع لتصوير المنتجات والسوشال ميديا.',
          price: 2950,
          originalPrice: 3200,
          currency: 'شيكل',
          badge: 'مناسبة للمبتدئين',
          image: '/images/products/canon-eos-r50-kit.jpg',
          specs: '24.2MP APS-C • 4K 30fps • Canon RF',
          features: ['تشمل عدسة RF-S 18-45mm IS STM', 'شاشة لمس متحركة بالكامل', 'وزن خفيف جداً 375 غرام'],
          inStock: true,
        },
        {
          id: 'dji-mic-2-combo',
          category: 'audio',
          name: 'نظام مايك DJI Mic 2 لاسلكي احترافي (2 مرسل + مستقبل)',
          description:
            'مايك لاسلكي احترافي ثنائي القناة مع تسجيل داخلي 32-bit Float وعزل ذكي للضوضاء — يعمل مع الكاميرات والآيفون والأندرويد.',
          price: 1350,
          originalPrice: 1490,
          currency: 'شيكل',
          badge: 'صوت احترافي',
          image: '/images/products/dji-mic-2-combo.jpg',
          specs: '32-bit Float • مدى 250 متر • علبة شحن 18 ساعة',
          features: ['مرسلان + مستقبل بشاشة لمس', 'ذاكرة تسجيل احتياطي 8GB بكل مايك', 'وصلات Type-C و Lightning وكابل كاميرا'],
          inStock: true,
        },
        {
          id: 'rode-videomic-go-ii',
          category: 'audio',
          name: 'مايك شوت جن Rode VideoMic GO II',
          description:
            'مايك اتجاهي خفيف بجودة بث احترافية يركب مباشرة على الكاميرا (3.5mm) أو الموبايل واللابتوب (USB-C) بدون الحاجة لبطارية.',
          price: 420,
          originalPrice: 480,
          currency: 'شيكل',
          badge: 'أساسي للاستوديو',
          image: '/images/products/rode-videomic-go-ii.jpg',
          specs: 'مايك شوت جن اتجاهي • 3.5mm & USB-C • 89غ',
          features: ['يعمل بدون بطارية مباشرة من الكاميرا', 'حامل مانع للاهتزاز HELIX مرفق', 'مثالي للفلوقات والمقابلات السريعة'],
          inStock: true,
        },
        {
          id: 'wireless-lav-mic',
          category: 'audio',
          name: 'طقم مايك لاسلكي مزدوج لصنّاع المحتوى',
          description:
            'صوت نقي وواضح بسعر اقتصادي مع عزل ذكي للضوضاء — يعمل مباشرة على الآيفون والأندرويد (Type-C) والكاميرات بدون تعقيد.',
          price: 150,
          originalPrice: 190,
          currency: 'شيكل',
          badge: 'اختيار الفريق',
          image: '/images/products/wireless-lav-mic.jpg',
          specs: 'لاسلكي 2.4GHz • مدى 50 متر • علبة شحن',
          features: ['مايكين + مستقبل واحد', 'عزل ذكي للضوضاء المحيطة', 'حتى 18 ساعة عمل مع علبة الشحن'],
          inStock: true,
        },
        {
          id: 'godox-sl60iid-kit',
          category: 'lighting',
          name: 'إضاءة استوديو Godox SL60IID 60W مع سوفت بوكس',
          description:
            'إضاءة استوديو مستمرة بقوة 60 واط ودقة ألوان CRI 96+ مع قاعدة Bowens وتحكم بالتطبيق — مثالية للاستوديو واليوتيوب وتصوير المنتجات.',
          price: 790,
          originalPrice: 890,
          currency: 'شيكل',
          badge: 'إضاءة استوديو',
          image: '/images/products/godox-sl60iid-kit.jpg',
          specs: '60W • 5600K • CRI 96+ • Bowens Mount',
          features: ['تشمل سوفت بوكس 65 سم وحامل تثبيت', 'تحكم عبر تطبيق الموبايل والريموت', 'مروحة تبريد هادئة جداً لتسجيل الصوت'],
          inStock: true,
        },
        {
          id: 'godox-v1-flash',
          category: 'lighting',
          name: 'فلاش كاميرا Godox V1 احترافي للأعراس',
          description:
            'فلاش برأس دائري يمنح إضاءة ناعمة وطبيعية مع دعم TTL و HSS حتى 1/8000 وبطارية ليثيوم سريعة الشحن — أساسي لمصوري الأعراس.',
          price: 920,
          originalPrice: 1020,
          currency: 'شيكل',
          badge: 'مخصص للأعراس',
          image: '/images/products/godox-v1-flash.jpg',
          specs: '76Ws • TTL & HSS 1/8000s • بطارية ليثيوم',
          features: ['رأس دائري مغناطيسي للملحقات', 'إعادة شحن سريعة 1.5 ثانية (480 ومضة)', 'متوفر لكاميرات Sony و Canon'],
          inStock: true,
        },
        {
          id: 'rgb-led-panel',
          category: 'lighting',
          name: 'إضاءة فيديو LED احترافية ثنائية اللون و RGB',
          description:
            'إضاءة مدمجة بدقة ألوان عالية لتصوير الريلز والمنتجات والمقابلات مع تحكم بدرجة الحرارة اللونية (2700K–6500K) وألوان RGB كاملة.',
          price: 180,
          originalPrice: 220,
          currency: 'شيكل',
          badge: 'الأكثر مبيعاً',
          image: '/images/products/rgb-led-panel.jpg',
          specs: 'CRI 96+ • 2700K–6500K • شحن USB-C',
          features: ['ألوان RGB كاملة 360 درجة', 'بطارية مدمجة 4000mAh', 'قاعدة تركيب للكاميرا والترايبود'],
          inStock: true,
        },
        {
          id: 'dji-rs3-mini-gimbal',
          category: 'accessories',
          name: 'جيمبل كاميرات DJI RS 3 Mini احترافي',
          description:
            'مانع اهتزاز ثلاثي المحاور خفيف الوزن (795غ) يتحمل حتى 2 كغم مع دعم التصوير العمودي المباشر للريلز وتغطية الأعراس.',
          price: 1290,
          originalPrice: 1420,
          currency: 'شيكل',
          badge: 'تثبيت سينمائي',
          image: '/images/products/dji-rs3-mini-gimbal.jpg',
          specs: 'وزن 795غ • حمولة 2 كغم • تصوير عمودي مباشر',
          features: ['تحكم لاسلكي بالتصوير عبر البلوتوث', 'شاشة لمس ملونة 1.4 بوصة', 'بطارية تدوم حتى 10 ساعات'],
          inStock: true,
        },
        {
          id: 'pro-carbon-tripod',
          category: 'accessories',
          name: 'ترايبود فيديو احترافي برأس هيدروليكي (175 سم)',
          description:
            'حامل ثلاثي متين برأس هيدروليكي ناعم لحركة الكاميرا السلسة في المقابلات وتصوير المنتجات والفعاليات مع قاعدة فك سريع.',
          price: 320,
          originalPrice: 380,
          currency: 'شيكل',
          badge: 'أساسي',
          image: '/images/products/pro-carbon-tripod.jpg',
          specs: 'ارتفاع 175 سم • حمولة 8 كغم • رأس هيدروليكي',
          features: ['حركة بان وتيلت ناعمة 360 درجة', 'ميزان مائي وحقيبة حمل مرفقة', 'متوافق مع جميع الكاميرات الاحترافية'],
          inStock: true,
        },
        {
          id: 'mobile-gimbal-kit',
          category: 'accessories',
          name: 'مانع اهتزاز (جيمبل) ثلاثي المحاور للموبايل',
          description:
            'تصوير سينمائي ثابت وسلس بالموبايل مع تتبع ذكي للوجه، عصا سيلفي مدمجة، وترايبود صغير للريلز والمناسبات.',
          price: 340,
          originalPrice: 390,
          currency: 'شيكل',
          badge: 'جديد',
          image: '/images/products/mobile-gimbal-kit.jpg',
          specs: 'تثبيت ثلاثي المحاور • تتبع AI • قابل للطي',
          features: ['تحويل سريع بين التصوير العمودي والأفقي', 'تتبع تلقائي بالذكاء الاصطناعي', 'حقيبة حماية مرفقة'],
          inStock: true,
        },
        {
          id: 'reels-starter-pack',
          category: 'packages',
          name: 'باقة انطلاقة الأعمال (4 ريلز + 8 صور)',
          description:
            'باقة إنتاج جاهزة للشركات والمتاجر: تصوير ومونتاج 4 فيديوهات ريلز احترافية + 8 صور منتجات معدّلة جاهزة للنشر.',
          price: 650,
          currency: 'شيكل',
          badge: 'باقة مميزة',
          image: '/images/portfolio-commercial.jpg',
          specs: 'جودة 4K • تلوين سينمائي • تسليم خلال 5 أيام',
          features: ['كتابة الأفكار والسيناريو', 'تصوير في الاستوديو أو موقعك', 'مونتاج وتلوين وموسيقى جاهزة للنشر'],
          inStock: true,
        },
      ],
    },
    footer: {
      tagline: 'نصنع محتوى يليق بعلامتك — Your Story, Our Vision.',
      rights: 'شركة مون ميديا (Moon Media). جميع الحقوق محفوظة.',
    },
  },
} as const
