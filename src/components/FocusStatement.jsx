import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSite } from '../context/SiteContext';

gsap.registerPlugin(ScrollTrigger);

export default function FocusStatement() {
  const { settings } = useSite();
  const containerRef = useRef(null);
  const statement =
    settings.focusStatement ||
    'We believe local businesses deserve the same craft, strategy, and visual audacity as global brands. No templates. No bloat. Just work that turns walk-by traffic into loyal regulars.';

  const chars = statement.split('');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.focus-char',
        { color: 'rgba(247, 244, 239, 0.22)' },
        {
          color: '#F7F4EF',
          stagger: 0.025,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      );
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

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: 'clamp(1.85rem, 4vw, 3.55rem)',
            lineHeight: 1.22,
            letterSpacing: '-0.025em',
            margin: 0,
          }}
        >
          {chars.map((ch, idx) => (
            <span key={idx} className="focus-char">
              {ch}
            </span>
          ))}
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginTop: 32,
          }}
        >
          <span className="tilted-pill tilted-pill--pink" style={{ transform: 'rotate(-4deg)' }}>
            Professional overthinkers
          </span>
          <span className="tilted-pill tilted-pill--chartreuse" style={{ transform: 'rotate(2.5deg)' }}>
            Obsessed with local craft
          </span>
          <span className="tilted-pill tilted-pill--dark" style={{ transform: 'rotate(-2deg)' }}>
            Allergic to generic templates
          </span>
        </div>
      </div>
    </section>
  );
}
