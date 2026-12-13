import React from 'react';

const SLIDES = [
  { type: 'video', src: '/videos/marquee-1.mp4', caption: 'Brand & Digital Lab' },
  { type: 'image', src: '/images/project-restaurant.jpg', caption: 'Hospitality & Digital Menus' },
  { type: 'video', src: '/videos/marquee-2.mp4', caption: 'Studio Motion & Craft' },
  { type: 'image', src: '/images/marquee-brand.avif', caption: 'Boutique Identity & Design' },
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
        {doubled.map((slide, idx) => {
          const isDuplicate = idx >= SLIDES.length;
          return (
            <div
              key={`${slide.caption}-${idx}`}
              aria-hidden={isDuplicate ? 'true' : undefined}
              style={{
                width: 'clamp(210px, 56vw, 340px)',
                aspectRatio: '4 / 5',
                borderRadius: 24,
                overflow: 'hidden',
                position: 'relative',
                flexShrink: 0,
                border: '1px solid rgba(255,255,255,0.1)',
                background: '#141418',
              }}
            >
              {slide.type === 'video' ? (
                <video
                  src={slide.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={isDuplicate ? undefined : slide.caption}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <img
                  src={slide.src}
                  alt={isDuplicate ? '' : `${slide.caption} — 2ofUs Studio`}
                  width="340"
                  height="425"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}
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
          );
        })}
      </div>
    </section>
  );
}
