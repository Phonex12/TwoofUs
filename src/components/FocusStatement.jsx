import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FOCUS_STATEMENT =
  "We believe creative work needs focus. That's why we keep our team tight and our involvement high, so every project gets our full attention. We build brands from scratch or make them better.";

const OVERLAY_PILLS = [
  {
    text: 'Professional overthinkers',
    variant: 'tilted-pill--pink',
    cls: 'focus-pill-overlay--0',
    progressAt: 0.28,
  },
  {
    text: 'Obsessed with local craft',
    variant: 'tilted-pill--chartreuse',
    cls: 'focus-pill-overlay--1',
    progressAt: 0.56,
  },
  {
    text: 'Allergic to generic templates',
    variant: 'tilted-pill--dark',
    cls: 'focus-pill-overlay--2',
    progressAt: 0.82,
  },
];

export default function FocusStatement() {
  const containerRef = useRef(null);
  const statement = FOCUS_STATEMENT;

  const chars = statement.split('');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 78%',
          end: 'center 42%',
          scrub: 1.1,
        },
      });

      tl.fromTo(
        '.focus-char',
        { color: 'rgba(247, 244, 239, 0.22)' },
        {
          color: '#F7F4EF',
          stagger: 0.03,
          ease: 'none',
        },
        0
      );

      const total = tl.duration();
      gsap.utils.toArray('.focus-pill-overlay').forEach((pillEl, idx) => {
        const at = total * (OVERLAY_PILLS[idx]?.progressAt ?? 0.5);
        tl.fromTo(
          pillEl,
          { scale: 0.55, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: total * 0.14,
            ease: 'back.out(1.9)',
          },
          at
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [statement]);

  return (
    <section
      id="focus"
      ref={containerRef}
      style={{
        padding: 'clamp(72px, 10vw, 130px) 0',
        background: 'transparent',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container" style={{ maxWidth: 1140, textAlign: 'center', position: 'relative' }}>
        <div
          className="font-mono-tag"
          style={{ color: 'var(--chartreuse)', marginBottom: 22 }}
        >
          A BIT ABOUT 2ofUs
        </div>

        <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
          <p
            aria-label={statement}
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: 'clamp(1.45rem, 4.1vw, 3.55rem)',
              lineHeight: 1.24,
              letterSpacing: '-0.025em',
              margin: 0,
              position: 'relative',
              zIndex: 1,
            }}
          >
            {chars.map((ch, idx) => (
              <span key={idx} className="focus-char" aria-hidden="true">
                {ch}
              </span>
            ))}
          </p>

          {OVERLAY_PILLS.map((pill) => (
            <span
              key={pill.text}
              className={`tilted-pill ${pill.variant} focus-pill-overlay ${pill.cls}`}
              style={{
                position: 'absolute',
                zIndex: 4,
                pointerEvents: 'none',
                fontSize: 'clamp(0.72rem, 1.05vw, 0.92rem)',
                boxShadow: '0 14px 32px rgba(0, 0, 0, 0.45)',
              }}
            >
              {pill.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
