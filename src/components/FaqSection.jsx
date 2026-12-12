import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';

export default function FaqSection() {
  const { faqs } = useSite();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      style={{
        padding: 'clamp(72px, 9vw, 120px) 0',
        background: 'var(--bg-cream)',
        color: 'var(--ink-dark)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(30px, 5vw, 60px)',
          alignItems: 'start',
        }}
      >
        {/* Left Header + Playful Studio Mascot SVG (two26.studio inspiration) */}
        <div style={{ position: 'sticky', top: 100 }}>
          <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 8 }}>
            Frequently Asked Questions
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)', margin: '0 0 24px', color: '#0A0A0C' }}
          >
            THINGS YOU MIGHT ASK
          </h2>

          {/* Playful Illustrated Studio Cat + Chartreuse Arrow */}
          <svg
            viewBox="0 0 420 260"
            fill="none"
            style={{ width: '100%', maxWidth: 360, height: 'auto', display: 'block' }}
            aria-hidden="true"
          >
            {/* Sleeping Cat Silhouette */}
            <path
              d="M78 188 C 52 162, 62 108, 102 98 C 118 94, 122 68, 134 54 C 142 66, 154 78, 174 78 C 194 78, 206 66, 214 54 C 226 68, 230 94, 246 98 C 296 108, 314 156, 286 196 C 266 224, 114 226, 78 188 Z"
              fill="#FFFFFF"
              stroke="#0A0A0C"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Closed happy eyes & whiskers */}
            <path d="M148 112 Q 158 104 166 112" stroke="#0A0A0C" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M188 112 Q 198 104 206 112" stroke="#0A0A0C" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M172 122 Q 177 128 182 122" stroke="#0A0A0C" strokeWidth="3" strokeLinecap="round" />
            {/* Zzz */}
            <text x="234" y="64" fill="#FF2E8B" fontFamily="Barlow Condensed" fontWeight="900" fontSize="26">
              ZZZ
            </text>
            {/* Pointer Arrow */}
            <path
              d="M276 74 L 222 146 M 222 146 L 228 122 M 222 146 L 246 142"
              stroke="#FF2E8B"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="328" cy="186" r="24" fill="#D8FF00" stroke="#0A0A0C" strokeWidth="3.5" />
            <text x="328" y="193" textAnchor="middle" fill="#0A0A0C" fontFamily="Barlow Condensed" fontWeight="900" fontSize="20">
              2ofUs
            </text>
          </svg>
        </div>

        {/* Right Chat-Bubble Pill Accordion */}
        <div style={{ display: 'grid', gap: 12 }}>
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.id || idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: isOpen ? '82%' : '100%',
                    textAlign: 'left',
                    padding: '16px 22px',
                    borderRadius: 999,
                    border: isOpen ? '1.5px solid var(--pink)' : '1px solid rgba(10,10,12,0.12)',
                    background: isOpen ? '#FFFFFF' : '#EFE9E0',
                    color: '#0A0A0C',
                    fontWeight: 700,
                    fontSize: '0.98rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    transition: 'width 0.35s var(--ease-out-expo), background-color 0.25s ease',
                  }}
                >
                  <span>{item.question}</span>
                  <span style={{ color: 'var(--pink)', fontWeight: 900, fontSize: '1.2rem' }}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'flex-end',
                      gap: 12,
                      width: '100%',
                    }}
                  >
                    <div
                      style={{
                        maxWidth: 460,
                        padding: '18px 22px',
                        borderRadius: '22px 22px 6px 22px',
                        background: '#0A0A0C',
                        color: '#F7F4EF',
                        fontSize: '0.92rem',
                        lineHeight: 1.6,
                        boxShadow: '0 14px 32px rgba(10,10,12,0.14)',
                      }}
                    >
                      {item.answer}
                    </div>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: 'var(--pink)',
                        color: '#fff',
                        display: 'grid',
                        placeItems: 'center',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 900,
                        fontSize: '1rem',
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    >
                      2U
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
