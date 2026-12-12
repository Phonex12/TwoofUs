import React from 'react';

const SLIDES = [
  { img: '/images/hero-collage.jpg', caption: 'Brand & Digital Lab' },
  { img: '/images/project-restaurant.jpg', caption: 'Hospitality & Digital Menus' },
  { img: '/images/project-salon.jpg', caption: 'Salons & Appointment UX' },
  { img: '/images/project-retail.jpg', caption: 'Boutique Retail Catalogues' },
  { img: '/images/project-fashion.jpg', caption: 'Fashion Lookbooks & Drops' },
];

export default function ShowcaseStrip() {
  const doubled = [...SLIDES, ...SLIDES];

  return (
    <section
      aria-label="Studio Visual Showcase"
      style={{
        padding: '32px 0 54px',
        background: 'transparent',
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden',
      }}
    >
      <div className="marquee-track" style={{ gap: 20, alignItems: 'center' }}>
        {doubled.map((slide, idx) => (
          <div
            key={`${slide.caption}-${idx}`}
            style={{
              width: 'clamp(260px, 28vw, 400px)',
              aspectRatio: idx % 2 === 0 ? '4 / 3' : '4 / 4.3',
              borderRadius: 24,
              overflow: 'hidden',
              position: 'relative',
              flexShrink: 0,
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <img
              src={slide.img}
              alt={slide.caption}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <span
              className="font-mono-tag"
              style={{
                position: 'absolute',
                left: 12,
                bottom: 12,
                background: 'rgba(10,10,12,0.82)',
                color: 'var(--chartreuse)',
                padding: '4px 10px',
                borderRadius: 999,
                fontSize: '0.68rem',
              }}
            >
              {slide.caption}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
