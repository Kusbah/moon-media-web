export type Lang = 'en' | 'ar'

export const BRAND = {
  handle: '@moon.media.ps',
  instagramUrl: 'https://www.instagram.com/moon.media.ps/',
  websiteUrl: 'https://www.moon-group-pal.com/',
  phoneDisplay: '0594 666 880',
  phoneRaw: '0594666880',
  whatsappUrl: 'https://wa.me/972594666880',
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
      badge: 'Hebron â€“ Al-Jalda â€¢ @moon.media.ps',
      headlineTop: 'Your Story,',
      headlineAccent: 'Our Vision.',
      subheadline:
        'We craft visual content worthy of your brand â€” from commercial cinema reels and luxury product shoots to full marketing strategies, weddings, and hands-on creative training.',
      primaryCta: 'Start Your Project',
      secondaryCta: 'Explore Our Work',
      reelLabel: 'Studio Showreel',
      reelMeta: 'Filming â€¢ Lighting â€¢ Directing â€¢ Branding',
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
        'Everything your brand needs to stand out on screen, on social media, and in print â€” executed with studio precision.',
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
            'Data-backed marketing roadmaps for companies and personal brands â€” content calendars, positioning, and growth campaigns that convert.',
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
            'Warm editorial cinematography and fast-cut commercial visuals showcasing specialty drinks and cafe ambiance â€” built to stop the scroll and drive foot traffic.',
          tag: 'Commercial Reel',
          image: '/images/portfolio-commercial.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1tJbZol15/',
          specs: '4K 60fps â€¢ 9:16 Reels + 4:5 Stills â€¢ Macro Lighting',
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
          specs: '4K Cinema Log â€¢ Multi-Light Dark Studio â€¢ Crisp Lavalier Audio',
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
          specs: 'CMYK Print-Ready â€¢ Vector Brand Book â€¢ Social Kit',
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
          specs: '4K Vertical Reels â€¢ Fast-Cut Edit â€¢ Local Ad Campaign',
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
            'Clean editorial product cinematography for luxury bedding, footwear, and bespoke business attire â€” tailored for e-commerce and Instagram catalogs.',
          tag: 'Product & Fashion',
          image: '/images/portfolio-fashion.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1r5eHIXgn/',
          specs: 'Full-Frame Stills + 4K Reels â€¢ Editorial Retouching',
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
          specs: 'Full-Day Coverage â€¢ Highlight Film + Full Edit â€¢ Photo Album',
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
        'Turn your passion into a marketable skill with practical, hands-on training in Hebron â€” from shooting with a smartphone to professional editing and graphic design.',
      featuredBadge: 'Flagship Program',
      featuredTitle: 'Mobile Photography, Video & Editing Course',
      featuredDesc:
        'Master framing, lighting, camera movement, and professional editing directly from your phone â€” built for content creators, business owners, and aspiring filmmakers.',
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
      eyebrow: 'Letâ€™s Create Together',
      title: 'Ready to Elevate Your Brand?',
      subtitle:
        'Book a commercial shoot, request a custom marketing plan, reserve your wedding date, or enroll in our next training course.',
      locationLabel: 'Studio Location',
      locationValue: 'Hebron â€“ Al-Jalda, Palestine',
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
      tagline: 'Your Story, Our Vision â€” Craft content worthy of your brand.',
      rights: 'Moon Media (ط´ط±ظƒط© ظ…ظˆظ† ظ…ظٹط¯ظٹط§). All rights reserved.',
    },
  },
  ar: {
    brandName: 'ط´ط±ظƒط© ظ…ظˆظ† ظ…ظٹط¯ظٹط§',
    brandSub: 'ظ„ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط¥ط¹ظ„ط§ظ…ظٹ ظˆط§ظ„طھط³ظˆظٹظ‚ ط§ظ„ط¥ط¨ط¯ط§ط¹ظٹ',
    nav: {
      services: 'ط®ط¯ظ…ط§طھظ†ط§',
      work: 'ط£ط¹ظ…ط§ظ„ظ†ط§',
      academy: 'ط§ظ„ط¯ظˆط±ط§طھ',
      process: 'ط¢ظ„ظٹط© ط§ظ„ط¹ظ…ظ„',
      contact: 'طھظˆط§طµظ„ ظ…ط¹ظ†ط§',
      cta: 'ط§ط­ط¬ط² طھطµظˆظٹط±ظƒ ط§ظ„ط¢ظ†',
    },
    hero: {
      badge: 'ط§ظ„ط®ظ„ظٹظ„ - ط§ظ„ط¬ظ„ط¯ط© â€¢ @moon.media.ps',
      headlineTop: 'ظ†طµظ†ط¹ ظ…ط­طھظˆظ‰',
      headlineAccent: 'ظٹظ„ظٹظ‚ ط¨ط¹ظ„ط§ظ…طھظƒ.',
      subheadline:
        'ط±ط¤ظٹطھظ†ط§ طھطµظ†ط¹ ظ‚طµطھظƒ â€” ظ†ظ‚ط¯ظ… ط§ظ„طھطµظˆظٹط± ط§ظ„ظپظˆطھظˆط؛ط±ط§ظپظٹ ظˆط§ظ„ظپظٹط¯ظٹظˆ ط§ظ„طھط¬ط§ط±ظٹطŒ طھط؛ط·ظٹط© ط§ظ„ظ…ظ†ط§ط³ط¨ط§طھ ظˆط§ظ„ط£ظپط±ط§ط­طŒ طھطµط§ظ…ظٹظ… ط§ظ„ط³ظˆط´ط§ظ„ ظ…ظٹط¯ظٹط§ ظˆط§ظ„ظ…ط·ط¨ظˆط¹ط§طھطŒ ط§ظ„ط®ط·ط· ط§ظ„طھط³ظˆظٹظ‚ظٹط©طŒ ظˆط§ظ„ط¯ظˆط±ط§طھ ط§ظ„طھط¯ط±ظٹط¨ظٹط© ط§ظ„ط§ط­طھط±ط§ظپظٹط©.',
      primaryCta: 'ط§ط¨ط¯ط£ ظ…ط´ط±ظˆط¹ظƒ ط§ظ„ط¢ظ†',
      secondaryCta: 'طھطµظپط­ ط£ط¹ظ…ط§ظ„ظ†ط§',
      reelLabel: 'ط§ط³طھظˆط¯ظٹظˆ ظ…ظˆظ† ظ…ظٹط¯ظٹط§',
      reelMeta: 'طھطµظˆظٹط± â€¢ ط¥ط¶ط§ط،ط© â€¢ ط¥ط®ط±ط§ط¬ â€¢ ظ‡ظˆظٹط© ط¨طµط±ظٹط©',
      stats: [
        { value: '+180', label: 'ط¹ظ…ظ„ ظˆظپظٹط¯ظٹظˆ ط§ط­طھط±ط§ظپظٹ' },
        { value: '+2K', label: 'ظ…طھط§ط¨ط¹ ظˆط¹ظ…ظٹظ„' },
        { value: '5', label: 'طھط®طµطµط§طھ ط¥ط¨ط¯ط§ط¹ظٹط©' },
        { value: '26', label: 'ط³ط§ط¹ط© طھط¯ط±ظٹط¨ظٹط© ط¹ظ…ظ„ظٹط©' },
      ],
    },
    services: {
      eyebrow: 'ط®ط¯ظ…ط§طھظ†ط§',
      title: 'ط­ظ„ظˆظ„ ط¥ط¹ظ„ط§ظ…ظٹط© ظˆطھط³ظˆظٹظ‚ظٹط© ظ…طھظƒط§ظ…ظ„ط© طھط­طھ ط³ظ‚ظپ ظˆط§ط­ط¯',
      subtitle:
        'ظƒظ„ ظ…ط§ طھط­طھط§ط¬ظ‡ ط¹ظ„ط§ظ…طھظƒ ط§ظ„طھط¬ط§ط±ظٹط© ظ„طھطھظ…ظٹط² ط¹ظ„ظ‰ ظ…ظ†طµط§طھ ط§ظ„طھظˆط§طµظ„طŒ ظپظٹ ط§ظ„ط³ظˆظ‚طŒ ظˆظپظٹ ط§ظ„ظ…ط·ط¨ظˆط¹ط§طھ ط¨ط£ط¹ظ„ظ‰ ظ…ط¹ط§ظٹظٹط± ط§ظ„ط¬ظˆط¯ط©.',
      items: [
        {
          id: 'production',
          title: 'طھطµظˆظٹط± ظپظˆطھظˆط؛ط±ط§ظپظٹ ظˆظپظٹط¯ظٹظˆ',
          description:
            'ط¥ظ†طھط§ط¬ ط±ظٹظ„ط² ط¥ط¹ظ„ط§ظ†ظٹط©طŒ طھطµظˆظٹط± ظ…ظ†طھط¬ط§طھ ظˆظƒط§ظپظٹظ‡ط§طھطŒ ط­ظ„ظ‚ط§طھ ط§ط³طھظˆط¯ظٹظˆ ط¨ط¥ط¶ط§ط،ط© ط³ظٹظ†ظ…ط§ط¦ظٹط©طŒ ظˆط¥ط®ط±ط§ط¬ ط§ط­طھط±ط§ظپظٹ ظٹط¹ظƒط³ ظ‚ظˆط© ط¹ظ„ط§ظ…طھظƒ ط§ظ„طھط¬ط§ط±ظٹط©.',
          tags: ['ط±ظٹظ„ط² طھط¬ط§ط±ظٹط©', 'طھطµظˆظٹط± ظ…ظ†طھط¬ط§طھ', 'ط¥ط¶ط§ط،ط© ط§ط³طھظˆط¯ظٹظˆ', 'ط¥ط®ط±ط§ط¬'],
          featured: true,
        },
        {
          id: 'weddings',
          title: 'ظ…ظ†ط§ط³ط¨ط§طھ ظˆط£ظپط±ط§ط­',
          description:
            'طھط؛ط·ظٹط© ط³ظٹظ†ظ…ط§ط¦ظٹط© ظ„ظ„ط£ط¹ط±ط§ط³ ظˆط§ظ„ظ…ظ†ط§ط³ط¨ط§طھ ط§ظ„ط®ط§طµط© ط¨طھظپط§طµظٹظ„ ط±ط§ظ‚ظٹط© ظˆظ„ظ‚ط·ط§طھ ط®ط§ظ„ط¯ط© طھط­ظƒظٹ ط£ط¬ظ…ظ„ ظ„ط­ط¸ط§طھظƒظ….',
          tags: ['ط£ظپظ„ط§ظ… ط£ط¹ط±ط§ط³', 'طھط؛ط·ظٹط© ظ…ظ†ط§ط³ط¨ط§طھ', 'ط¬ظ„ط³ط§طھ طھطµظˆظٹط±'],
          featured: false,
        },
        {
          id: 'design',
          title: 'طھطµط§ظ…ظٹظ… ط³ظˆط´ط§ظ„ ظ…ظٹط¯ظٹط§ ظˆظ…ط·ط¨ظˆط¹ط§طھ',
          description:
            'طھطµط§ظ…ظٹظ… ط¬ط°ط§ط¨ط© ظ„ظ…ظ†طµط§طھ ط§ظ„طھظˆط§طµظ„طŒ ظ‡ظˆظٹط§طھ ط¨طµط±ظٹط© ظ…طھظƒط§ظ…ظ„ط©طŒ ظˆطھطµط§ظ…ظٹظ… ظ…ط·ط¨ظˆط¹ط§طھ ظˆطھط؛ظ„ظٹظپ ط§ط­طھط±ط§ظپظٹط© طھط±ظپط¹ ظ‚ظٹظ…ط© ظ…ط´ط±ظˆط¹ظƒ.',
          tags: ['ط³ظˆط´ط§ظ„ ظ…ظٹط¯ظٹط§', 'ظ‡ظˆظٹط© ط¨طµط±ظٹط©', 'ظ…ط·ط¨ظˆط¹ط§طھ ظˆطھط؛ظ„ظٹظپ'],
          featured: false,
        },
        {
          id: 'marketing',
          title: 'ط®ط·ط· طھط³ظˆظٹظ‚ظٹط© ظ„ظ„ط´ط±ظƒط§طھ ظˆط§ظ„ط£ظپط±ط§ط¯',
          description:
            'ط§ط³طھط±ط§طھظٹط¬ظٹط§طھ طھط³ظˆظٹظ‚ ظ…ط¯ط±ظˆط³ط©طŒ ط®ط·ط· ظ…ط­طھظˆظ‰ ط´ظ‡ط±ظٹط©طŒ ظˆط­ظ…ظ„ط§طھ ط¥ط¹ظ„ط§ظ†ظٹط© ظ…طµظ…ظ…ط© ظ„ط²ظٹط§ط¯ط© ط§ظ„ظ…ط¨ظٹط¹ط§طھ ظˆط¨ظ†ط§ط، ط­ط¶ظˆط± ط±ظ‚ظ…ظٹ ظ‚ظˆظٹ.',
          tags: ['ط®ط·ط· ظ†ظ…ظˆ', 'ط´ط±ظƒط§طھ ظˆط£ظپط±ط§ط¯', 'ط§ط³طھط±ط§طھظٹط¬ظٹط© ظ…ط­طھظˆظ‰'],
          featured: false,
        },
        {
          id: 'training',
          title: 'ط¯ظˆط±ط§طھ طھط¯ط±ظٹط¨ظٹط© ط¹ظ…ظ„ظٹط©',
          description:
            'ط¯ظˆط±ط§طھ طھط·ط¨ظٹظ‚ظٹط© ظپظٹ ط§ظ„طھطµظˆظٹط± ط§ظ„ظپظˆطھظˆط؛ط±ط§ظپظٹطŒ طھطµظˆظٹط± ط§ظ„ظپظٹط¯ظٹظˆ ظˆط§ظ„ظ…ظˆظ†طھط§ط¬ ط¨ط§ظ„ظ…ظˆط¨ط§ظٹظ„طŒ ظˆط§ظ„طھطµظ…ظٹظ… ط§ظ„ط¬ط±ط§ظپظٹظƒظٹ ط¨ط¥ط´ط±ط§ظپ ظ…ط¯ط±ط¨ظٹظ† ظ…ط­طھط±ظپظٹظ†.',
          tags: ['ط¯ظˆط±ط§طھ ط§ظ„طھطµظˆظٹط±', 'ظ…ظˆظ†طھط§ط¬ ط¨ط§ظ„ظ…ظˆط¨ط§ظٹظ„', 'ط¯ظˆط±ط§طھ ط§ظ„طھطµظ…ظٹظ…'],
          featured: true,
        },
      ],
    },
    portfolio: {
      eyebrow: 'ظ…ط®طھط§ط±ط§طھ ظ…ظ† ط£ط¹ظ…ط§ظ„ظ†ط§',
      title: 'ظ…ط­طھظˆظ‰ ط¨طµط±ظٹ ظٹظ„ظپطھ ط§ظ„ط£ظ†ط¸ط§ط± ظˆظٹط­ظ‚ظ‚ ط§ظ„ظ†طھط§ط¦ط¬',
      subtitle:
        'ط§ط¶ط؛ط· ط¹ظ„ظ‰ ط£ظٹ ط¹ظ…ظ„ ظ„ظ…ط´ط§ظ‡ط¯ط© ظ„ظ‚ط·ط§طھ ظˆظ†ظ…ط§ط°ط¬ ظ…ظ† ط§ظ„ط¥ظ†طھط§ط¬طŒ طھظپط§طµظٹظ„ ط§ظ„طھظ†ظپظٹط°طŒ ظˆظ…ط®ط±ط¬ط§طھ ط§ظ„ظ…ط´ط±ظˆط¹.',
      viewAll: 'ط´ط§ظ‡ط¯ ظƒظ„ ط§ظ„ط£ط¹ظ…ط§ظ„ ط¹ظ„ظ‰ ط¥ظ†ط³طھط؛ط±ط§ظ…',
      viewSample: 'ط´ط§ظ‡ط¯ ظ†ظ…ظˆط°ط¬ ط§ظ„ط¹ظ…ظ„',
      modal: {
        deliverablesLabel: 'ظ…ط®ط±ط¬ط§طھ ظˆظ†ط·ط§ظ‚ ط§ظ„ط¹ظ…ظ„',
        specsLabel: 'ظ…ظˆط§طµظپط§طھ ط§ظ„ط¥ظ†طھط§ط¬',
        watchInstagram: 'ط´ط§ظ‡ط¯ ط§ظ„ظپظٹط¯ظٹظˆ ط§ظ„ظƒط§ظ…ظ„ ط¹ظ„ظ‰ ط¥ظ†ط³طھط؛ط±ط§ظ…',
        bookSimilar: 'ط§ط·ظ„ط¨ ط¹ظ…ظ„ط§ظ‹ ظ…ط´ط§ط¨ظ‡ط§ظ‹',
        sampleFrames: 'ظ„ظ‚ط·ط§طھ ظ…ظ† ط§ظ„ط¹ظ…ظ„',
      },
      categories: [
        { id: 'all', label: 'ط§ظ„ظƒظ„' },
        { id: 'commercial', label: 'طھط¬ط§ط±ظٹ ظˆط¥ط¹ظ„ط§ظ†ظٹ' },
        { id: 'studio', label: 'ط§ط³طھظˆط¯ظٹظˆ ظˆطھطµظ…ظٹظ…' },
        { id: 'events', label: 'ط£ط¹ط±ط§ط³ ظˆظ…ظ†طھط¬ط§طھ' },
      ],
      items: [
        {
          id: 'piko-cafe',
          category: 'commercial',
          client: 'ط¨ظٹظƒظˆ ظƒط§ظپظٹظ‡',
          title: 'ط¥ط¹ظ„ط§ظ† طھط¬ط§ط±ظٹ ظˆط±ظٹظ„ط² ظ„ظ„ظ…ط´ط±ظˆط¨ط§طھ ظˆط§ظ„ط£ط¬ظˆط§ط،',
          description:
            'طھطµظˆظٹط± ط³ظٹظ†ظ…ط§ط¦ظٹ ط¯ط§ظپط¦ ظˆط¥ط®ط±ط§ط¬ ط³ط±ظٹط¹ ط§ظ„ط¥ظٹظ‚ط§ط¹ ظ„ط¥ط¨ط±ط§ط² ط¬ظˆط¯ط© ط§ظ„ظ…ط´ط±ظˆط¨ط§طھ ظˆطھط¬ط±ط¨ط© ط§ظ„ظƒط§ظپظٹظ‡ ط¨ط£ط³ظ„ظˆط¨ ط¹طµط±ظٹ ظٹط¬ط°ط¨ ط§ظ„ط¹ظ…ظ„ط§ط،.',
          tag: 'ط±ظٹظ„ط² طھط¬ط§ط±ظٹط©',
          image: '/images/portfolio-commercial.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1tJbZol15/',
          specs: '4K 60fps â€¢ ط±ظٹظ„ط² ط·ظˆظ„ظٹط© 9:16 + طµظˆط± ط¥ط¹ظ„ط§ظ†ظٹط© â€¢ ط¥ط¶ط§ط،ط© ظ…ط§ظƒط±ظˆ',
          deliverables: ['ط±ظٹظ„ط² طھط¬ط§ط±ظٹط©', 'طھطµظˆظٹط± ظ…ط§ظƒط±ظˆ ظ„ظ„ظ…ط´ط±ظˆط¨ط§طھ', 'طھظ„ظˆظٹظ† ط³ظٹظ†ظ…ط§ط¦ظٹ', 'ظ‡ظ†ط¯ط³ط© طµظˆطھظٹط©'],
          gallery: [
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'ظ„ظ‚ط·ط© ط±ط¦ظٹط³ظٹط© ظ„ظ„ظ…ط´ط±ظˆط¨ط§طھ ط§ظ„ط¨ط§ط±ط¯ط© ط¨ط¥ط¶ط§ط،ط© ط§ط³طھظˆط¯ظٹظˆ ط¯ط§ظپط¦ط©',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'ظƒظˆط§ظ„ظٹط³ طھط¬ظ‡ظٹط² ط§ظ„ظƒط§ظ…ظٹط±ط§ ط§ظ„ط³ظٹظ†ظ…ط§ط¦ظٹط© ظˆط§ظ„ط¥ط¶ط§ط،ط© ط§ظ„ط®ظ„ظپظٹط©',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'طھظ†ط³ظٹظ‚ ط§ظ„طھظپط§طµظٹظ„ ظˆط§ظ„ظ‡ظˆظٹط© ط§ظ„ط¨طµط±ظٹط© ظ„ظ„ظ…ظ†طھط¬ط§طھ',
            },
          ],
        },
        {
          id: 'nerd-platform',
          category: 'studio',
          client: 'ظ…ظ†طµط© ظ†ظٹط±ط¯ ط§ظ„طھط¹ظ„ظٹظ…ظٹط©',
          title: 'ط³ظ„ط³ظ„ط© ظ…ط­طھظˆظ‰ طھط¹ظ„ظٹظ…ظٹ ط¯ط§ط®ظ„ ط§ظ„ط§ط³طھظˆط¯ظٹظˆ',
          description:
            'طھطµظˆظٹط±طŒ ط¥ط¶ط§ط،ط© ط§ط³طھظˆط¯ظٹظˆ ط¯ط§ظƒظ†ط©طŒ ط¥ط®ط±ط§ط¬طŒ ظˆظ…ظˆظ†طھط§ط¬ ط§ط­طھط±ط§ظپظٹ ط¨ط¹ظ†ط§ظˆظٹظ† ط¬ط°ط§ط¨ط© ظ„طھط­ظ‚ظٹظ‚ ط£ط¹ظ„ظ‰ طھظپط§ط¹ظ„ ظˆظ…ط´ط§ظ‡ط¯ط© ظ„ظ„ظ…ط­طھظˆظ‰ ط§ظ„طھط¹ظ„ظٹظ…ظٹ.',
          tag: 'ط¥ظ†طھط§ط¬ ط§ط³طھظˆط¯ظٹظˆ',
          image: '/images/hero-studio.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/Dd30W6gEazc/',
          specs: 'طھطµظˆظٹط± 4K ط³ظٹظ†ظ…ط§ط¦ظٹ â€¢ ط¥ط¶ط§ط،ط© ط§ط³طھظˆط¯ظٹظˆ ط¯ط§ظƒظ†ط© â€¢ طµظˆطھ ظ†ظ‚ظٹ',
          deliverables: ['طھطµظˆظٹط± ط§ط³طھظˆط¯ظٹظˆ', 'ط¥ط¶ط§ط،ط© ظˆط¥ط®ط±ط§ط¬', 'ظ…ظˆظ†طھط§ط¬ ظˆط¹ظ†ط§ظˆظٹظ† ط­ط±ظƒظٹط©', 'ط³ظ„ط³ظ„ط© ط±ظٹظ„ط²'],
          gallery: [
            {
              image: '/images/hero-studio.jpg',
              caption: 'طھط¬ظ‡ظٹط² ط§ظ„ط§ط³طھظˆط¯ظٹظˆ ط§ظ„ط¯ط§ظƒظ† ظ…ط¹ ط¥ط¶ط§ط،ط© ط¨ط±طھظ‚ط§ظ„ظٹط© ظ…ظ…ظٹط²ط©',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'طھطµظˆظٹط± ظˆط¥ط¨ط±ط§ط² ط§ظ„ظ…ط·ط¨ظˆط¹ط§طھ ظˆط§ظ„ط¯ظˆط³ظٹط§طھ ط§ظ„طھط¹ظ„ظٹظ…ظٹط©',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'ظ…ط¹ط§ظ„ط¬ط© ظ„ظˆظ†ظٹط© ط³ظٹظ†ظ…ط§ط¦ظٹط© ط¹ط§ظ„ظٹط© ط§ظ„طھط¨ط§ظٹظ†',
            },
          ],
        },
        {
          id: 'brand-print',
          category: 'studio',
          client: 'طھطµط§ظ…ظٹظ… ظˆظ…ط·ط¨ظˆط¹ط§طھ ظ…ظˆظ† ظ…ظٹط¯ظٹط§',
          title: 'ظ‡ظˆظٹط© ط¨طµط±ظٹط©طŒ طھط؛ظ„ظٹظپ ظˆظ…ط·ط¨ظˆط¹ط§طھ ظپط§ط®ط±ط©',
          description:
            'طھطµط§ظ…ظٹظ… ظ…ط·ط¨ظˆط¹ط§طھ ظˆطھط؛ظ„ظٹظپ ط¨ظ‡ظˆظٹط© ظ…طھظ†ط§ط³ظ‚ط© ظˆط­ط¶ظˆط± ط§ط­طھط±ط§ظپظٹ ظٹط¹ظƒط³ طھظ…ظٹط² ط§ظ„ط´ط±ظƒط§طھ ظˆط§ظ„ظ…طھط§ط¬ط± ط¹ظ„ظ‰ ط£ط±ط¶ ط§ظ„ظˆط§ظ‚ط¹ ظˆط§ظ„ظ…ظ†طµط§طھ ط§ظ„ط±ظ‚ظ…ظٹط©.',
          tag: 'طھطµط§ظ…ظٹظ… ظˆظ…ط·ط¨ظˆط¹ط§طھ',
          image: '/images/portfolio-academy.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/DeY3_uJgasO/',
          specs: 'ظ…ظ„ظپط§طھ ط¬ط§ظ‡ط²ط© ظ„ظ„ط·ط¨ط§ط¹ط© CMYK â€¢ ط¯ظ„ظٹظ„ ظ‡ظˆظٹط© â€¢ ظ‚ظˆط§ظ„ط¨ ط³ظˆط´ط§ظ„ ظ…ظٹط¯ظٹط§',
          deliverables: ['ظ‡ظˆظٹط© ط¨طµط±ظٹط©', 'طھطµظ…ظٹظ… طھط؛ظ„ظٹظپ', 'ظ…ط·ط¨ظˆط¹ط§طھ ظ…ظƒطھط¨ظٹط©', 'ظ‚ظˆط§ظ„ط¨ ط³ظˆط´ط§ظ„ ظ…ظٹط¯ظٹط§'],
          gallery: [
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'ظ…ط·ط¨ظˆط¹ط§طھ ظˆطھط؛ظ„ظٹظپ ط£ط³ظˆط¯ ظ…ط·ظپظٹ ط¨ظ„ظ…ط³ط§طھ ط¨ط±طھظ‚ط§ظ„ظٹط© ظپط§ط®ط±ط©',
            },
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'ط¹ط±ط¶ ط§ظ„ظ…ظ†طھط¬ط§طھ ط¨ط£ط³ظ„ظˆط¨ طھط­ط±ظٹط±ظٹ ظ…طھظ†ط§ط³ظ‚ ظ…ط¹ ط§ظ„ظ‡ظˆظٹط©',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'ط¥ط®ط±ط§ط¬ ط¨طµط±ظٹ ظ„ط­ظ…ظ„ط© ط¥ط·ظ„ط§ظ‚ ط§ظ„ط¹ظ„ط§ظ…ط© ط§ظ„طھط¬ط§ط±ظٹط©',
            },
          ],
        },
        {
          id: 'tawseel-khalil',
          category: 'commercial',
          client: 'طھظˆطµظٹظ„ ط§ظ„ط®ظ„ظٹظ„',
          title: 'ط­ظ…ظ„ط© ظپظٹط¯ظٹظˆظ‡ط§طھ طھط±ظˆظٹط¬ظٹط© ظ„ظ„ط£ط¹ظ…ط§ظ„ ط§ظ„ظ…ط­ظ„ظٹط©',
          description:
            'ط¥ظ†طھط§ط¬ ط±ظٹظ„ط² طھط±ظˆظٹط¬ظٹط© ط­ظٹظˆظٹط© ظ„ظ„ظ…ط­ظ„ط§طھ ظˆط®ط¯ظ…ط§طھ ط§ظ„طھظˆطµظٹظ„ ظ„طھط¹ط²ظٹط² ط§ظ„ظˆطµظˆظ„ ظˆط§ظ„ظ…ط¨ظٹط¹ط§طھ ظˆط²ظٹط§ط¯ط© ط§ظ„طھظپط§ط¹ظ„ ط§ظ„ظ…ط­ظ„ظٹ ظپظٹ ط§ظ„ط®ظ„ظٹظ„.',
          tag: 'ط­ظ…ظ„ط© ط¥ط¹ظ„ط§ظ†ظٹط©',
          image: '/images/portfolio-delivery.jpg',
          reelUrl: 'https://www.instagram.com/tawseel.alkhalil/reel/DaQt5qpEVII/',
          specs: 'ط±ظٹظ„ط² 4K ط³ط±ظٹط¹ط© ط§ظ„ط¥ظٹظ‚ط§ط¹ â€¢ ط³ظٹظ†ط§ط±ظٹظˆ طھط³ظˆظٹظ‚ظٹ â€¢ ط­ظ…ظ„ط§طھ ظ…ظ…ظˆظ„ط©',
          deliverables: ['ظپظٹط¯ظٹظˆظ‡ط§طھ طھط±ظˆظٹط¬ظٹط©', 'ظƒطھط§ط¨ط© ط³ظٹظ†ط§ط±ظٹظˆ ظˆظ‡ظˆظƒ', 'طھط؛ط·ظٹط© ظ…ط­ظ„ط§طھ', 'ظ†ط³ط® ظ„ظ„ط¥ط¹ظ„ط§ظ†ط§طھ ط§ظ„ظ…ظ…ظˆظ„ط©'],
          gallery: [
            {
              image: '/images/portfolio-delivery.jpg',
              caption: 'ظ„ظ‚ط·ط© طھط±ظˆظٹط¬ظٹط© ظ…ط³ط§ط¦ظٹط© ط¨ط¥ط¶ط§ط،ط© ظ…ط¯ظٹظ†ط© ط¯ط§ظپط¦ط©',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'طھط؛ط·ظٹط© ط§ظ„ظ…ط·ط§ط¹ظ… ظˆط§ظ„ظƒط§ظپظٹظ‡ط§طھ ط§ظ„ط´ط±ظٹظƒط© ظپظٹ ط§ظ„ط­ظ…ظ„ط©',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'طھط³ط¬ظٹظ„ ظˆط¥ط®ط±ط§ط¬ ط§ظ„ط¥ط¹ظ„ط§ظ†ط§طھ ط¨ط¬ظˆط¯ط© ط§ط³طھظˆط¯ظٹظˆ',
            },
          ],
        },
        {
          id: 'luxury-lifestyle',
          category: 'events',
          client: 'ط£ط²ظٹط§ط، ظˆظ…ظپط±ظˆط´ط§طھ',
          title: 'ط¬ظ„ط³ط§طھ طھطµظˆظٹط± ظ…ظ†طھط¬ط§طھ ظˆظ…ظپط±ظˆط´ط§طھ ظˆط£ط²ظٹط§ط،',
          description:
            'طھطµظˆظٹط± ظ…ظ†طھط¬ط§طھ ط¨ط¥ط¶ط§ط،ط© ظ†ط§ط¹ظ…ط© ظˆطھظƒظˆظٹظ† ط±ط§ظ‚ظچ ظ„ظ„ظ…ظپط±ظˆط´ط§طھطŒ ط§ظ„ط£ط­ط°ظٹط©طŒ ظˆط§ظ„ط¨ط¯ظ„ط§طھ ط§ظ„ط±ط³ظ…ظٹط© â€” ط¬ط§ظ‡ط² ظ„ظ„ظ…طھط§ط¬ط± ط§ظ„ط¥ظ„ظƒطھط±ظˆظ†ظٹط© ظˆظƒطھط§ظ„ظˆط¬ط§طھ ط¥ظ†ط³طھط؛ط±ط§ظ….',
          tag: 'طھطµظˆظٹط± ظ…ظ†طھط¬ط§طھ',
          image: '/images/portfolio-fashion.jpg',
          reelUrl: 'https://www.instagram.com/obaidah.mujahed.production/reel/Df1r5eHIXgn/',
          specs: 'طµظˆط± ط¹ط§ظ„ظٹط© ط§ظ„ط¯ظ‚ط© + ط±ظٹظ„ط² 4K â€¢ ظ…ط¹ط§ظ„ط¬ط© ظˆطھط¹ط¯ظٹظ„ ط§ط­طھط±ط§ظپظٹ',
          deliverables: ['طھطµظˆظٹط± ظ…ظ†طھط¬ط§طھ', 'ط±ظٹظ„ط² ط£ط²ظٹط§ط،', 'طھظ†ط³ظٹظ‚ ط¬ظ„ط³ط© طھطµظˆظٹط±', 'طھط¹ط¯ظٹظ„ ظˆظ…ط¹ط§ظ„ط¬ط© طµظˆط±'],
          gallery: [
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'ظ„ظ‚ط·ط© ط§ط³طھظˆط¯ظٹظˆ ظپط§ط®ط±ط© ظ„ظ„ط£ط­ط°ظٹط© ظˆط§ظ„ط¨ط¯ظ„ط§طھ ط§ظ„ط±ط³ظ…ظٹط©',
            },
            {
              image: '/images/portfolio-academy.jpg',
              caption: 'طھطµظˆظٹط± ط§ظ„طھظپط§طµظٹظ„ ظˆط§ظ„طھط؛ظ„ظٹظپ ط¨ط£ط³ظ„ظˆط¨ ط¹طµط±ظٹ',
            },
            {
              image: '/images/portfolio-commercial.jpg',
              caption: 'طھظˆط²ظٹط¹ ط¥ط¶ط§ط،ط© ط¯ط§ظپط¦ط© ظ„ط¥ط¨ط±ط§ط² ط§ظ„ط®ط§ظ…ط§طھ',
            },
          ],
        },
        {
          id: 'weddings',
          category: 'events',
          client: 'ط£ط¹ط±ط§ط³ ظˆظ…ظ†ط§ط³ط¨ط§طھ',
          title: 'طھط؛ط·ظٹط© ط³ظٹظ†ظ…ط§ط¦ظٹط© ظ„ظ„ط£ظپط±ط§ط­ ظˆط§ظ„ظ…ظ†ط§ط³ط¨ط§طھ',
          description:
            'طھظˆط«ظٹظ‚ ط§ظ„ظ„ط­ط¸ط§طھ ط§ظ„ط£ط¬ظ…ظ„ ط¨طھطµظˆظٹط± ظپظˆطھظˆط؛ط±ط§ظپظٹ ظˆظپظٹط¯ظٹظˆ ط³ظٹظ†ظ…ط§ط¦ظٹ ظٹط¬ظ…ط¹ ط¨ظٹظ† ط§ظ„ط£ظ†ط§ظ‚ط© ظˆط§ظ„ط¹ظپظˆظٹط© ظ…ط¹ ظ…ظˆظ†طھط§ط¬ ظ…ظˆط³ظٹظ‚ظٹ ظˆط£ظ„ط¨ظˆظ…ط§طھ ظپط§ط®ط±ط©.',
          tag: 'ط£ط¹ط±ط§ط³',
          image: '/images/portfolio-wedding.jpg',
          reelUrl: 'https://www.instagram.com/moon.media.ps/reel/DZNtUWkqI1y/',
          specs: 'طھط؛ط·ظٹط© ظٹظˆظ… ظƒط§ظ…ظ„ â€¢ ظپظٹظ„ظ… ظ…ظ„ط®طµ ط³ظٹظ†ظ…ط§ط¦ظٹ + طھطµظˆظٹط± ظپظˆطھظˆط؛ط±ط§ظپظٹ',
          deliverables: ['ظپظٹظ„ظ… ط¹ط±ط³ ط³ظٹظ†ظ…ط§ط¦ظٹ', 'ط¬ظ„ط³ط§طھ طھطµظˆظٹط± ط¹ط±ط³ط§ظ†', 'طھط؛ط·ظٹط© ط§ظ„ط­ظپظ„', 'ط£ظ„ط¨ظˆظ… ظ…ط·ط¨ظˆط¹ ظپط§ط®ط±'],
          gallery: [
            {
              image: '/images/portfolio-wedding.jpg',
              caption: 'ظ„ظ‚ط·ط© ط³ظٹظ†ظ…ط§ط¦ظٹط© ط¯ط§ظپط¦ط© ط¨ط£ظ„ظˆط§ظ† ظپظٹظ„ظ… ط±ط§ظ‚ظٹط©',
            },
            {
              image: '/images/hero-studio.jpg',
              caption: 'ظ…ط¹ط¯ط§طھ ط§ظ„طھطµظˆظٹط± ط§ظ„ط³ظٹظ†ظ…ط§ط¦ظٹ ظˆط§ظ„ظ…ط§ظ†ط¹ ظ„ظ„ط§ظ‡طھط²ط§ط²',
            },
            {
              image: '/images/portfolio-fashion.jpg',
              caption: 'طھطµظˆظٹط± طھظپط§طµظٹظ„ ط¥ط·ظ„ط§ظ„ط© ط§ظ„ط¹ط±ظٹط³ ظˆط§ظ„ط£ظ†ط§ظ‚ط©',
            },
          ],
        },
      ] as PortfolioItem[],
    },
    academy: {
      eyebrow: 'ط£ظƒط§ط¯ظٹظ…ظٹط© ظ…ظˆظ† ظ…ظٹط¯ظٹط§',
      title: 'طھط¹ظ„ظ‘ظ… ط§ظ„طھطµظˆظٹط± ظˆط§ظ„ظ…ظˆظ†طھط§ط¬ ظˆط§ظ„طھطµظ…ظٹظ… ط¨ط´ظƒظ„ ط¹ظ…ظ„ظٹ',
      subtitle:
        'ط·ظˆظ‘ط± ظ…ظ‡ط§ط±ط§طھظƒ ظˆط§ط¨ط¯ط£ ظ…ط³ط§ط±ظƒ ط§ظ„ظ…ظ‡ظ†ظٹ ظ…ط¹ ط¯ظˆط±ط§طھ طھط·ط¨ظٹظ‚ظٹط© ظپظٹ ط§ظ„ط®ظ„ظٹظ„ â€” ظ…ظ† ط§ظ„طھطµظˆظٹط± ظˆط§ظ„ظ…ظˆظ†طھط§ط¬ ط¨ط§ظ„ظ…ظˆط¨ط§ظٹظ„ ط¥ظ„ظ‰ ط§ط­طھط±ط§ظپ ط§ظ„ظƒط§ظ…ظٹط±ط§ ظˆط§ظ„طھطµظ…ظٹظ… ط§ظ„ط¬ط±ط§ظپظٹظƒظٹ.',
      featuredBadge: 'ط§ظ„ط¯ظˆط±ط© ط§ظ„ط£ظƒط«ط± ط·ظ„ط¨ط§ظ‹',
      featuredTitle: 'ط¯ظˆط±ط© ط§ظ„طھطµظˆظٹط± ط§ظ„ظپظˆطھظˆط؛ط±ط§ظپظٹ ظˆطھطµظˆظٹط± ط§ظ„ظپظٹط¯ظٹظˆ ظˆط§ظ„ظ…ظˆظ†طھط§ط¬ ط¨ط§ظ„ظ…ظˆط¨ط§ظٹظ„',
      featuredDesc:
        'طھط¹ظ„ظ‘ظ… ط£ط³ط§ط³ظٹط§طھ ط§ظ„طھظƒظˆظٹظ† ظˆط§ظ„ط¥ط¶ط§ط،ط© ظˆط­ط±ظƒط© ط§ظ„ظƒط§ظ…ظٹط±ط§ ظˆط§ظ„ظ…ظˆظ†طھط§ط¬ ط§ظ„ط§ط­طھط±ط§ظپظٹ ط¨ط§ط³طھط®ط¯ط§ظ… ظ‡ط§طھظپظƒ ظپظ‚ط· â€” ظ…ط«ط§ظ„ظٹط© ظ„طµظ†ط§ط¹ ط§ظ„ظ…ط­طھظˆظ‰ ظˆط£طµط­ط§ط¨ ط§ظ„ظ…ط´ط§ط±ظٹط¹.',
      highlights: [
        { label: 'ط§ظ„ظ…ط¯ط©', value: 'ط´ظ‡ط± ظƒط§ظ…ظ„' },
        { label: 'ط§ظ„ظ„ظ‚ط§ط،ط§طھ', value: '3 ط£ظٹط§ظ… ط£ط³ط¨ظˆط¹ظٹط§ظ‹' },
        { label: 'ط§ظ„طھط·ط¨ظٹظ‚', value: '26 ط³ط§ط¹ط© طھط¯ط±ظٹط¨ظٹط©' },
      ],
      otherTracks: [
        {
          title: 'ط¯ظˆط±ط§طھ ط§ظ„طھطµظˆظٹط± ط§ظ„ط§ط­طھط±ط§ظپظٹ',
          desc: 'ط£ط³ط§ط³ظٹط§طھ ط§ظ„ظƒط§ظ…ظٹط±ط§طŒ ط¥ط¶ط§ط،ط© ط§ظ„ط§ط³طھظˆط¯ظٹظˆطŒ ظˆطھطµظˆظٹط± ط§ظ„ظ…ظ†طھط¬ط§طھ ظˆط§ظ„ط¨ظˆط±طھط±ظٹظ‡.',
        },
        {
          title: 'ط¯ظˆط±ط§طھ ط§ظ„طھطµظ…ظٹظ… ط§ظ„ط¬ط±ط§ظپظٹظƒظٹ',
          desc: 'طھطµظ…ظٹظ… ط§ظ„ط³ظˆط´ط§ظ„ ظ…ظٹط¯ظٹط§طŒ ط§ظ„ظ‡ظˆظٹط§طھ ط§ظ„ط¨طµط±ظٹط©طŒ ظˆطھط¬ظ‡ظٹط² ط§ظ„ظ…ظ„ظپط§طھ ظ„ظ„ط·ط¨ط§ط¹ط©.',
        },
      ],
      cta: 'ط³ط¬ظ‘ظ„ ط§ظ„ط¢ظ† ط¹ط¨ط± ظˆط§طھط³ط§ط¨',
    },
    process: {
      eyebrow: 'ظƒظٹظپ ظ†ط¹ظ…ظ„',
      title: 'ظ…ظ† ط§ظ„ظپظƒط±ط© ط§ظ„ط£ظˆظ„ظ‰ ط¥ظ„ظ‰ ط§ظ„ظ†طھظٹط¬ط© ط§ظ„ظ…ط¨ظ‡ط±ط©',
      steps: [
        {
          num: '01',
          title: 'ط§ظ„ظپظ‡ظ… ظˆط§ظ„طھط®ط·ظٹط·',
          desc: 'ظ†ط¯ط±ط³ ط¹ظ„ط§ظ…طھظƒ ط§ظ„طھط¬ط§ط±ظٹط© ظˆط§ظ„ط¬ظ…ظ‡ظˆط± ط§ظ„ظ…ط³طھظ‡ط¯ظپ ظ„ظ†ط¶ط¹ ط®ط·ط© ط¥ط¨ط¯ط§ط¹ظٹط© ظˆطھط³ظˆظٹظ‚ظٹط© ظˆط§ط¶ط­ط©.',
        },
        {
          num: '02',
          title: 'ط§ظ„ظپظƒط±ط© ظˆط§ظ„ط³ظٹظ†ط§ط±ظٹظˆ',
          desc: 'ظ†ط¬ظ‡ط² ط§ظ„ط£ظپظƒط§ط±طŒ ط²ظˆط§ظٹط§ ط§ظ„طھطµظˆظٹط±طŒ ظˆط§ظ„ط¥ط¶ط§ط،ط© ظ„ط¶ظ…ط§ظ† ظ…ط­طھظˆظ‰ ظٹط¬ط°ط¨ ط§ظ„ظ…ط´ط§ظ‡ط¯ ظ…ظ† ط£ظˆظ„ ط«ط§ظ†ظٹط©.',
        },
        {
          num: '03',
          title: 'ط§ظ„ط¥ظ†طھط§ط¬ ظˆط§ظ„ظ…ظˆظ†طھط§ط¬',
          desc: 'طھظ†ظپظٹط° ط§ظ„طھطµظˆظٹط± ظˆط§ظ„ظ…ظˆظ†طھط§ط¬ ظˆط§ظ„طھطµظ…ظٹظ… ط¨ط£ط­ط¯ط« ط§ظ„ط£ط¯ظˆط§طھ ظˆط¨ط£ط¹ظ„ظ‰ ط¬ظˆط¯ط© ط¨طµط±ظٹط©.',
        },
        {
          num: '04',
          title: 'ط§ظ„ط¥ط·ظ„ط§ظ‚ ظˆط§ظ„ظ†ظ…ظˆ',
          desc: 'طھط³ظ„ظٹظ… ط§ظ„ظ…ط­طھظˆظ‰ ط¬ط§ظ‡ط²ط§ظ‹ ظ„ظ„ظ†ط´ط± ظ…ط¹ ط®ط·ط· طھط³ظˆظٹظ‚ظٹط© طھط­ظˆظ‘ظ„ ط§ظ„ظ…ط´ط§ظ‡ط¯ط§طھ ط¥ظ„ظ‰ ط¹ظ…ظ„ط§ط،.',
        },
      ],
    },
    contact: {
      eyebrow: 'ظ„ظ†طµظ†ط¹ ط§ظ„طھظ…ظٹط² ظ…ط¹ط§ظ‹',
      title: 'ط¬ط§ظ‡ط² ظ„ظ†ظ‚ظ„ ط¹ظ„ط§ظ…طھظƒ ظ„ظ„ظ…ط³طھظˆظ‰ ط§ظ„طھط§ظ„ظٹطں',
      subtitle:
        'ط§ط·ظ„ط¨ طھطµظˆظٹط±ظƒ ط§ظ„ط¢ظ†طŒ ط§ط­طµظ„ ط¹ظ„ظ‰ ط®ط·ط© طھط³ظˆظٹظ‚ظٹط©طŒ ط§ط­ط¬ط² طھط؛ط·ظٹط© ظ…ظ†ط§ط³ط¨طھظƒطŒ ط£ظˆ ط³ط¬ظ‘ظ„ ظپظٹ ط¯ظˆط±ط§طھظ†ط§ ط§ظ„طھط¯ط±ظٹط¨ظٹط© ط§ظ„ظ‚ط§ط¯ظ…ط©.',
      locationLabel: 'ظ…ظˆظ‚ط¹ ط§ظ„ط´ط±ظƒط©',
      locationValue: 'ط§ظ„ط®ظ„ظٹظ„ - ط§ظ„ط¬ظ„ط¯ط©طŒ ظپظ„ط³ط·ظٹظ†',
      whatsappLabel: 'ظˆط§طھط³ط§ط¨ ظˆط§طھطµط§ظ„ ظ…ط¨ط§ط´ط±',
      instagramLabel: 'ط­ط³ط§ط¨ ط¥ظ†ط³طھط؛ط±ط§ظ…',
      form: {
        name: 'ط§ظ„ط§ط³ظ… ط§ظ„ظƒط§ظ…ظ„',
        namePlaceholder: 'ظ…ط«ط§ظ„: ط£ط­ظ…ط¯ ط§ظ„طھظ…ظٹظ…ظٹ',
        service: 'ط§ظ„ط®ط¯ظ…ط© ط§ظ„ظ…ط·ظ„ظˆط¨ط©',
        servicesList: [
          'طھطµظˆظٹط± ظپظˆطھظˆط؛ط±ط§ظپظٹ ظˆظپظٹط¯ظٹظˆ طھط¬ط§ط±ظٹ',
          'طھطµط§ظ…ظٹظ… ط³ظˆط´ط§ظ„ ظ…ظٹط¯ظٹط§ ظˆظ…ط·ط¨ظˆط¹ط§طھ',
          'ط®ط·ط© طھط³ظˆظٹظ‚ظٹط© ظ„ظ„ط´ط±ظƒط§طھ ط£ظˆ ط§ظ„ط£ظپط±ط§ط¯',
          'طھط؛ط·ظٹط© ظ…ظ†ط§ط³ط¨ط§طھ ظˆط£ظپط±ط§ط­',
          'ط§ظ„طھط³ط¬ظٹظ„ ظپظٹ ط§ظ„ط¯ظˆط±ط§طھ ط§ظ„طھط¯ط±ظٹط¨ظٹط©',
        ],
        details: 'طھظپط§طµظٹظ„ ط§ظ„ظ…ط´ط±ظˆط¹',
        detailsPlaceholder: 'ط£ط®ط¨ط±ظ†ط§ ط¹ظ† ظ…ط´ط±ظˆط¹ظƒطŒ ظ†ظˆط¹ ط§ظ„طھطµظˆظٹط±طŒ ظ…ظˆط¹ط¯ ط§ظ„ظ…ظ†ط§ط³ط¨ط©طŒ ط£ظˆ ط§ظ„ط¯ظˆط±ط© ط§ظ„طھظٹ طھط±ط؛ط¨ ط¨ظ‡ط§...',
        submit: 'ط¥ط±ط³ط§ظ„ ط¹ط¨ط± ظˆط§طھط³ط§ط¨',
        note: 'ط³ظٹطھظ… ظپطھط­ ط±ط³ط§ظ„ط© ظˆط§طھط³ط§ط¨ ط¬ط§ظ‡ط²ط© ظ…ط¨ط§ط´ط±ط© ظ…ط¹ ط´ط±ظƒط© ظ…ظˆظ† ظ…ظٹط¯ظٹط§ (0594666880).',
      },
    },
    footer: {
      tagline: 'ظ†طµظ†ط¹ ظ…ط­طھظˆظ‰ ظٹظ„ظٹظ‚ ط¨ط¹ظ„ط§ظ…طھظƒ â€” Your Story, Our Vision.',
      rights: 'ط´ط±ظƒط© ظ…ظˆظ† ظ…ظٹط¯ظٹط§ (Moon Media). ط¬ظ…ظٹط¹ ط§ظ„ط­ظ‚ظˆظ‚ ظ…ط­ظپظˆط¸ط©.',
    },
  },
} as const
