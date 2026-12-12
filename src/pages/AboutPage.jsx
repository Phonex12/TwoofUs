import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const RULES = [
  {
    num: '01',
    title: 'IF IT CAN BE SIMPLE, SIMPLIFY.',
    desc: 'Your customers are busy and browsing on mobile data. Clear navigation beats cluttered animations every single time.',
  },
  {
    num: '02',
    title: 'NO COOKIE-CUTTER TEMPLATES.',
    desc: 'Every neighborhood café, boutique salon, or fashion label has its own vibe. We design visual worlds tailored to your voice.',
  },
  {
    num: '03',
    title: 'BUILT FOR REAL ACTION.',
    desc: 'Pretty websites that hide your phone number or menu fail the business. Every screen guides smoothly to WhatsApp, Maps, or Bookings.',
  },
  {
    num: '04',
    title: 'TRANSPARENT & HONEST.',
    desc: 'No inflated vanity metrics or guaranteed sales promises—just sharp design, clean engineering, and measurable clarity.',
  },
];

const CAPABILITIES = [
  'Brand Strategy',
  'Brand Identity',
  'Logo Design',
  'Restaurant Websites',
  'Digital QR Menus',
  'Salon Booking UX',
  'Retail Catalogues',
  'Fashion Lookbooks',
  'E-Commerce Builds',
  'WhatsApp Business Flows',
  'Google Business Profile',
  'Art Direction',
  'Illustration',
  'SVG Motion Design',
  'Packaging Design',
  'Social Media Kits',
  'Signage & Print',
  'Landing Pages',
  'CMS Dashboards',
  'Local SEO Hygiene',
];

export default function AboutPage() {
  const { openContact } = useSite();
  const [activeRule, setActiveRule] = useState(0);

  useEffect(() => {
    document.title = 'About Us — 2ofUs Creative Digital Studio';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main style={{ background: 'transparent', position: 'relative', zIndex: 2 }}>
      {/* Hero */}
      <section
        className="bg-grain bg-halftone"
        style={{
          paddingTop: 'clamp(112px, 14vw, 156px)',
          paddingBottom: 'clamp(64px, 8vw, 100px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
            <span className="tilted-pill tilted-pill--chartreuse" style={{ transform: 'rotate(-3deg)' }}>
              Independent Studio
            </span>
            <span className="tilted-pill tilted-pill--pink" style={{ transform: 'rotate(2.5deg)' }}>
              Built for Local Ambition
            </span>
          </div>

          <h1 className="font-display" style={{ fontSize: 'clamp(3.2rem, 8vw, 6.8rem)', margin: '0 0 24px', maxWidth: 960 }}>
            SMALL STUDIO, <span style={{ color: 'var(--chartreuse)' }}>BIG BRAND ENERGY.</span>
          </h1>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 32,
              alignItems: 'center',
            }}
          >
            <div style={{ borderRadius: 26, overflow: 'hidden', border: '2px solid var(--pink)', aspectRatio: '16 / 10' }}>
              <img
                src="/images/hero-collage.jpg"
                alt="2ofUs Studio Workspace"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div>
              <p style={{ fontSize: '1.15rem', lineHeight: 1.65, color: '#E5E2DC', margin: '0 0 18px' }}>
                <strong style={{ color: 'var(--chartreuse)' }}>2ofUs</strong> was created with a simple observation: neighborhood restaurants, independent salons, craft shops, and homegrown fashion labels pour their heart into their craft — yet their digital presence often looks outdated or buried inside generic directories.
              </p>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'var(--ink-muted)', margin: '0 0 24px' }}>
                We bridge experimental studio design with practical Indian small-business realities: WhatsApp-first communication, Google Maps clarity, mobile-fast menus, and custom-managed websites.
              </p>
              <button
                type="button"
                onClick={() => openContact({ source: 'contact_form' })}
                className="cta-pill cta-pill--chartreuse"
              >
                <span className="cta-pill__label">Work With 2ofUs</span>
                <span className="cta-pill__badge">
                  <ArrowUpRight size={15} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Office Rules (two26.studio /about inspired) */}
      <section style={{ padding: 'clamp(64px, 8vw, 108px) 0', background: 'var(--bg-cream)', color: 'var(--ink-dark)' }}>
        <div className="container">
          <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 8 }}>
            Studio Ethos
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', margin: '0 0 28px' }}>
            THE STUDIO RULES
          </h2>

          <div style={{ display: 'grid', gap: 14 }}>
            {RULES.map((rule, idx) => {
              const active = activeRule === idx;
              return (
                <button
                  key={rule.num}
                  type="button"
                  onClick={() => setActiveRule(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '22px 24px',
                    borderRadius: 22,
                    border: active ? '2px solid #0A0A0C' : '1px solid rgba(10,10,12,0.14)',
                    background: active ? '#FFFFFF' : '#EFE9E0',
                    color: '#0A0A0C',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: 16,
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 4 }}>
                      Rule {rule.num}
                    </div>
                    <div className="font-display" style={{ fontSize: '2rem', color: active ? 'var(--pink)' : '#0A0A0C' }}>
                      {rule.title}
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.96rem', color: '#3F3F46', lineHeight: 1.55 }}>
                    {rule.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Wall */}
      <section style={{ padding: 'clamp(64px, 8vw, 108px) 0', background: 'transparent' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
            Capabilities
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: '0 0 32px' }}>
            WE&apos;VE GOT <span style={{ color: 'var(--pink)' }}>RANGE</span>
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, maxWidth: 960, margin: '0 auto 36px' }}>
            {CAPABILITIES.map((cap, idx) => (
              <span
                key={cap}
                style={{
                  padding: '10px 20px',
                  borderRadius: 999,
                  border: `1.5px solid ${idx % 2 === 0 ? 'var(--pink)' : 'var(--chartreuse)'}`,
                  color: idx % 2 === 0 ? '#F7F4EF' : 'var(--chartreuse)',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                }}
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
