import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useI18n } from '../i18n/I18nContext';
import { TransitionLink } from '../context/TransitionContext';

export default function Footer() {
  const { settings, openContact, buildWhatsAppUrl } = useSite();
  const { t } = useI18n();
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wordmarkEl = wordmarkRef.current;
    if (reduced || !wordmarkEl) return undefined;

    let targetStretch = 0;
    let currentStretch = 0;
    let touchLastY = null;
    let rafId = 0;

    const isAtBottom = () =>
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 12;

    const onWheel = (e) => {
      if (e.deltaY > 0 && isAtBottom()) {
        targetStretch = Math.min(1, targetStretch + Math.min(0.22, e.deltaY / 380));
      } else if (e.deltaY < 0) {
        targetStretch = 0;
      }
    };

    const onTouchStart = (e) => {
      touchLastY = e.touches?.[0]?.clientY ?? null;
    };

    const onTouchMove = (e) => {
      if (touchLastY === null || !e.touches?.[0]) return;
      const y = e.touches[0].clientY;
      const dy = touchLastY - y;
      touchLastY = y;
      if (dy > 0 && isAtBottom()) {
        targetStretch = Math.min(1, targetStretch + Math.min(0.22, dy / 140));
      }
    };

    const onTouchEnd = () => {
      touchLastY = null;
      targetStretch = 0;
    };

    const tick = () => {
      // Immediately decay target as soon as wheel/touch input pauses
      targetStretch *= 0.85;
      if (targetStretch < 0.002) targetStretch = 0;

      currentStretch += (targetStretch - currentStretch) * 0.16;
      if (Math.abs(currentStretch) < 0.001 && targetStretch === 0) {
        currentStretch = 0;
      }

      const scaleY = 1 + currentStretch * 0.24;
      const scaleX = 1 - currentStretch * 0.03;
      wordmarkEl.style.transform = `scale3d(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)}, 1)`;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        background: 'var(--pink)',
        color: 'var(--ink-dark)',
        overflow: 'hidden',
        paddingTop: 'clamp(56px, 8vw, 96px)',
        paddingBottom: 0,
      }}
    >
      {/* Subtle Background Stroke Watermark (two26.studio signature) */}
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M-40 160 C 200 -40, 320 420, 620 200 C 860 20, 960 440, 1260 180"
          stroke="#0A0A0C"
          strokeWidth="44"
          strokeLinecap="round"
        />
      </svg>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 40,
            alignItems: 'start',
          }}
        >
          {/* Left Column */}
          <div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                margin: 0,
                color: '#FFFFFF',
                maxWidth: 520,
              }}
            >
              {settings.footerHeadline || t.footer.headline}
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
              <button
                type="button"
                onClick={() => openContact({ source: 'contact_form' })}
                className="cta-pill cta-pill--chartreuse"
                data-cursor="LET'S TALK"
              >
                <span className="cta-pill__label">{t.nav.letsTalk}</span>
                <span className="cta-pill__badge">
                  <ArrowUpRight size={15} />
                </span>
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 18px',
                  borderRadius: 999,
                  background: '#0A0A0C',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                <MessageCircle size={16} color="#D8FF00" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div style={{ marginTop: 32, display: 'grid', gap: 10 }}>
              <a
                href={`mailto:${settings.email}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: '#0A0A0C',
                }}
              >
                <Mail size={17} />
                <span>{settings.email}</span>
              </a>

              <a
                href={`tel:${(settings.phoneDisplay || '').replace(/[^0-9+]/g, '')}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: '#0A0A0C',
                }}
              >
                <Phone size={17} />
                <span>{settings.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Columns */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 28,
            }}
          >
            <div>
              <div
                className="font-mono-tag"
                style={{ color: 'rgba(10,10,12,0.7)', marginBottom: 14, fontWeight: 700 }}
              >
                Main Menu
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontWeight: 700, fontSize: '1.1rem' }}>
                <TransitionLink to="/" transitionColor="#FF2E8B">
                  Home
                </TransitionLink>
                <TransitionLink to="/work" transitionColor="#D8FF00">
                  Work
                </TransitionLink>
                <TransitionLink to="/about" transitionColor="#FF2E8B">
                  About us
                </TransitionLink>
              </div>
            </div>

            <div>
              <div
                className="font-mono-tag"
                style={{ color: 'rgba(10,10,12,0.7)', marginBottom: 14, fontWeight: 700 }}
              >
                Connect
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontWeight: 700, fontSize: '1.1rem' }}>
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram ↗
                </a>
                <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  WhatsApp ↗
                </a>
              </div>
              <p style={{ marginTop: 22, fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.45 }}>
                {t.footer.subtext}
                <br />
                {t.footer.cities}
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 40,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: '0.82rem',
            fontWeight: 700,
          }}
        >
          <span>© {new Date().getFullYear()} 2ofUs Creative Digital Studio</span>
          <span>2ofUs — SMALL BUSINESSES. BIG DIGITAL PRESENCE.</span>
        </div>
      </div>

      {/* Edge-to-Edge Giant Brand Wordmark (two26.studio signature footer) */}
      <div
        ref={wordmarkRef}
        style={{
          marginTop: 12,
          paddingTop: 32,
          lineHeight: 0,
          userSelect: 'none',
          transformOrigin: 'center bottom',
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1400 260" width="100%" preserveAspectRatio="xMidYMax meet" style={{ overflow: 'visible' }}>
          <text
            x="50%"
            y="235"
            textAnchor="middle"
            fill="#0A0A0C"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="900"
            fontSize="290"
            letterSpacing="-8"
          >
            2ofUS
          </text>
        </svg>
      </div>
    </footer>
  );
}
