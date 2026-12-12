import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';

const dataDir = path.resolve(process.cwd(), 'server', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, '2ofus.sqlite');
export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    name TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    year TEXT NOT NULL,
    work_type TEXT NOT NULL DEFAULT 'sample',
    featured INTEGER NOT NULL DEFAULT 1,
    hero_bg TEXT NOT NULL DEFAULT '#141418',
    accent_color TEXT NOT NULL DEFAULT '#FF2E8B',
    cover_image TEXT NOT NULL,
    hover_image TEXT NOT NULL,
    intro TEXT NOT NULL,
    challenge TEXT NOT NULL,
    objectives TEXT NOT NULL,
    creative_direction TEXT NOT NULL,
    design_process TEXT NOT NULL,
    services_provided TEXT NOT NULL,
    gallery_images TEXT NOT NULL,
    desktop_preview_data TEXT NOT NULL,
    mobile_preview_data TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    short_desc TEXT NOT NULL,
    full_desc TEXT NOT NULL,
    deliverables TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS packages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    price_inr INTEGER,
    is_popular INTEGER NOT NULL DEFAULT 0,
    features TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    headline TEXT NOT NULL,
    quote TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_role TEXT NOT NULL,
    business_category TEXT NOT NULL,
    project_name TEXT NOT NULL,
    project_slug TEXT,
    photo_url TEXT,
    project_screenshot_url TEXT,
    is_sample INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT NOT NULL DEFAULT 'contact_form',
    business_name TEXT NOT NULL,
    business_type TEXT NOT NULL,
    city TEXT NOT NULL,
    existing_website TEXT,
    services_selected TEXT NOT NULL,
    package_interest TEXT,
    timeline TEXT,
    budget_range TEXT,
    goals TEXT,
    contact_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    checker_score INTEGER,
    checker_answers TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    internal_notes TEXT DEFAULT '',
    submission_hash TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS activity_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT NOT NULL,
    details TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export function seedDatabase() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@2ofus.studio').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'TwoOfUs@2026!';
  const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  if (!existingAdmin) {
    const hash = bcrypt.hashSync(adminPassword, 10);
    db.prepare('INSERT INTO users (email, password_hash, role, name) VALUES (?, ?, ?, ?)').run(
      adminEmail,
      hash,
      'admin',
      '2ofUs Studio Admin'
    );
  }

  const defaultSettings = {
    brandName: '2ofUs',
    tagline: 'SMALL BUSINESSES. BIG DIGITAL PRESENCE.',
    whatsappNumber: '919820002260',
    phoneDisplay: '+91 98200 02260',
    email: 'hello@2ofus.studio',
    city: 'Mumbai · Pune · Bengaluru · India',
    studioHours: 'Mon–Sat · 10:00 – 19:00 IST',
    heroHeadline: 'WE HELP SMALL BUSINESSES THINK BIG.',
    heroSubtext:
      'Boutique branding, interactive websites, digital menus, and local visibility engineered for ambitious Indian businesses.',
    focusStatement:
      'We believe local businesses deserve the same craft, strategy, and visual audacity as global brands. No templates. No bloat. Just work that turns walk-by traffic into loyal regulars.',
    footerHeadline: "Enough scrolling. Let's build yours.",
    googleMapsUrl: 'https://maps.google.com/?q=Bandra+West+Mumbai+Maharashtra',
    instagramUrl: 'https://instagram.com/',
    linkedinUrl: 'https://linkedin.com/',
    showVerifiedLogos: 'false',
    verifiedLogos: JSON.stringify([]),
  };

  const insertSetting = db.prepare('INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)');
  for (const [k, v] of Object.entries(defaultSettings)) {
    insertSetting.run(k, v);
  }

  const projectCount = db.prepare('SELECT COUNT(*) as cnt FROM projects').get().cnt;
  if (projectCount === 0) {
    const sampleProjects = [
      {
        slug: 'masala-and-co',
        title: 'MASALA & CO.',
        category: 'Restaurants & Cafés',
        year: '2026',
        work_type: 'sample',
        featured: 1,
        hero_bg: '#160B12',
        accent_color: '#FF2E8B',
        cover_image: '/images/project-restaurant.jpg',
        hover_image: '/images/project-restaurant-hover.jpg',
        intro:
          'A vibrant neighborhood Indian bistro & specialty chai café concept crafted to replace static PDF menus and aggregator-only discovery with a direct, high-appetite web flagship.',
        challenge:
          'Many independent restaurants rely exclusively on food delivery apps and buried WhatsApp PDFs, losing brand personality and paying high commission on repeat direct orders.',
        objectives: JSON.stringify([
          'Design an expressive editorial menu with instant veg/non-veg/spice filtering',
          'Streamline table reservations and party catering enquiries via WhatsApp',
          'Align Google Business Profile photos, hours, and directions in one cohesive journey',
        ]),
        creative_direction:
          'High-contrast Jet Black photography paired with electric Hot Pink spice accents, kinetic SVG spice-trail strokes, and tactile menu cards.',
        design_process:
          'Audited dining mobile behavior -> Mapped 2-tap menu scanning -> Built modular dish cards -> Connected WhatsApp prefilled table & takeaway requests.',
        services_provided: JSON.stringify([
          'Brand Identity',
          'Restaurant Website',
          'Interactive Digital Menu',
          'Google Business Profile Setup',
          'WhatsApp Reservation Flow',
        ]),
        gallery_images: JSON.stringify([
          '/images/project-restaurant.jpg',
          '/images/project-restaurant-hover.jpg',
          '/images/hero-collage.jpg',
        ]),
        desktop_preview_data: JSON.stringify({
          brand: 'Masala & Co.',
          headline: 'Modern Mumbai Tapas & Filter Chai',
          cta: 'Reserve Table via WhatsApp',
          highlights: ['Live Digital Menu', 'Bandra West · Open till 11:30 PM', '4.8★ Google Maps Ready'],
        }),
        mobile_preview_data: JSON.stringify({
          quickActions: ['View Menu', 'Book Table', 'Directions'],
          featuredItem: 'Smoked Ghee Roast Tacos · ₹380',
        }),
        sort_order: 1,
      },
      {
        slug: 'bloom-and-shear',
        title: 'BLOOM & SHEAR',
        category: 'Beauty & Hair Salons',
        year: '2026',
        work_type: 'sample',
        featured: 1,
        hero_bg: '#14120A',
        accent_color: '#D8FF00',
        cover_image: '/images/project-salon.jpg',
        hover_image: '/images/project-salon-hover.jpg',
        intro:
          'A contemporary unisex hair & skincare studio concept transforming a generic local salon listing into a magnetic appointment-booking experience.',
        challenge:
          'Prospective salon clients often message DMs endlessly asking for service pricing, stylist availability, and exact studio location.',
        objectives: JSON.stringify([
          'Present transparent treatment categories and clear INR pricing tiers',
          'Enable 3-step service + stylist + time-slot enquiry booking',
          'Showcase transformations and studio atmosphere through editorial framing',
        ]),
        creative_direction:
          'Sleek editorial lookbook pacing, Chartreuse accent pills, crisp service accordions, and effortless mobile-first booking drawers.',
        design_process:
          'Structured 18 salon services into 4 intuitive tabs -> Designed slot selector UI -> Embedded click-to-call and map pin.',
        services_provided: JSON.stringify([
          'Salon Website',
          'Service Catalogue & Pricing',
          'Appointment Request Flow',
          'Social Media Branding',
        ]),
        gallery_images: JSON.stringify([
          '/images/project-salon.jpg',
          '/images/project-salon-hover.jpg',
        ]),
        desktop_preview_data: JSON.stringify({
          brand: 'Bloom & Shear',
          headline: 'Precision Cuts, Gloss & Scalp Rituals',
          cta: 'Book Your Chair',
          highlights: ['Transparent Service Menu', 'Instant Slot Request', 'Koregaon Park Studio'],
        }),
        mobile_preview_data: JSON.stringify({
          quickActions: ['Haircuts', 'Colour Bar', 'Book Now'],
          featuredItem: 'Signature Gloss & Blowout · ₹1,850',
        }),
        sort_order: 2,
      },
      {
        slug: 'kala-craft-market',
        title: 'KALA CRAFT MARKET',
        category: 'Shops & Retail',
        year: '2026',
        work_type: 'sample',
        featured: 1,
        hero_bg: '#0E0E12',
        accent_color: '#FF2E8B',
        cover_image: '/images/project-retail.jpg',
        hover_image: '/images/project-retail-hover.jpg',
        intro:
          'A curated homeware, ceramics, and lifestyle retail concept built to replace scattered Instagram highlights with a fast digital product catalogue.',
        challenge:
          'Local retail shops struggle when customers cannot browse stock cleanly, check dimensions/prices, or enquire about specific SKUs without screenshotting posts.',
        objectives: JSON.stringify([
          'Build a filterable digital catalogue with instant SKU-level WhatsApp enquiries',
          'Elevate handcrafted products with tactile hover zoom & clean specification cards',
          'Boost local store footfall via prominent Google Maps & store hours blocks',
        ]),
        creative_direction:
          'Gallery-grade negative space against Jet Black frames, Hot Pink price tags, and fluid horizontal collection strips.',
        design_process:
          'Organized 40+ SKUs into searchable collections -> Built one-click WhatsApp SKU prefill -> Integrated local pickup info.',
        services_provided: JSON.stringify([
          'Digital Product Catalogue',
          'Retail Website',
          'WhatsApp SKU Enquiries',
          'Google Visibility Setup',
        ]),
        gallery_images: JSON.stringify([
          '/images/project-retail.jpg',
          '/images/project-retail-hover.jpg',
        ]),
        desktop_preview_data: JSON.stringify({
          brand: 'Kala Craft Market',
          headline: 'Small-Batch Ceramics & Brass Living',
          cta: 'Enquire on WhatsApp',
          highlights: ['Filterable Catalogue', 'Direct Store Pickup', 'Indiranagar Flagship'],
        }),
        mobile_preview_data: JSON.stringify({
          quickActions: ['Tableware', 'Lighting', 'Visit Store'],
          featuredItem: 'Terracotta Pour-Over Set · ₹2,400',
        }),
        sort_order: 3,
      },
      {
        slug: 'vastra-atelier',
        title: 'VASTRA ATELIER',
        category: 'Clothing & Fashion',
        year: '2026',
        work_type: 'sample',
        featured: 1,
        hero_bg: '#0A0A0C',
        accent_color: '#D8FF00',
        cover_image: '/images/project-fashion.jpg',
        hover_image: '/images/project-fashion-hover.jpg',
        intro:
          'An independent contemporary Indian streetwear & handloom label concept uniting editorial lookbooks with frictionless direct-to-consumer shopping.',
        challenge:
          'Emerging fashion labels need editorial authority to justify craft pricing while keeping mobile checkout and sizing enquiries effortless.',
        objectives: JSON.stringify([
          'Create a magazine-style seasonal lookbook with fluid parallax photography',
          'Build collection galleries with fabric notes, sizing guides, and quick enquiries',
          'Establish a distinctive monogram & energetic digital brand identity',
        ]),
        creative_direction:
          'Bold condensed typography overlapping editorial portraits, Chartreuse capsule labels, and kinetic brush-reveal cards.',
        design_process:
          'Defined visual identity system -> Directed lookbook pacing -> Prototyped collection switcher & mobile cart drawer.',
        services_provided: JSON.stringify([
          'Fashion Brand Identity',
          'Lookbook Website',
          'Collection Showcase',
          'E-Commerce Experience',
        ]),
        gallery_images: JSON.stringify([
          '/images/project-fashion.jpg',
          '/images/project-fashion-hover.jpg',
        ]),
        desktop_preview_data: JSON.stringify({
          brand: 'Vastra Atelier',
          headline: 'Drop 04 — Handloom Utility Silhouettes',
          cta: 'Explore Collection',
          highlights: ['Editorial Lookbook', 'Size & Fabric Drawer', 'Pan-India Shipping'],
        }),
        mobile_preview_data: JSON.stringify({
          quickActions: ['New Drop', 'Lookbook', 'Order Help'],
          featuredItem: 'Kora Oversized Work Jacket · ₹4,950',
        }),
        sort_order: 4,
      },
    ];

    const insertProj = db.prepare(`
      INSERT INTO projects (
        slug, title, category, year, work_type, featured, hero_bg, accent_color,
        cover_image, hover_image, intro, challenge, objectives, creative_direction,
        design_process, services_provided, gallery_images, desktop_preview_data,
        mobile_preview_data, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of sampleProjects) {
      insertProj.run(
        p.slug, p.title, p.category, p.year, p.work_type, p.featured, p.hero_bg, p.accent_color,
        p.cover_image, p.hover_image, p.intro, p.challenge, p.objectives, p.creative_direction,
        p.design_process, p.services_provided, p.gallery_images, p.desktop_preview_data,
        p.mobile_preview_data, p.sort_order
      );
    }
  }

  const serviceCount = db.prepare('SELECT COUNT(*) as cnt FROM services').get().cnt;
  if (serviceCount === 0) {
    const initialServices = [
      {
        slug: 'brand-strategy-identity',
        title: 'Brand Strategy & Identity',
        short_desc: 'Distinctive logos, colour worlds, typography, and packaging that stand out on any street or feed.',
        full_desc: 'We uncover what makes your local business unforgettable and translate it into logos, menus, signage, packaging, and digital guidelines.',
        deliverables: JSON.stringify(['Logo System', 'Color & Type Palette', 'Packaging & Print', 'Social Media Kit']),
        sort_order: 1,
      },
      {
        slug: 'website-design-development',
        title: 'Custom Website Design & Dev',
        short_desc: 'Fast, mobile-first websites with interactive menus, catalogues, and conversion-focused architecture.',
        full_desc: 'Bespoke responsive websites engineered for speed, search clarity, and effortless action on Indian mobile networks.',
        deliverables: JSON.stringify(['Custom UI/UX', 'Mobile-First Build', 'Speed Optimization', 'SEO Foundations']),
        sort_order: 2,
      },
      {
        slug: 'digital-menus-catalogues',
        title: 'Digital Menus & Catalogues',
        short_desc: 'Interactive QR menus, product showcases, and lookbooks customers actually enjoy browsing.',
        full_desc: 'Replace clunky multi-megabyte PDFs with filterable, easily updatable web menus and retail catalogues connected to WhatsApp.',
        deliverables: JSON.stringify(['Filterable Menu/Catalogue', 'QR Code Ready', 'Easy CMS Updates', 'Item Enquiry Links']),
        sort_order: 3,
      },
      {
        slug: 'whatsapp-booking-integrations',
        title: 'WhatsApp & Booking Flows',
        short_desc: 'One-tap WhatsApp enquiry routing, appointment slots, click-to-call, and reservation forms.',
        full_desc: 'Meet your customers where they already message. Prefilled WhatsApp messages, salon slot pickers, and lead capture dashboards.',
        deliverables: JSON.stringify(['WhatsApp Business Links', 'Booking Requests', 'Click-to-Call', 'Lead Notifications']),
        sort_order: 4,
      },
      {
        slug: 'google-visibility-local-seo',
        title: 'Google Business & Local Presence',
        short_desc: 'Structured Google Business Profile setup, Maps accuracy, and local discoverability hygiene.',
        full_desc: 'Ensure customers searching near you find accurate hours, menus, photos, directions, and your website in one place.',
        deliverables: JSON.stringify(['GBP Profile Optimization', 'Google Maps Embeds', 'Local Schema Markup', 'Review Link Setup']),
        sort_order: 5,
      },
      {
        slug: 'motion-illustration-art-direction',
        title: 'Illustration & Motion Direction',
        short_desc: 'Playful bespoke illustrations, SVG stroke animations, and kinetic storytelling that earn attention.',
        full_desc: 'Bring personality to every scroll with custom editorial illustration, micro-interactions, and purposeful motion.',
        deliverables: JSON.stringify(['Custom Illustration', 'SVG Stroke Motion', 'Social Reels Graphics', 'Interactive Prototypes']),
        sort_order: 6,
      },
    ];
    const insertSrv = db.prepare(
      'INSERT INTO services (slug, title, short_desc, full_desc, deliverables, sort_order) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const s of initialServices) {
      insertSrv.run(s.slug, s.title, s.short_desc, s.full_desc, s.deliverables, s.sort_order);
    }
  }

  const pkgCount = db.prepare('SELECT COUNT(*) as cnt FROM packages').get().cnt;
  if (pkgCount === 0) {
    const initialPackages = [
      {
        slug: 'starter',
        name: 'STARTER',
        tagline: 'For businesses beginning their digital journey.',
        price_inr: null,
        is_popular: 0,
        features: JSON.stringify({
          websiteDevelopment: 'Responsive single-page or starter site',
          pageCount: 'Up to 3 pages / sections',
          branding: 'Color & type styling refresh',
          socialMediaSetup: 'Bio, highlights & link-in-bio setup',
          gbpAssistance: 'Google Business Profile setup checklist',
          digitalCatalogue: 'Basic menu or featured services list',
          bookingEnquiry: 'WhatsApp click-to-chat & enquiry form',
          ongoingSupport: 'Launch handover & 14-day support',
        }),
        sort_order: 1,
      },
      {
        slug: 'growth',
        name: 'GROWTH',
        tagline: 'For businesses that want a stronger digital presence.',
        price_inr: null,
        is_popular: 1,
        features: JSON.stringify({
          websiteDevelopment: 'Custom interactive multi-page website',
          pageCount: 'Up to 6 tailored pages',
          branding: 'Logo refresh + visual identity system',
          socialMediaSetup: 'Branded templates + launch graphics',
          gbpAssistance: 'Full GBP optimization & Maps embed',
          digitalCatalogue: 'Filterable interactive menu / catalogue',
          bookingEnquiry: 'WhatsApp SKU/booking routing + lead capture',
          ongoingSupport: '30-day post-launch support & CMS training',
        }),
        sort_order: 2,
      },
      {
        slug: 'complete',
        name: 'COMPLETE',
        tagline: 'For businesses looking for a more complete digital transformation.',
        price_inr: null,
        is_popular: 0,
        features: JSON.stringify({
          websiteDevelopment: 'Full-stack bespoke web & CMS platform',
          pageCount: '8+ custom pages + case/product views',
          branding: 'Complete brand strategy, identity & illustration',
          socialMediaSetup: 'Full social identity + launch campaign kit',
          gbpAssistance: 'Complete local search & GBP alignment',
          digitalCatalogue: 'Full interactive catalogue / lookbook / store',
          bookingEnquiry: 'Multi-step enquiry, booking & admin dashboard',
          ongoingSupport: 'Priority maintenance & quarterly improvements',
        }),
        sort_order: 3,
      },
    ];
    const insertPkg = db.prepare(
      'INSERT INTO packages (slug, name, tagline, price_inr, is_popular, features, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    for (const p of initialPackages) {
      insertPkg.run(p.slug, p.name, p.tagline, p.price_inr, p.is_popular, p.features, p.sort_order);
    }
  }

  const faqCount = db.prepare('SELECT COUNT(*) as cnt FROM faqs').get().cnt;
  if (faqCount === 0) {
    const initialFaqs = [
      {
        question: 'How much does a website or branding project cost?',
        answer:
          'Every local business has different needs—a café needing a QR digital menu differs from a fashion brand launching an interactive lookbook. We scope each project transparently in INR based on deliverables rather than hiding behind vague retainers.',
        sort_order: 1,
      },
      {
        question: 'How long does it take to launch?',
        answer:
          'Starter builds typically take 2–3 weeks, Growth websites take 3–5 weeks, and full brand + digital transformations take 5–8 weeks depending on content and photography readiness.',
        sort_order: 2,
      },
      {
        question: 'Can you integrate WhatsApp and Google Maps cleanly?',
        answer:
          'Yes. Every 2ofUs build includes India-first local essentials: prefilled WhatsApp Business links, click-to-call buttons, Google Maps directions, and structured Google Business Profile alignment.',
        sort_order: 3,
      },
      {
        question: 'Will we be able to update menu items, prices, or projects ourselves?',
        answer:
          'Yes! Sites with dynamic content include a private admin dashboard so your team can update packages, services, FAQs, and portfolio items without writing code.',
        sort_order: 4,
      },
      {
        question: 'Do you work with businesses across India or only one city?',
        answer:
          'We work seamlessly with local businesses across Mumbai, Pune, Bengaluru, Delhi NCR, Jaipur, Hyderabad, and beyond via structured remote sprints.',
        sort_order: 5,
      },
      {
        question: 'What if we already have an old website or just an Instagram page?',
        answer:
          'That is our favorite starting point. We can audit what you currently have—whether it is an outdated site, a Linktree, or a PDF menu—and upgrade it into a cohesive digital flagship.',
        sort_order: 6,
      },
    ];
    const insertFaq = db.prepare('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)');
    for (const f of initialFaqs) {
      insertFaq.run(f.question, f.answer, f.sort_order);
    }
  }

  const testCount = db.prepare('SELECT COUNT(*) as cnt FROM testimonials').get().cnt;
  if (testCount === 0) {
    const initialTestimonials = [
      {
        headline: 'Illustrative Experience — Restaurant Digital Menu & Reservations',
        quote:
          'Sample studio preview: Replacing a 14MB WhatsApp PDF menu with an interactive web menu lets diners filter dishes in seconds and send table requests directly via WhatsApp.',
        author_name: 'Masala & Co. Concept',
        author_role: 'Hospitality Demo Case',
        business_category: 'Restaurants & Cafés',
        project_name: 'MASALA & CO.',
        project_slug: 'masala-and-co',
        photo_url: '',
        project_screenshot_url: '/images/project-restaurant.jpg',
        is_sample: 1,
        sort_order: 1,
      },
      {
        headline: 'Illustrative Experience — Salon Service Clarity & Slot Requests',
        quote:
          'Sample studio preview: Grouping treatments, transparent INR pricing, and stylist time-slot requests in one mobile-first page reduces repetitive DM back-and-forth.',
        author_name: 'Bloom & Shear Concept',
        author_role: 'Beauty Studio Demo Case',
        business_category: 'Beauty & Hair Salons',
        project_name: 'BLOOM & SHEAR',
        project_slug: 'bloom-and-shear',
        photo_url: '',
        project_screenshot_url: '/images/project-salon.jpg',
        is_sample: 1,
        sort_order: 2,
      },
      {
        headline: 'Illustrative Experience — Retail Catalogue with SKU WhatsApp Routing',
        quote:
          'Sample studio preview: Shoppers can browse ceramics by category, check dimensions, and start a prefilled WhatsApp enquiry for any exact item.',
        author_name: 'Kala Craft Market Concept',
        author_role: 'Retail Demo Case',
        business_category: 'Shops & Retail',
        project_name: 'KALA CRAFT MARKET',
        project_slug: 'kala-craft-market',
        photo_url: '',
        project_screenshot_url: '/images/project-retail.jpg',
        is_sample: 1,
        sort_order: 3,
      },
    ];
    const insertTest = db.prepare(`
      INSERT INTO testimonials (
        headline, quote, author_name, author_role, business_category,
        project_name, project_slug, photo_url, project_screenshot_url, is_sample, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const t of initialTestimonials) {
      insertTest.run(
        t.headline, t.quote, t.author_name, t.author_role, t.business_category,
        t.project_name, t.project_slug, t.photo_url, t.project_screenshot_url, t.is_sample, t.sort_order
      );
    }
  }
}

export function logActivity(action, details) {
  db.prepare('INSERT INTO activity_log (action, details) VALUES (?, ?)').run(action, details);
}
