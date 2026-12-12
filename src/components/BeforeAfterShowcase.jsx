import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

const COMPARISONS = [
  {
    id: 'restaurant',
    label: 'Restaurant Website',
    beforeTitle: 'Basic / Generic Restaurant Page',
    beforePoints: [
      '12MB unformatted PDF menu that fails on mobile data',
      'Zero brand personality or dish photography hierarchy',
      'No direct WhatsApp table reservation or map link',
    ],
    afterTitle: '2ofUs Designed Restaurant Flagship',
    afterBrand: 'MASALA & CO. (DEMO)',
    afterTagline: 'Filterable Live Menu · 2-Tap Table Booking · Google Maps Synced',
    afterHighlight: '₹380 · Smoked Ghee Roast Tacos + Direct WhatsApp Order',
    afterBg: '/images/project-restaurant.jpg',
  },
  {
    id: 'salon',
    label: 'Salon Listing vs Website',
    beforeTitle: 'Generic Directory Listing',
    beforePoints: [
      'Cluttered text directory mixed with competitor ads',
      'No service menu pricing — constant Instagram DM queries',
      'Outdated phone number & missing stylist showcase',
    ],
    afterTitle: '2ofUs Branded Salon Website',
    afterBrand: 'BLOOM & SHEAR (DEMO)',
    afterTagline: 'Clear Treatment Menu · Instant Slot Picker · Editorial Lookbook',
    afterHighlight: 'Balayage, Cuts & Scalp Rituals · Book Sat 4:30 PM',
    afterBg: '/images/project-salon.jpg',
  },
  {
    id: 'catalogue',
    label: 'Product Catalogue',
    beforeTitle: 'Unorganized WhatsApp / PDF List',
    beforePoints: [
      'Random forwarded photos with missing prices or stock status',
      'Customers must screenshot & ask "price please?" for every item',
      'No category filtering or brand credibility',
    ],
    afterTitle: '2ofUs Polished Digital Catalogue',
    afterBrand: 'KALA CRAFT MARKET (DEMO)',
    afterTagline: 'Category Filters · Clean INR Pricing · One-Tap SKU WhatsApp',
    afterHighlight: 'Terracotta Pour-Over Set · ₹2,400 · Enquire with SKU',
    afterBg: '/images/project-retail.jpg',
  },
  {
    id: 'identity',
    label: 'Shop Brand Identity',
    beforeTitle: 'Basic Generic Shop Identity',
    beforePoints: [
      'Inconsistent fonts across signage, packaging & Instagram',
      'Looks identical to every other store on the street',
      'Zero memorable brand story or visual signature',
    ],
    afterTitle: '2ofUs Complete Digital Brand Identity',
    afterBrand: 'VASTRA ATELIER (DEMO)',
    afterTagline: 'Custom Typography · High-Contrast Palette · Unified Web & Print',
    afterHighlight: 'Drop 04 Lookbook · Distinct Visual Language',
    afterBg: '/images/project-fashion.jpg',
  },
];

export default function BeforeAfterShowcase() {
  const [activeId, setActiveId] = useState('restaurant');
  const [sliderPct, setSliderPct] = useState(52);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);

  const item = COMPARISONS.find((c) => c.id === activeId) || COMPARISONS[0];

  const updateFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section
      style={{
        padding: 'clamp(72px, 9vw, 120px) 0',
        background: 'var(--bg-cream)',
        color: 'var(--ink-dark)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 28,
          }}
        >
          <div>
            <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 8 }}>
              Illustrative Demo Examples
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: 0 }}>
              SEE THE DIGITAL DIFFERENCE.
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {COMPARISONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveId(c.id);
                  setSliderPct(52);
                }}
                style={{
                  padding: '9px 15px',
                  borderRadius: 999,
                  border: activeId === c.id ? '1.5px solid #0A0A0C' : '1px solid rgba(10,10,12,0.18)',
                  background: activeId === c.id ? '#0A0A0C' : 'transparent',
                  color: activeId === c.id ? '#D8FF00' : '#0A0A0C',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Draggable Comparison Frame */}
        <div
          ref={trackRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          style={{
            position: 'relative',
            borderRadius: 28,
            overflow: 'hidden',
            minHeight: 430,
            border: '2px solid #0A0A0C',
            boxShadow: '0 24px 60px rgba(10,10,12,0.16)',
            userSelect: 'none',
            touchAction: 'pan-y',
            cursor: 'ew-resize',
          }}
        >
          {/* AFTER Layer (Full Base) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: '#0A0A0C',
              color: '#F7F4EF',
              display: 'grid',
              gridTemplateColumns: '1fr',
              alignItems: 'center',
              padding: 'clamp(24px, 5vw, 56px)',
            }}
          >
            <img
              src={item.afterBg}
              alt={`${item.afterTitle} demo`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.42,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(10,10,12,0.88) 0%, rgba(10,10,12,0.45) 100%)',
              }}
            />
            <div style={{ position: 'relative', zIndex: 2, maxWidth: 560, marginLeft: 'auto', textAlign: 'right' }}>
              <span
                className="font-mono-tag"
                style={{
                  background: 'var(--chartreuse)',
                  color: '#0A0A0C',
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontWeight: 700,
                }}
              >
                AFTER · 2ofUs EXAMPLE
              </span>
              <h3 className="font-display" style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)', margin: '14px 0 8px', color: '#FFFFFF' }}>
                {item.afterBrand}
              </h3>
              <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--chartreuse)', margin: '0 0 12px' }}>
                {item.afterTagline}
              </p>
              <div
                style={{
                  display: 'inline-block',
                  padding: '10px 16px',
                  borderRadius: 14,
                  background: 'rgba(255, 46, 139, 0.92)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                }}
              >
                {item.afterHighlight}
              </div>
            </div>
          </div>

          {/* BEFORE Layer (Clipped Left) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
              background: '#E5E2DC',
              color: '#3F3F46',
              display: 'flex',
              alignItems: 'center',
              padding: 'clamp(24px, 5vw, 56px)',
            }}
          >
            <div style={{ maxWidth: 460 }}>
              <span
                className="font-mono-tag"
                style={{
                  background: '#D4D4D8',
                  color: '#27272A',
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontWeight: 700,
                }}
              >
                BEFORE · TYPICAL EXAMPLE
              </span>
              <h3 style={{ fontSize: 'clamp(1.45rem, 2.8vw, 2.2rem)', fontWeight: 800, margin: '14px 0 12px', color: '#18181B' }}>
                {item.beforeTitle}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, fontSize: '0.96rem' }}>
                {item.beforePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider Handle */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${sliderPct}%`,
              width: 3,
              background: 'var(--pink)',
              transform: 'translateX(-50%)',
              zIndex: 5,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: 'var(--chartreuse)',
                border: '2px solid #0A0A0C',
                color: '#0A0A0C',
                display: 'grid',
                placeItems: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
              }}
            >
              <MoveHorizontal size={20} />
            </div>
          </div>
        </div>

        {/* Accessible Range Fallback */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-dark-muted)', fontWeight: 600 }}>
            Drag the divider or slide to compare Before vs. After (Illustrative Concept Examples)
          </span>
          <input
            type="range"
            min={8}
            max={92}
            value={Math.round(sliderPct)}
            onChange={(e) => setSliderPct(Number(e.target.value))}
            aria-label="Before and after comparison slider"
            style={{ width: 200, accentColor: '#FF2E8B' }}
          />
        </div>
      </div>
    </section>
  );
}
