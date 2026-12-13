import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useI18n } from '../i18n/I18nContext';
import { TransitionLink, usePageTransition } from '../context/TransitionContext';

const THINK_BIG_TEXT = 'THINK BIG.';

export default function HeroSection() {
  const { settings, openContact } = useSite();
  const { t } = useI18n();
  const { lenisRef } = usePageTransition();
  const sectionRef = useRef(null);
  const parallaxImgRef = useRef(null);
  const shapeLeftRef = useRef(null);
  const shapeRightRef = useRef(null);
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
          x: nx * 20,
          y: ny * 14,
          rotateY: nx * 4,
          rotateX: -ny * 3,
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
    if (!el) return;
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el, { duration: 1.8 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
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
              fontSize: 'clamp(2.55rem, 9.4vw, 8.2rem)',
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
      </div>

      {/* Hero Showcase Video */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          marginTop: 'clamp(24px, 4vw, 44px)',
          padding: 'clamp(4px, 1.5vw, 16px) 0',
        }}
      >
        <div style={{ position: 'relative', zIndex: 2, width: '100%', padding: '0 clamp(12px, 3vw, 48px)' }}>
          <div
            className="hero-stagger-media"
            style={{
              position: 'relative',
              perspective: 1000,
              maxWidth: 'min(1260px, 94vw)',
              margin: '0 auto',
            }}
          >
            <div
              ref={parallaxImgRef}
              style={{
                position: 'relative',
                overflow: 'hidden',
                background: 'transparent',
                WebkitMaskImage:
                  'radial-gradient(ellipse 92% 90% at 50% 50%, #000 62%, rgba(0, 0, 0, 0.7) 82%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 92% 90% at 50% 50%, #000 62%, rgba(0, 0, 0, 0.7) 82%, transparent 100%)',
              }}
            >
              <video
                src="/videos/hero-showcase.mp4"
                poster="/images/hero-collage.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="2ofUs Studio creative craft showcase video"
                style={{
                  width: '100%',
                  minHeight: 'clamp(210px, 50vw, 700px)',
                  maxHeight: '78svh',
                  display: 'block',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>

          {/* Centered Narrative + Hero CTAs Below Video */}
          <div className="container" style={{ maxWidth: 680, margin: 'clamp(24px, 4vw, 38px) auto 0', textAlign: 'center' }}>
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

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
              <TransitionLink
                to="/work"
                transitionColor="#D8FF00"
                className="cta-pill cta-pill--chartreuse"
                data-cursor="VIEW WORK"
              >
                <span className="cta-pill__label">{t.hero.primaryCta}</span>
                <span className="cta-pill__badge">
                  <ArrowUpRight size={16} />
                </span>
              </TransitionLink>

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
            <div style={{ marginTop: 26 }}>
              <button
                type="button"
                onClick={() => scrollToSection('focus')}
                style={{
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
      </div>
    </section>
  );
}
