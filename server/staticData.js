export const STATIC_SETTINGS = {
  brandName: '2ofUs',
  tagline: 'SMALL BUSINESSES. BIG DIGITAL PRESENCE.',
  whatsappNumber: '918793818185',
  phoneDisplay: '+91 8793818185',
  email: 'hello@2ofus.studio',
  city: 'Remote Creative Studio',
  studioHours: 'Mon–Sat · 10:00 – 19:00 IST',
  heroHeadline: 'WE HELP SMALL BUSINESSES THINK BIG.',
  heroSubtext:
    'Boutique branding, interactive websites, digital menus, and local visibility engineered for ambitious businesses.',
  focusStatement:
    "We believe creative work needs focus. That's why we keep our team tight and our involvement high, so every project gets our full attention. We build brands from scratch or make them better.",
  footerHeadline: "Enough scrolling. Let's build yours.",
  googleMapsUrl: '',
  instagramUrl: 'https://instagram.com/',
  linkedinUrl: 'https://linkedin.com/',
  showVerifiedLogos: false,
  verifiedLogos: [],
};

export const STATIC_PROJECTS = [
  {
    id: 1,
    slug: 'masala-and-co',
    title: 'MASALA & CO.',
    category: 'Restaurants & Cafés',
    year: '2026',
    work_type: 'sample',
    featured: true,
    hero_bg: '#160B12',
    accent_color: '#FF2E8B',
    cover_image: '/images/project-restaurant.jpg',
    hover_image: '/images/project-restaurant-hover.jpg',
    intro:
      'A vibrant neighborhood Indian bistro & specialty chai café concept crafted to replace static PDF menus and aggregator-only discovery with a direct, high-appetite web flagship.',
    challenge:
      'Many independent restaurants rely exclusively on food delivery apps and buried WhatsApp PDFs, losing brand personality and paying high commission on repeat direct orders.',
    objectives: [
      'Design an expressive editorial menu with instant veg/non-veg/spice filtering',
      'Streamline table reservations and party catering enquiries via WhatsApp',
      'Align Google Business Profile photos, hours, and directions in one cohesive journey',
    ],
    creative_direction:
      'High-contrast Jet Black photography paired with electric Hot Pink spice accents, kinetic SVG spice-trail strokes, and tactile menu cards.',
    design_process:
      'Audited dining mobile behavior -> Mapped 2-tap menu scanning -> Built modular dish cards -> Connected WhatsApp prefilled table & takeaway requests.',
    services_provided: [
      'Brand Identity',
      'Restaurant Website',
      'Interactive Digital Menu',
      'Google Business Profile Setup',
      'WhatsApp Reservation Flow',
    ],
    gallery_images: [
      '/images/project-restaurant.jpg',
      '/images/project-restaurant-hover.jpg',
      '/images/hero-collage.jpg',
    ],
    desktop_preview_data: {
      brand: 'Masala & Co.',
      headline: 'Modern Tapas & Filter Chai',
      cta: 'Reserve Table via WhatsApp',
      highlights: ['Live Digital Menu', 'Open till 11:30 PM', 'Google Maps Ready'],
    },
    mobile_preview_data: {
      quickActions: ['View Menu', 'Book Table', 'Directions'],
      featuredItem: 'Smoked Ghee Roast Tacos',
    },
    sort_order: 1,
  },
  {
    id: 2,
    slug: 'bloom-and-shear',
    title: 'BLOOM & SHEAR',
    category: 'Beauty & Hair Salons',
    year: '2026',
    work_type: 'sample',
    featured: true,
    hero_bg: '#14120A',
    accent_color: '#D8FF00',
    cover_image: '/images/project-salon.jpg',
    hover_image: '/images/project-salon-hover.jpg',
    intro:
      'A contemporary unisex hair & skincare studio concept transforming a generic local salon listing into a magnetic appointment-booking experience.',
    challenge:
      'Prospective salon clients often message DMs endlessly asking for service details, stylist availability, and exact studio hours.',
    objectives: [
      'Present transparent treatment categories clearly on mobile',
      'Enable 3-step service + stylist + time-slot enquiry booking',
      'Showcase transformations and studio atmosphere through editorial framing',
    ],
    creative_direction:
      'Sleek editorial lookbook pacing, Chartreuse accent pills, crisp service accordions, and effortless mobile-first booking drawers.',
    design_process:
      'Structured 18 salon services into 4 intuitive tabs -> Designed slot selector UI -> Embedded click-to-call and WhatsApp booking.',
    services_provided: [
      'Salon Website',
      'Service Catalogue',
      'Appointment Request Flow',
      'Social Media Branding',
    ],
    gallery_images: ['/images/project-salon.jpg', '/images/project-salon-hover.jpg'],
    desktop_preview_data: {
      brand: 'Bloom & Shear',
      headline: 'Precision Cuts, Gloss & Scalp Rituals',
      cta: 'Book Your Chair',
      highlights: ['Transparent Service Menu', 'Instant Slot Request', 'Boutique Salon Studio'],
    },
    mobile_preview_data: {
      quickActions: ['Haircuts', 'Colour Bar', 'Book Now'],
      featuredItem: 'Signature Gloss & Blowout',
    },
    sort_order: 2,
  },
  {
    id: 3,
    slug: 'kala-craft-market',
    title: 'KALA CRAFT MARKET',
    category: 'Shops & Retail',
    year: '2026',
    work_type: 'sample',
    featured: true,
    hero_bg: '#0E0E12',
    accent_color: '#FF2E8B',
    cover_image: '/images/project-retail.jpg',
    hover_image: '/images/project-retail-hover.jpg',
    intro:
      'A curated homeware, ceramics, and lifestyle retail concept built to replace scattered social highlights with a fast digital product catalogue.',
    challenge:
      'Local retail shops struggle when customers cannot browse stock cleanly, check dimensions, or enquire about specific SKUs without screenshotting posts.',
    objectives: [
      'Build a filterable digital catalogue with instant SKU-level WhatsApp enquiries',
      'Elevate handcrafted products with tactile hover zoom & clean specification cards',
      'Boost store visits via clear opening hours & contact blocks',
    ],
    creative_direction:
      'Gallery-grade negative space against Jet Black frames, Hot Pink tags, and fluid horizontal collection strips.',
    design_process:
      'Organized 40+ SKUs into searchable collections -> Built one-click WhatsApp SKU prefill -> Integrated local pickup info.',
    services_provided: [
      'Digital Product Catalogue',
      'Retail Website',
      'WhatsApp SKU Enquiries',
      'Google Visibility Setup',
    ],
    gallery_images: ['/images/project-retail.jpg', '/images/project-retail-hover.jpg'],
    desktop_preview_data: {
      brand: 'Kala Craft Market',
      headline: 'Small-Batch Ceramics & Brass Living',
      cta: 'Enquire on WhatsApp',
      highlights: ['Filterable Catalogue', 'Direct Store Pickup', 'Independent Flagship'],
    },
    mobile_preview_data: {
      quickActions: ['Tableware', 'Lighting', 'Visit Store'],
      featuredItem: 'Terracotta Pour-Over Set',
    },
    sort_order: 3,
  },
  {
    id: 4,
    slug: 'vastra-atelier',
    title: 'VASTRA ATELIER',
    category: 'Clothing & Fashion',
    year: '2026',
    work_type: 'sample',
    featured: true,
    hero_bg: '#0A0A0C',
    accent_color: '#D8FF00',
    cover_image: '/images/project-fashion.jpg',
    hover_image: '/images/project-fashion-hover.jpg',
    intro:
      'An independent contemporary streetwear & handloom label concept uniting editorial lookbooks with frictionless direct-to-consumer shopping.',
    challenge:
      'Emerging fashion labels need editorial authority to reflect craft quality while keeping mobile checkout and sizing enquiries effortless.',
    objectives: [
      'Create a magazine-style seasonal lookbook with fluid parallax photography',
      'Build collection galleries with fabric notes, sizing guides, and quick enquiries',
      'Establish a distinctive monogram & energetic digital brand identity',
    ],
    creative_direction:
      'Bold condensed typography overlapping editorial portraits, Chartreuse capsule labels, and kinetic brush-reveal cards.',
    design_process:
      'Defined visual identity system -> Directed lookbook pacing -> Prototyped collection switcher & mobile cart drawer.',
    services_provided: [
      'Fashion Brand Identity',
      'Lookbook Website',
      'Collection Showcase',
      'E-Commerce Experience',
    ],
    gallery_images: ['/images/project-fashion.jpg', '/images/project-fashion-hover.jpg'],
    desktop_preview_data: {
      brand: 'Vastra Atelier',
      headline: 'Drop 04 — Handloom Utility Silhouettes',
      cta: 'Explore Collection',
      highlights: ['Editorial Lookbook', 'Size & Fabric Drawer', 'Nationwide Shipping'],
    },
    mobile_preview_data: {
      quickActions: ['New Drop', 'Lookbook', 'Order Help'],
      featuredItem: 'Kora Oversized Work Jacket',
    },
    sort_order: 4,
  },
];

