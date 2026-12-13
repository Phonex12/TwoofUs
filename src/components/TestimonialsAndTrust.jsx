import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { TransitionLink } from '../context/TransitionContext';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    title: 'Personalized solutions',
    desc: 'Every website, menu, or identity is crafted around how your actual customers discover and buy from you.',
  },
  {
    title: 'Modern design',
    desc: 'Editorial typography, tactile motion, and mobile-first craft that elevate small businesses above generic competitors.',
  },
  {
    title: 'Business-focused development',
    desc: 'Built for real-world Indian mobile networks, WhatsApp enquiries, Google visibility, and fast load speeds.',
  },
  {
    title: 'Easy-to-use digital experiences',
    desc: 'Your customers find prices, menus, and directions effortlessly without pinching PDFs or waiting on DMs.',
  },
  {
    title: 'Clear communication',
    desc: 'Direct studio collaboration with transparent milestones, honest scope advice, and zero agency jargon.',
  },
  {
    title: 'Scalable digital solutions',
    desc: 'Start lean with a focused flagship site and expand into full catalogues, CMS updates, or e-commerce as you grow.',
  },
];

export default function TestimonialsAndTrust() {
  const { testimonials, settings, buildWhatsAppUrl } = useSite();
  const [activeCard, setActiveCard] = useState(0);
  const [poppingIdx, setPoppingIdx] = useState(null);
  const popTimerRef = useRef(null);
  const pillarsRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.pillar-reveal-card', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: pillarsRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, pillarsRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (popTimerRef.current) clearTimeout(popTimerRef.current);
    };
  }, []);

  const count = testimonials.length;
  const triggerPop = (nextIdx) => {
    setActiveCard(nextIdx);
    setPoppingIdx(null);
    requestAnimationFrame(() => {
      setPoppingIdx(nextIdx);
      if (popTimerRef.current) clearTimeout(popTimerRef.current);
      popTimerRef.current = setTimeout(() => setPoppingIdx(null), 650);
    });
  };

  const nextCard = () => triggerPop((activeCard + 1) % Math.max(1, count));
  const prevCard = () => triggerPop((activeCard - 1 + Math.max(1, count)) % Math.max(1, count));

  const stackTransforms = [
    { x: 0, y: 0, rot: 0, scale: 1 },
    { x: -6, y: 6, rot: -2.8, scale: 0.985 },
    { x: 8, y: -10, rot: 3.6, scale: 0.975 },
    { x: -8, y: -16, rot: -4.8, scale: 0.965 },
  ];

  return (
    <>
      {/* Stacked Testimonials Deck */}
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
          <div style={{ textAlign: 'center', marginBottom: 38 }}>
            <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 8 }}>
              Studio Case Walkthroughs
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: 0 }}>
              CRAFTED FOR REAL IMPACT
            </h2>
          </div>

          {count > 0 && (
            <div
              style={{
                background: 'var(--pink)',
                borderRadius: 32,
                padding: 'clamp(42px, 6vw, 72px) clamp(16px, 4vw, 40px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div className="testimonial-deck" style={{ minHeight: 'clamp(320px, 52vw, 390px)' }}>
                {testimonials.map((t, idx) => {
                  const offset = (idx - activeCard + count) % count;
                  const zIndex = count - offset;
                  const pose = stackTransforms[offset % stackTransforms.length];
                  const isTop = offset === 0;
                  const isPopping = isTop && poppingIdx === idx;

                  return (
                    <article
                      key={t.id || idx}
                      onClick={isTop ? nextCard : undefined}
                      data-cursor={isTop ? 'NEXT' : undefined}
                      title={isTop ? 'Click to view next review' : undefined}
                      className={`testimonial-deck-card ${isPopping ? 'is-popping' : ''}`}
                      style={{
                        zIndex,
                        width: '100%',
                        maxWidth: 780,
                        background: '#FAF7F2',
                        color: '#0A0A0C',
                        borderRadius: 20,
                        padding: 'clamp(24px, 3.8vw, 38px)',
                        border: '1.5px solid #FF2E8B',
                        boxShadow: isTop
                          ? '0 24px 60px rgba(10,10,12,0.24)'
                          : '0 10px 28px rgba(10,10,12,0.12)',
                        transform: `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.rot}deg) scale(${pose.scale})`,
                        opacity: offset > 3 ? 0 : 1,
                        pointerEvents: isTop ? 'auto' : 'none',
                        cursor: isTop ? 'pointer' : 'default',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                        <span
                          className="font-mono-tag"
                          style={{
                            padding: '4px 10px',
                            borderRadius: 999,
                            background: t.is_sample ? '#0A0A0C' : '#D8FF00',
                            color: t.is_sample ? '#D8FF00' : '#0A0A0C',
                            fontSize: '0.68rem',
                          }}
                        >
                          {t.is_sample ? 'SAMPLE STUDIO ILLUSTRATION' : 'VERIFIED CLIENT'} · {t.business_category}
                        </span>
                        {t.project_slug && (
                          <TransitionLink
                            to={`/work/${t.project_slug}`}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              color: 'var(--pink)',
                            }}
                          >
                            <span>View {t.project_name}</span>
                            <ArrowUpRight size={14} />
                          </TransitionLink>
                        )}
                      </div>

                      <h3 style={{ fontSize: 'clamp(1.25rem, 2.3vw, 1.7rem)', fontWeight: 800, color: 'var(--pink)', margin: '0 0 18px', lineHeight: 1.25, textAlign: 'center' }}>
                        {t.headline}
                      </h3>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: t.project_screenshot_url ? 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' : '1fr',
                          gap: 20,
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <p style={{ margin: '0 0 16px', color: '#27272A', fontSize: '0.98rem', lineHeight: 1.62 }}>
                            “{t.quote}”
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            {t.photo_url ? (
                              <img
                                src={t.photo_url}
                                alt={t.author_name}
                                width="48"
                                height="48"
                                loading="lazy"
                                decoding="async"
                                style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #FF2E8B' }}
                              />
                            ) : (
                              <div
                                style={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: '50%',
                                  background: '#FF2E8B',
                                  color: '#FAF7F2',
                                  display: 'grid',
                                  placeItems: 'center',
                                  fontFamily: 'var(--font-display)',
                                  fontWeight: 900,
                                  fontSize: '1.1rem',
                                  flexShrink: 0,
                                }}
                              >
                                {(t.author_name || '2U').slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div>
                              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--pink)' }}>{t.author_name}</div>
                              <div style={{ fontSize: '0.8rem', color: '#52525B' }}>{t.author_role}</div>
                            </div>
                          </div>
                        </div>

                        {t.project_screenshot_url && (
                          <div style={{ borderRadius: 14, overflow: 'hidden', aspectRatio: '16 / 10', border: '1px solid rgba(255,46,139,0.25)' }}>
                            <img
                              src={t.project_screenshot_url}
                              alt={`${t.project_name} preview — 2ofUs Studio`}
                              width="640"
                              height="400"
                              loading="lazy"
                              decoding="async"
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Deck Controls */}
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, marginTop: 26 }}>
                <button
                  type="button"
                  onClick={prevCard}
                  aria-label="Previous card"
                  style={deckBtnStyle}
                >
                  <ArrowLeft size={18} />
                </button>
                <span className="font-mono-tag" style={{ color: '#0A0A0C', fontWeight: 700 }}>
                  0{activeCard + 1} / 0{count}
                </span>
                <button
                  type="button"
                  onClick={nextCard}
                  aria-label="Next card"
                  style={deckBtnStyle}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Optional Verified Customer Logo Strip (only shown when enabled in Admin CMS with genuine logos) */}
          {settings.showVerifiedLogos && Array.isArray(settings.verifiedLogos) && settings.verifiedLogos.length > 0 && (
            <div style={{ marginTop: 36, textAlign: 'center' }}>
              <div className="font-mono-tag" style={{ color: '#52525B', marginBottom: 14 }}>
                Trusted By Local Businesses
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 28, alignItems: 'center' }}>
                {settings.verifiedLogos.map((logo, idx) => (
                  <img
                    key={idx}
                    src={logo.url}
                    alt={logo.name || 'Partner brand'}
                    style={{ height: 34, objectFit: 'contain' }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* WHY BUSINESSES CHOOSE 2ofUs */}
      <section
        ref={pillarsRef}
        style={{
          padding: 'clamp(72px, 9vw, 120px) 0',
          background: 'transparent',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div className="container">
          <div style={{ marginBottom: 38 }}>
            <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
              Studio Principles
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: 0 }}>
              WHY BUSINESSES CHOOSE <span style={{ color: 'var(--pink)' }}>2ofUs.</span>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
              gap: 18,
            }}
          >
            {PILLARS.map((p, i) => (
              <div
                key={p.title}
                className="pillar-reveal-card"
                style={{
                  padding: 24,
                  borderRadius: 22,
                  background: '#141418',
                  border: '1px solid var(--border-dark)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="font-mono-tag" style={{ color: i % 2 === 0 ? 'var(--chartreuse)' : 'var(--pink)' }}>
                    0{i + 1}
                  </span>
                  <CheckCircle2 size={18} color={i % 2 === 0 ? '#D8FF00' : '#FF2E8B'} />
                </div>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          {/* India-First Local Business Integration Bar */}
          <div
            style={{
              marginTop: 32,
              padding: '22px 26px',
              borderRadius: 24,
              background: 'linear-gradient(135deg, rgba(255,46,139,0.16), rgba(216,255,0,0.12))',
              border: '1px solid rgba(255,255,255,0.16)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 18,
            }}
          >
            <div>
              <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 4 }}>
                <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Local Business Ready (India)
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.12rem' }}>
                Built with WhatsApp Click-to-Chat, Click-to-Call &amp; Google Maps Directions out of the box.
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                style={localChipStyle}
              >
                <MessageCircle size={15} color="#25D366" /> WhatsApp Chat
              </a>
              <a
                href={`tel:${(settings.phoneDisplay || '').replace(/[^0-9+]/g, '')}`}
                style={localChipStyle}
              >
                <Phone size={15} color="#D8FF00" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const deckBtnStyle = {
  width: 44,
  height: 44,
  borderRadius: '50%',
  border: '1.5px solid #0A0A0C',
  background: '#FFFFFF',
  color: '#0A0A0C',
  display: 'grid',
  placeItems: 'center',
};

const localChipStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 7,
  padding: '9px 15px',
  borderRadius: 999,
  background: '#0A0A0C',
  color: '#F7F4EF',
  fontWeight: 700,
  fontSize: '0.84rem',
  border: '1px solid rgba(255,255,255,0.16)',
};
