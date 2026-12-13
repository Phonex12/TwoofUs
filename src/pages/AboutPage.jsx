import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { DEFAULT_SITE_URL, usePageMeta } from '../utils/seo';

gsap.registerPlugin(ScrollTrigger);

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
  const [ruleProgress, setRuleProgress] = useState(35);
  const rulesRef = useRef(null);

  const aboutJsonLd = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : DEFAULT_SITE_URL;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          name: 'About 2ofUs Creative Digital Studio',
          url: `${origin}/about`,
          description:
            'Learn about 2ofUs, an independent creative studio building brand strategy, brand identity, custom websites, and digital experiences for small businesses.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'About Us', item: `${origin}/about` },
          ],
        },
      ],
    };
  }, []);

  usePageMeta({
    title: 'About Us — 2ofUs Independent Brand & Web Design Studio',
    description:
      'Meet 2ofUs: a focused creative digital studio crafting brand strategy, brand identity, custom websites, illustration, motion, and packaging for ambitious small businesses.',
    path: '/about',
    image: '/images/hero-collage.jpg',
    jsonLd: aboutJsonLd,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rulesRef.current) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rulesRef.current,
        start: 'top 65%',
        end: 'bottom 35%',
        onUpdate: (self) => {
          const total = RULES.length;
          const scaled = Math.min(total - 0.0001, Math.max(0, self.progress * total));
          const idx = Math.floor(scaled);
          const pct = Math.min(100, Math.max(12, (scaled - idx) * 100));
          setActiveRule(idx);
          setRuleProgress(pct);
        },
      });
    }, rulesRef);

    return () => ctx.revert();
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 32,
              alignItems: 'center',
            }}
          >
            <div style={{ borderRadius: 26, overflow: 'hidden', border: '2px solid var(--pink)', aspectRatio: '16 / 10' }}>
              <img
                src="/images/hero-collage.jpg"
                alt="2ofUs Creative Digital Studio craft and design workspace"
                width="960"
                height="600"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div>
              <p style={{ fontSize: '1.15rem', lineHeight: 1.65, color: '#E5E2DC', margin: '0 0 18px' }}>
                <strong style={{ color: 'var(--chartreuse)' }}>2ofUs</strong> was created with a simple observation: neighborhood restaurants, independent salons, craft shops, and homegrown fashion labels pour their heart into their craft — yet their digital presence often looks outdated or buried inside generic directories.
              </p>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'var(--ink-muted)', margin: '0 0 24px' }}>
                We bridge experimental studio design with practical small-business realities: WhatsApp-first communication, clear directions, mobile-fast menus, and custom-managed websites.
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

      {/* Studio Rules — One Visible at a Time */}
      <section
        ref={rulesRef}
        style={{
          padding: 'clamp(72px, 9vw, 124px) 0',
          background: 'var(--bg-cream)',
          color: 'var(--ink-dark)',
        }}
      >
        <div className="container">
          <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 8 }}>
            Studio Ethos
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', margin: '0 0 36px' }}>
            THE STUDIO RULES
          </h2>

          <div style={{ borderTop: '1px solid rgba(255, 46, 139, 0.35)' }}>
            {RULES.map((rule, idx) => {
              const active = activeRule === idx;
              return (
                <div
                  key={rule.num}
                  style={{
                    position: 'relative',
                    borderBottom: '1px solid rgba(255, 46, 139, 0.25)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveRule(idx);
                      setRuleProgress(65);
                    }}
                    aria-expanded={active}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '18px 0',
                      border: 'none',
                      background: 'transparent',
                      color: '#0A0A0C',
                      display: 'block',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        color: active ? '#0A0A0C' : 'rgba(10, 10, 12, 0.72)',
                      }}
                    >
                      THE STUDIO RULES {rule.num}
                    </div>

                    <div className={`studio-rule-panel ${active ? 'is-open' : ''}`}>
                      <div className="studio-rule-panel__inner">
                          <div
                            style={{
                              paddingTop: 22,
                              paddingBottom: 14,
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                              gap: 'clamp(16px, 4vw, 48px)',
                              alignItems: 'center',
                            }}
                          >
                          <div
                            className="font-display"
                            style={{
                              fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)',
                              color: 'var(--pink)',
                              lineHeight: 0.92,
                              maxWidth: 480,
                            }}
                          >
                            {rule.title}
                          </div>
                          <p
                            style={{
                              margin: 0,
                              fontSize: '1.02rem',
                              fontWeight: 600,
                              color: '#0A0A0C',
                              lineHeight: 1.55,
                              maxWidth: 460,
                            }}
                          >
                            {rule.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>

                  {active && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: 0,
                        bottom: -1,
                        height: 2,
                        width: `${ruleProgress}%`,
                        background: 'var(--pink)',
                        transition: 'width 0.14s linear',
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Wall */}
      <section style={{ padding: 'clamp(64px, 8vw, 108px) 0', background: 'transparent', width: '100%', overflow: 'hidden' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
            Capabilities
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: '0 0 38px' }}>
            WE&apos;VE GOT <span style={{ color: 'var(--pink)' }}>RANGE</span>
          </h2>
        </div>

        <div
          style={{
            width: '100%',
            padding: '20px clamp(16px, 3vw, 48px) 36px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '18px 20px',
          }}
        >
          {CAPABILITIES.map((cap, idx) => (
            <div
              key={cap}
              className={`capability-float-wrap capability-float-wrap--${idx % 3}`}
              style={{
                animationDelay: `${-((idx * 0.7) % 6).toFixed(2)}s`,
              }}
            >
              <span
                className={`capability-float-pill ${
                  idx % 2 === 0 ? 'capability-float-pill--pink' : 'capability-float-pill--chartreuse'
                }`}
              >
                <svg
                  className="cap-scribble-svg"
                  viewBox="0 0 75 36"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="cap-scribble-path"
                    d="M0 21.5571C0 21.5571 6.56744 2.8501 15.4762 4.44988C25.7691 6.2982 5.66141 21.3471 12.5002 29.1915C22.9246 41.1486 29.3907 -7.93025 42.4603 1.12139C53.3211 8.6432 27.1823 26.7575 37.6982 34.7461C50.754 44.6641 58.0718 -7.92618 67.2619 5.59531C72.4564 13.2381 57.9637 30.3713 67.2619 30.3713C70.8333 30.3713 75 19.753 75 19.753"
                    stroke="currentColor"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="capability-float-pill__label">{cap}</span>
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
