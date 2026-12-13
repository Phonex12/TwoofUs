import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n/I18nContext';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Understand the business, your customers, local competition, and real day-to-day requirements.',
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'Plan the brand positioning, content hierarchy, WhatsApp/Google touchpoints, and digital experience.',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Create bespoke visuals, typography, interactive menus or catalogues, and conversion-ready user flows.',
  },
  {
    num: '04',
    title: 'Development',
    desc: 'Build, animate, and rigorously test the mobile-first website, forms, and local integrations.',
  },
  {
    num: '05',
    title: 'Launch',
    desc: 'Publish the approved website cleanly with domain, SSL, analytics hygiene, and Google Profile alignment.',
  },
  {
    num: '06',
    title: 'Support',
    desc: 'Provide agreed maintenance, CMS updates, seasonal refreshes, and future feature improvements.',
  },
];

export default function ProcessTimeline() {
  const { t } = useI18n();
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.process-step-card', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-step-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const progressPct = ((activeIdx + 1) / STEPS.length) * 100;

  return (
    <section
      id="process"
      ref={sectionRef}
      style={{
        padding: 'clamp(72px, 9vw, 120px) 0',
        background: 'rgba(20, 20, 24, 0.85)',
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
            gap: 16,
            marginBottom: 34,
          }}
        >
          <div>
            <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
              {t.process.eyebrow}
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: 0 }}>
              {t.process.title}
            </h2>
          </div>

          <span className="font-mono-tag" style={{ color: 'var(--pink)' }}>
            Stage {STEPS[activeIdx].num} of 06 — {STEPS[activeIdx].title}
          </span>
        </div>

        {/* Moving Progress Bar */}
        <div
          style={{
            height: 8,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.08)',
            marginBottom: 28,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--pink), var(--chartreuse))',
              borderRadius: 999,
              transition: 'width 0.45s var(--ease-out-expo)',
            }}
          />
        </div>

        {/* Interactive 6-Step Grid */}
        <div
          className="process-step-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 14,
          }}
        >
          {STEPS.map((st, idx) => {
            const active = idx === activeIdx;
            const passed = idx <= activeIdx;
            return (
              <button
                key={st.num}
                type="button"
                className="process-step-card"
                onClick={() => setActiveIdx(idx)}
                style={{
                  textAlign: 'left',
                  padding: '20px 18px',
                  borderRadius: 20,
                  background: active ? '#0A0A0C' : '#141418',
                  border: active
                    ? '1.5px solid var(--chartreuse)'
                    : passed
                    ? '1px solid rgba(255, 46, 139, 0.45)'
                    : '1px solid rgba(255,255,255,0.08)',
                  color: '#F7F4EF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  transition: 'all 0.28s var(--ease-out-expo)',
                  transform: active ? 'translateY(-4px)' : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="font-mono-tag"
                    style={{
                      color: active ? '#0A0A0C' : passed ? 'var(--chartreuse)' : 'var(--ink-muted)',
                      background: active ? 'var(--chartreuse)' : 'rgba(255,255,255,0.06)',
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontWeight: 700,
                    }}
                  >
                    {st.num}
                  </span>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: passed ? 'var(--pink)' : 'rgba(255,255,255,0.16)',
                    }}
                  />
                </div>
                <div className="font-display" style={{ fontSize: '1.75rem', marginTop: 4 }}>
                  {st.title}
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                  {st.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
