import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useI18n } from '../i18n/I18nContext';

const THINK_BIG_TEXT = 'THINK BIG.';

export default function HeroSection() {
  const { settings, openContact } = useSite();
  const { t } = useI18n();
  const sectionRef = useRef(null);
  const parallaxImgRef = useRef(null);
  const shapeLeftRef = useRef(null);
  const shapeRightRef = useRef(null);
  const badgeFloatRef = useRef(null);
  const thinkBigRef = useRef(null);
  const charRefs = useRef([]);
  const [magnifying, setMagnifying] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger-line', {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: 'power4.out',
        delay: 0.15,
      });

      gsap.from('.hero-stagger-pill', {
        scale: 0.8,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'back.out(1.6)',
        delay: 0.45,
      });

      gsap.from('.hero-stagger-media', {
        y: 36,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        delay: 0.35,
      });

      gsap.from('.hero-stroke-draw', {
        strokeDashoffset: 1300,
        duration: 1.4,
        ease: 'power2.out',
        delay: 0.25,
      });
    }, sectionRef);

    // Subtle desktop cursor parallax
    const isDesktop = window.matchMedia('(min-width: 992px) and (hover: hover)').matches;
    if (!isDesktop) return () => ctx.revert();

    const onMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (parallaxImgRef.current) {
        gsap.to(parallaxImgRef.current, {
          x: nx * 24,
          y: ny * 18,
          rotateY: nx * 5,
          rotateX: -ny * 4,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
      if (shapeLeftRef.current) {
        gsap.to(shapeLeftRef.current, {
          x: -nx * 30,
          y: -ny * 22,
          rotate: nx * 8,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
      if (shapeRightRef.current) {
        gsap.to(shapeRightRef.current, {
          x: nx * 28,
          y: -ny * 26,
          scale: 1 + Math.abs(nx) * 0.06,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
      if (badgeFloatRef.current) {
        gsap.to(badgeFloatRef.current, {
          x: -nx * 16,
          y: ny * 16,
          duration: 0.7,
          ease: 'power2.out',
        });
      }
    };

    const el = sectionRef.current;
    el?.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      el?.removeEventListener('mousemove', onMove);
      ctx.revert();
    };
  }, []);

  const handleThinkBigMove = (e) => {
    setMagnifying(true);
    const radius = 150;
    charRefs.current.forEach((el) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const proximity = Math.max(0, 1 - dist / radius);
      const scale = 1.12 + proximity * 0.34;
      const lift = -(proximity * 10);
      el.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.textShadow =
        proximity > 0.1
          ? `0 0 ${Math.round(16 + proximity * 26)}px rgba(216, 255, 0, ${(0.25 + proximity * 0.55).toFixed(2)})`
          : 'none';
    });
  };

  const handleThinkBigLeave = () => {
    setMagnifying(false);
    charRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
      el.style.textShadow = 'none';
    });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-grain bg-halftone"
      style={{
        position: 'relative',
        minHeight: '100svh',
        backgroundColor: 'transparent',
        paddingTop: 'clamp(96px, 12vw, 132px)',
        paddingBottom: 'clamp(48px, 6vw, 84px)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Organic Background Shapes */}
      <div
        ref={shapeLeftRef}
        className="organic-float-a"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '14%',
          left: '-6%',
          width: 'clamp(220px, 26vw, 420px)',
          height: 'clamp(220px, 26vw, 420px)',
          borderRadius: '44% 56% 62% 38% / 41% 39% 61% 59%',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,46,139,0.28), rgba(255,46,139,0.02) 72%)',
          filter: 'blur(2px)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={shapeRightRef}
        className="organic-float-b"
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '8%',
          right: '-4%',
          width: 'clamp(240px, 28vw, 440px)',
          height: 'clamp(240px, 28vw, 440px)',
          borderRadius: '59% 41% 37% 63% / 48% 58% 42% 52%',
          background: 'radial-gradient(circle at 55% 45%, rgba(216,255,0,0.22), rgba(216,255,0,0.01) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Left & Right Signature Stroke Loops (inspired by two26.studio) */}
      <svg
        viewBox="0 0 229 599"
        fill="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-30px',
          top: '18%',
          width: 'clamp(110px, 12vw, 190px)',
          pointerEvents: 'none',
          opacity: 0.9,
        }}
      >
        <path
          className="hero-stroke-draw"
          d="M15 20 C 190 95, 220 260, 75 315 C -35 355, 165 440, 125 580"
          stroke="#FF2E8B"
          strokeWidth="26"
          strokeLinecap="round"
          strokeDasharray="1300"
          strokeDashoffset="0"
        />
      </svg>

      <svg
        viewBox="0 0 354 487"
        fill="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-24px',
          top: '20%',
          width: 'clamp(130px, 16vw, 240px)',
          pointerEvents: 'none',
          opacity: 0.9,
        }}
      >
        <path
          className="hero-stroke-draw"
          d="M250.687 12.2982C192.69 52.7982 114.69 199.814 245.687 315.798C376.684 431.783 364.19 140.889 235.187 83.2982C153.19 46.6926 54.8365 106.798 30.1893 172.298C-59.5565 410.798 277.687 471.798 277.687 471.798"
          stroke="#D8FF00"
          strokeWidth="24"
          strokeLinecap="round"
          strokeDasharray="1300"
          strokeDashoffset="0"
        />
      </svg>

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        {/* Center Display Typography with Tilted Overlapping Pills */}
        <div style={{ textAlign: 'center', maxWidth: 1120, margin: '0 auto', position: 'relative' }}>
          <div style={{ marginBottom: 14, display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              className="tilted-pill tilted-pill--chartreuse hero-stagger-pill"
              style={{ transform: 'rotate(-4deg)' }}
            >
              <Sparkles size={14} />
              {t.hero.pill1}
            </span>
            <span
              className="tilted-pill tilted-pill--pink hero-stagger-pill"
              style={{ transform: 'rotate(3deg)' }}
            >
              {t.hero.pill2}
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(3.3rem, 9.6vw, 8.2rem)',
              margin: 0,
              color: 'var(--ink-light)',
              letterSpacing: '-0.025em',
            }}
          >
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span className="hero-stagger-line" style={{ display: 'block' }}>
                WE HELP <span style={{ color: 'var(--pink)' }}>SMALL</span>
              </span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span className="hero-stagger-line" style={{ display: 'block' }}>
                BUSINESSES
              </span>
            </span>
            <span style={{ display: 'block', overflow: 'visible', position: 'relative', zIndex: 10 }}>
              <span
                ref={thinkBigRef}
                className="hero-stagger-line think-big-wrap"
                onMouseEnter={handleThinkBigMove}
                onMouseMove={handleThinkBigMove}
                onMouseLeave={handleThinkBigLeave}
                style={{
                  color: 'var(--chartreuse)',
                  transform: magnifying ? 'scale(1.06)' : 'scale(1)',
                }}
              >
                {THINK_BIG_TEXT.split('').map((ch, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      charRefs.current[idx] = el;
                    }}
                    className="think-big-char"
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center' }}>
            <span
              className="tilted-pill tilted-pill--dark hero-stagger-pill"
              style={{ transform: 'rotate(-2.5deg)', borderColor: 'var(--chartreuse)' }}
            >
              {t.hero.pill3}
            </span>
          </div>
        </div>

        {/* Layered Photographic Composition + Story & Action Bar */}
        <div
          style={{
            marginTop: 'clamp(28px, 4vw, 48px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* Layered Visual Frame */}
          <div
            className="hero-stagger-media"
            style={{ position: 'relative', perspective: 1000 }}
          >
            <div
              ref={parallaxImgRef}
              style={{
                position: 'relative',
                borderRadius: 28,
                overflow: 'hidden',
                border: '2px solid rgba(255, 46, 139, 0.45)',
                boxShadow: '0 26px 70px rgba(0, 0, 0, 0.65)',
                background: '#141418',
                aspectRatio: '16 / 10',
              }}
            >
              <img
                src="/images/hero-collage.jpg"
                alt="2ofUs Studio creative craft composition"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="eager"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(10,10,12,0) 45%, rgba(10,10,12,0.82) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 18,
                  bottom: 16,
                  right: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: 10,
                }}
              >
                <span className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
                  2ofUs · Brand & Digital Lab
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'rgba(255,46,139,0.9)',
                    color: '#fff',
                  }}
                >
                  Restaurants · Salons · Retail · Fashion
                </span>
              </div>
            </div>

            {/* Secondary Layered Floating Card */}
            <div
              ref={badgeFloatRef}
              className="hide-mobile"
              style={{
                position: 'absolute',
                top: -18,
                right: -12,
                background: '#0A0A0C',
                border: '1.5px solid var(--chartreuse)',
                borderRadius: 18,
                padding: '12px 16px',
                boxShadow: '0 14px 36px rgba(0,0,0,0.5)',
                maxWidth: 210,
              }}
            >
              <div className="font-mono-tag" style={{ color: 'var(--pink)', fontSize: '0.68rem' }}>
                Built for India
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.86rem', marginTop: 3 }}>
                WhatsApp · Google Maps · Mobile-First
              </div>
            </div>
          </div>

          {/* Right Narrative + Hero CTAs */}
          <div style={{ maxWidth: 520, justifySelf: 'center' }}>
            <p
              style={{
                fontSize: 'clamp(1.02rem, 1.35vw, 1.24rem)',
                color: '#E5E2DC',
                margin: '0 0 24px',
                lineHeight: 1.6,
              }}
            >
              {settings.heroSubtext || t.hero.subtext}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => scrollToSection('demos')}
                className="cta-pill cta-pill--chartreuse"
                data-cursor="TRY IT"
              >
                <span className="cta-pill__label">{t.hero.primaryCta}</span>
                <span className="cta-pill__badge">
                  <ArrowUpRight size={16} />
                </span>
              </button>

              <button
                type="button"
                onClick={() => openContact({ source: 'contact_form' })}
                className="cta-pill"
                data-cursor="LET'S TALK"
              >
                <span className="cta-pill__label">{t.hero.secondaryCta}</span>
                <span className="cta-pill__badge">
                  <ArrowUpRight size={16} />
                </span>
              </button>
            </div>

            {/* Scroll Indicator */}
            <button
              type="button"
              onClick={() => scrollToSection('focus')}
              style={{
                marginTop: 28,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: 'transparent',
                border: 'none',
                color: 'var(--ink-muted)',
                padding: 0,
              }}
            >
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.22)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--chartreuse)',
                }}
              >
                <ArrowDown size={14} />
              </span>
              <span className="font-mono-tag" style={{ fontSize: '0.72rem' }}>
                {t.hero.scrollHint}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