export const STATIC_FAQS = [
  {
    id: 1,
    question: 'How is each website or branding project scoped?',
    answer:
      'Every local business has different needs—a café needing a QR digital menu differs from a fashion brand launching an interactive lookbook. We scope each project transparently based on deliverables after a quick discovery chat.',
    sort_order: 1,
  },
  {
    id: 2,
    question: 'How long does it take to launch?',
    answer:
      'Focused single-page builds typically take 2–3 weeks, multi-page websites take 3–5 weeks, and full brand + digital transformations take 5–8 weeks depending on content and photography readiness.',
    sort_order: 2,
  },
  {
    id: 3,
    question: 'Can you integrate WhatsApp and Google Maps cleanly?',
    answer:
      'Yes. Every 2ofUs build includes local business essentials: prefilled WhatsApp Business links, click-to-call buttons, directions, and structured Google Business Profile alignment.',
    sort_order: 3,
  },
  {
    id: 4,
    question: 'Will we be able to update menu items or projects ourselves?',
    answer:
      'Yes! Sites with dynamic content can include clean content management so your team can update services, FAQs, and portfolio items without writing code.',
    sort_order: 4,
  },
  {
    id: 5,
    question: 'Do you work with businesses remotely or only locally?',
    answer:
      'We work seamlessly with local businesses anywhere via structured remote sprints and direct collaboration.',
    sort_order: 5,
  },
  {
    id: 6,
    question: 'What if we already have an old website or just an Instagram page?',
    answer:
      'That is our favorite starting point. We can audit what you currently have—whether it is an outdated site, a Linktree, or a PDF menu—and upgrade it into a cohesive digital flagship.',
    sort_order: 6,
  },
];

