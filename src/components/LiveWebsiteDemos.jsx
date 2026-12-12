import React, { useState } from 'react';
import { ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const DEMOS = {
  restaurant: {
    label: 'Restaurant Website',
    domain: 'masalaandco.example.in',
    brand: 'MASALA & CO.',
    accent: '#FF2E8B',
    heroImg: '/images/project-restaurant.jpg',
    heroHeading: 'MODERN INDIAN TAPAS & CHAI BAR',
    heroSub: 'Fresh seasonal plates in Bandra West · Open Daily 12 PM – 11:30 PM',
    items: [
      { title: 'Smoked Ghee Roast Tacos', meta: 'Slow-cooked spice glaze', price: '₹380' },
      { title: 'Truffle Butter Pav Bhaji', meta: 'Brioche bun · aged cheddar', price: '₹340' },
      { title: 'Single-Origin Filter Kaapi', meta: 'Chikmagalur roast', price: '₹180' },
    ],
    contactTitle: 'Reserve a Table or Order Direct',
    contactNote: 'Zero delivery-app markups · Bandra West, Mumbai',
  },
  salon: {
    label: 'Salon Website',
    domain: 'bloomandshear.example.in',
    brand: 'BLOOM & SHEAR',
    accent: '#D8FF00',
    heroImg: '/images/project-salon.jpg',
    heroHeading: 'PRECISION CUTS & BOTANICAL COLOUR',
    heroSub: 'Unisex Hair & Scalp Studio · Koregaon Park, Pune',
    items: [
      { title: 'Senior Stylist Haircut', meta: '45 mins · wash & blow-dry', price: '₹1,200' },
      { title: 'Gloss & Dimensional Balayage', meta: 'Ammonia-free gloss', price: '₹4,500' },
      { title: 'Keratin Smooth Ritual', meta: 'Frizz-control care', price: '₹3,800' },
    ],
    contactTitle: 'Book Your Chair Online',
    contactNote: 'Tue–Sun 10:30 AM – 8:30 PM · Lane 6, Koregaon Park',
  },
  retail: {
    label: 'Retail Shop Website',
    domain: 'kalacraft.example.in',
    brand: 'KALA CRAFT MARKET',
    accent: '#FF2E8B',
    heroImg: '/images/project-retail.jpg',
    heroHeading: 'SMALL-BATCH CERAMICS & BRASSWARE',
    heroSub: 'Handcrafted homeware curated in Indiranagar, Bengaluru',
    items: [
      { title: 'Terracotta Pour-Over Set', meta: 'Hand-thrown stoneware', price: '₹2,400' },
      { title: 'Hammered Brass Chai Kettle', meta: 'Food-safe tin lining', price: '₹3,150' },
      { title: 'Woven Indigo Cushion Pair', meta: '100% organic cotton', price: '₹1,650' },
    ],
    contactTitle: 'Visit Store or Enquire by SKU',
    contactNote: 'Same-day local pickup · 100 Feet Road, Indiranagar',
  },
  fashion: {
    label: 'Fashion Store Website',
    domain: 'vastraatelier.example.in',
    brand: 'VASTRA ATELIER',
    accent: '#D8FF00',
    heroImg: '/images/project-fashion.jpg',
    heroHeading: 'DROP 04 — HANDLOOM UTILITY',
    heroSub: 'Small-batch contemporary Indian silhouettes · Pan-India Shipping',
    items: [
      { title: 'Kora Oversized Work Jacket', meta: 'Unbleached Kala Cotton', price: '₹4,950' },
      { title: 'Indigo Pleated Cargo', meta: 'Natural indigo twill', price: '₹3,600' },
      { title: 'Raw Silk Camp Shirt', meta: 'Relaxed summer cut', price: '₹3,200' },
    ],
    contactTitle: 'Sizing Help & Private Fittings',
    contactNote: 'Custom alterations available · Ships within 48 hrs',
  },
};

export default function LiveWebsiteDemos() {
  const { openContact } = useSite();
  const [cat, setCat] = useState('restaurant');
  const [viewMode, setViewMode] = useState('desktop');
  const [inFrameTab, setInFrameTab] = useState('home');
  const [inFrameToast, setInFrameToast] = useState('');

  const demo = DEMOS[cat];

  const triggerToast = (msg) => {
    setInFrameToast(msg);
    setTimeout(() => setInFrameToast(''), 2500);
  };

  return (
    <section
      id="demos"
      data-cursor="TRY IT"
      style={{
        padding: 'clamp(72px, 9vw, 120px) 0',
        background: 'transparent',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--border-dark)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 28,
          }}
        >
          <div>
            <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
              Interactive Browser Sandbox (Sample Branding)
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: 0 }}>
              SEE WHAT YOUR BUSINESS <span style={{ color: 'var(--pink)' }}>COULD LOOK LIKE.</span>
            </h2>
          </div>

          {/* Desktop / Mobile Switcher */}
          <div
            role="group"
            aria-label="Preview Device Mode"
            style={{
              display: 'inline-flex',
              background: '#141418',
              borderRadius: 999,
              padding: 4,
              border: '1px solid var(--border-dark)',
            }}
          >
            <button
              type="button"
              onClick={() => setViewMode('desktop')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 999,
                border: 'none',
                background: viewMode === 'desktop' ? 'var(--chartreuse)' : 'transparent',
                color: viewMode === 'desktop' ? '#0A0A0C' : '#F7F4EF',
                fontWeight: 700,
                fontSize: '0.82rem',
              }}
            >
              <Monitor size={14} /> Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 999,
                border: 'none',
                background: viewMode === 'mobile' ? 'var(--chartreuse)' : 'transparent',
                color: viewMode === 'mobile' ? '#0A0A0C' : '#F7F4EF',
                fontWeight: 700,
                fontSize: '0.82rem',
              }}
            >
              <Smartphone size={14} /> Mobile
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
          {Object.entries(DEMOS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setCat(key);
                setInFrameTab('home');
                setInFrameToast('');
              }}
              style={{
                padding: '10px 18px',
                borderRadius: 999,
                border: cat === key ? '1.5px solid var(--pink)' : '1px solid var(--border-dark)',
                background: cat === key ? 'var(--pink)' : '#141418',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.88rem',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Interactive Browser Frame */}
        <div
          style={{
            margin: '0 auto',
            maxWidth: viewMode === 'mobile' ? 390 : '100%',
            transition: 'max-width 0.45s var(--ease-out-expo)',
            borderRadius: 26,
            border: '2px solid rgba(255,255,255,0.16)',
            background: '#111116',
            overflow: 'hidden',
            boxShadow: '0 28px 80px rgba(0,0,0,0.55)',
          }}
        >
          {/* Browser Chrome */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '12px 18px',
              background: '#191920',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ display: 'flex', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF2E8B' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#D8FF00' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#52525B' }} />
            </div>
            <div
              className="font-mono-tag"
              style={{
                fontSize: '0.72rem',
                background: '#0A0A0C',
                padding: '5px 14px',
                borderRadius: 999,
                color: 'var(--ink-muted)',
                textTransform: 'none',
              }}
            >
              https://{demo.domain}
            </div>
            <span className="font-mono-tag" style={{ fontSize: '0.68rem', color: 'var(--chartreuse)' }}>
              DEMO
            </span>
          </div>

          {/* Miniature Interactive Site */}
          <div style={{ padding: viewMode === 'mobile' ? 16 : 28, background: '#0A0A0C' }}>
            {/* In-Frame Navigation */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                paddingBottom: 16,
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <strong className="font-display" style={{ fontSize: '1.5rem', color: demo.accent }}>
                {demo.brand}
              </strong>
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { id: 'home', text: 'Home' },
                  { id: 'listings', text: cat === 'restaurant' ? 'Menu' : cat === 'salons' ? 'Services' : 'Catalogue' },
                  { id: 'contact', text: 'Contact' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInFrameTab(tab.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      border: 'none',
                      background: inFrameTab === tab.id ? demo.accent : '#191920',
                      color: inFrameTab === tab.id ? '#0A0A0C' : '#F7F4EF',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                    }}
                  >
                    {tab.text}
                  </button>
                ))}
              </div>
            </div>

            {inFrameTab === 'home' && (
              <div
                style={{
                  marginTop: 18,
                  display: 'grid',
                  gridTemplateColumns: viewMode === 'mobile' ? '1fr' : '1.1fr 0.9fr',
                  gap: 20,
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: viewMode === 'mobile' ? '2.1rem' : '3rem',
                      margin: '0 0 10px',
                      color: '#F7F4EF',
                    }}
                  >
                    {demo.heroHeading}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', margin: '0 0 16px' }}>
                    {demo.heroSub}
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => setInFrameTab('listings')}
                      style={{
                        padding: '9px 16px',
                        borderRadius: 999,
                        border: 'none',
                        background: demo.accent,
                        color: '#0A0A0C',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                      }}
                    >
                      Explore {cat === 'restaurant' ? 'Menu' : cat === 'salon' ? 'Services' : 'Collection'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInFrameTab('contact')}
                      style={{
                        padding: '9px 16px',
                        borderRadius: 999,
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'transparent',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                      }}
                    >
                      Quick Contact
                    </button>
                  </div>
                </div>
                <div style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '4 / 3' }}>
                  <img
                    src={demo.heroImg}
                    alt={demo.brand}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            )}

            {inFrameTab === 'listings' && (
              <div style={{ marginTop: 18, display: 'grid', gap: 10 }}>
                {demo.items.map((item) => (
                  <div
                    key={item.title}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 14,
                      background: '#141418',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{item.meta}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <strong style={{ color: demo.accent }}>{item.price}</strong>
                      <button
                        type="button"
                        onClick={() => triggerToast(`Demo action triggered for "${item.title}"!`)}
                        style={{
                          padding: '5px 10px',
                          borderRadius: 999,
                          border: 'none',
                          background: '#25D366',
                          color: '#0A0A0C',
                          fontWeight: 800,
                          fontSize: '0.74rem',
                        }}
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {inFrameTab === 'contact' && (
              <div
                style={{
                  marginTop: 18,
                  padding: 20,
                  borderRadius: 16,
                  background: '#141418',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: 6 }}>
                  {demo.contactTitle}
                </div>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', margin: '0 0 14px' }}>
                  {demo.contactNote}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => triggerToast('Simulated WhatsApp click-to-chat opened!')}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      border: 'none',
                      background: '#25D366',
                      color: '#0A0A0C',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                    }}
                  >
                    WhatsApp Action
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerToast('Simulated Google Maps directions opened!')}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'transparent',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                    }}
                  >
                    Google Maps Pin
                  </button>
                </div>
              </div>
            )}

            {inFrameToast && (
              <div
                role="status"
                style={{
                  marginTop: 14,
                  padding: '8px 14px',
                  borderRadius: 10,
                  background: 'rgba(216,255,0,0.16)',
                  color: 'var(--chartreuse)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                ✓ {inFrameToast}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={() => openContact({ source: 'contact_form', businessType: demo.label })}
            className="cta-pill cta-pill--chartreuse"
            data-cursor="LET'S TALK"
          >
            <span className="cta-pill__label">Want a Custom Flagship Like This?</span>
            <span className="cta-pill__badge">
              <ArrowUpRight size={15} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