export const STATIC_TESTIMONIALS = [
  {
    id: 1,
    headline: 'Illustrative Experience — Restaurant Digital Menu & Reservations',
    quote:
      'Sample studio preview: Replacing a 14MB WhatsApp PDF menu with an interactive web menu lets diners filter dishes in seconds and send table requests directly via WhatsApp.',
    author_name: 'Masala & Co. Concept',
    author_role: 'Hospitality Concept Case',
    business_category: 'Restaurants & Cafés',
    project_name: 'MASALA & CO.',
    project_slug: 'masala-and-co',
    photo_url: '',
    project_screenshot_url: '/images/project-restaurant.jpg',
    is_sample: true,
    sort_order: 1,
  },
  {
    id: 2,
    headline: 'Illustrative Experience — Salon Service Clarity & Slot Requests',
    quote:
      'Sample studio preview: Grouping treatments, clear service categories, and stylist time-slot requests in one mobile-first page reduces repetitive DM back-and-forth.',
    author_name: 'Bloom & Shear Concept',
    author_role: 'Beauty Studio Concept Case',
    business_category: 'Beauty & Hair Salons',
    project_name: 'BLOOM & SHEAR',
    project_slug: 'bloom-and-shear',
    photo_url: '',
    project_screenshot_url: '/images/project-salon.jpg',
    is_sample: true,
    sort_order: 2,
  },
  {
    id: 3,
    headline: 'Illustrative Experience — Retail Catalogue with SKU WhatsApp Routing',
    quote:
      'Sample studio preview: Shoppers can browse ceramics by category, check dimensions, and start a prefilled WhatsApp enquiry for any exact item.',
    author_name: 'Kala Craft Market Concept',
    author_role: 'Retail Concept Case',
    business_category: 'Shops & Retail',
    project_name: 'KALA CRAFT MARKET',
    project_slug: 'kala-craft-market',
    photo_url: '',
    project_screenshot_url: '/images/project-retail.jpg',
    is_sample: true,
    sort_order: 3,
  },
];
