import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useI18n } from '../i18n/I18nContext';
import { TransitionLink } from '../context/TransitionContext';

function ScribbleNavLink({ to, children, active, onClick, transitionColor }) {
  return (
    <TransitionLink
      to={to}
      onClick={onClick}
      transitionColor={transitionColor}
      className={`nav-scribble-link ${active ? 'is-active' : ''}`}
      data-cursor="EXPLORE"
    >
      <svg
        className="scribble-svg"
        viewBox="0 0 75 36"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="scribble-path"
          d="M0 21.5571C0 21.5571 6.56744 2.8501 15.4762 4.44988C25.7691 6.2982 5.66141 21.3471 12.5002 29.1915C22.9246 41.1486 29.3907 -7.93025 42.4603 1.12139C53.3211 8.6432 27.1823 26.7575 37.6982 34.7461C50.754 44.6641 58.0718 -7.92618 67.2619 5.59531C72.4564 13.2381 57.9637 30.3713 67.2619 30.3713C70.8333 30.3713 75 19.753 75 19.753"
          stroke="currentColor"
          strokeLinecap="round"
        />
      </svg>
      <span>{children}</span>
    </TransitionLink>
  );
}

function BrandWordmark() {
  return (
    <svg
      width="86"
      height="26"
      viewBox="0 0 98 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="2ofUs Studio"
    >
      <text
        x="2"
        y="26"
        fill="#FF2E8B"
        fontFamily="Barlow Condensed, sans-serif"
        fontWeight="900"
        fontSize="30"
        letterSpacing="-1"
      >
        2
      </text>
      <text
        x="20"
        y="26"
        fill="#F7F4EF"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-1"
      >
        of
      </text>
      <text
        x="45"
        y="26"
        fill="#D8FF00"
        fontFamily="Barlow Condensed, sans-serif"
        fontWeight="900"
        fontSize="30"
        letterSpacing="-1"
      >
        US
      </text>
      <circle cx="88" cy="17" r="4" fill="#FF2E8B" />
    </svg>
  );
}

export default function Navbar() {
  const location = useLocation();
  const { settings, openContact } = useSite();
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const isCaseStudy = location.pathname.startsWith('/work/') && location.pathname.length > 6;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setScrollPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 900,
          padding: '14px clamp(14px, 2.5vw, 32px)',
          pointerEvents: 'none',
        }}
      >
        <nav
          aria-label="Primary Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            pointerEvents: 'auto',
          }}
        >
          {/* Left Side */}
          {isCaseStudy ? (
            <TransitionLink
              to="/work"
              transitionColor="#D8FF00"
              className="nav-scribble-link"
              style={{ gap: 8, background: 'rgba(10,10,12,0.82)' }}
            >
              <ArrowLeft size={15} />
              <span>{t.nav.backToWork}</span>
            </TransitionLink>
          ) : (
            <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ScribbleNavLink
                to="/work"
                transitionColor="#D8FF00"
                active={location.pathname === '/work'}
              >
                {t.nav.work}
              </ScribbleNavLink>
              <ScribbleNavLink
                to="/about"
                transitionColor="#FF2E8B"
                active={location.pathname === '/about'}
              >
                {t.nav.about}
              </ScribbleNavLink>
            </div>
          )}

          {/* Center Brand Logo */}
          {!isCaseStudy && (
            <TransitionLink
              to="/"
              transitionColor="#FF2E8B"
              aria-label="2ofUs Home"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(10,10,12,0.72)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <BrandWordmark />
            </TransitionLink>
          )}

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div
              className="hide-mobile hide-compact-desktop"
              style={{
                fontSize: '0.72rem',
                lineHeight: 1.25,
                textAlign: 'right',
                color: 'var(--ink-muted)',
                background: 'rgba(10,10,12,0.72)',
                backdropFilter: 'blur(10px)',
                padding: '6px 12px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.08)',
                whiteSpace: 'nowrap',
              }}
            >
              <div style={{ color: 'var(--ink-light)', fontWeight: 600 }}>2ofUs Studio</div>
              <div>{settings.studioHours}</div>
            </div>

            <button
              type="button"
              onClick={() => openContact({ source: 'contact_form' })}
              className="cta-pill hide-mobile"
              data-cursor="LET'S TALK"
              data-magnetic
            >
              <span className="cta-pill__label">{t.nav.letsTalk}</span>
              <span className="cta-pill__badge">
                <ArrowUpRight size={15} />
              </span>
            </button>

            {/* Mobile Hamburger Toggle (two26.studio style square pink-bordered button) */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="show-mobile-only"
              style={{
                width: 42,
                height: 42,
                borderRadius: 8,
                border: '2px solid var(--pink)',
                background: 'var(--bg-jet)',
                color: 'var(--chartreuse)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 890,
            background: 'rgba(10, 10, 12, 0.96)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-end',
            padding: '80px 28px 40px',
            gap: 14,
          }}
        >
          <TransitionLink
            to="/"
            transitionColor="#FF2E8B"
            onClick={() => setMobileOpen(false)}
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 8vw, 2.6rem)', color: 'var(--ink-light)' }}
          >
            Home
          </TransitionLink>
          <TransitionLink
            to="/work"
            transitionColor="#D8FF00"
            onClick={() => setMobileOpen(false)}
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 8vw, 2.6rem)', color: 'var(--ink-light)' }}
          >
            {t.nav.work}
          </TransitionLink>
          <TransitionLink
            to="/about"
            transitionColor="#FF2E8B"
            onClick={() => setMobileOpen(false)}
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 8vw, 2.6rem)', color: 'var(--ink-light)' }}
          >
            {t.nav.about}
          </TransitionLink>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openContact({ source: 'contact_form' });
            }}
            className="cta-pill cta-pill--chartreuse"
            style={{ marginTop: 14 }}
          >
            <span className="cta-pill__label">{t.nav.letsTalk}</span>
            <span className="cta-pill__badge">
              <ArrowUpRight size={16} />
            </span>
          </button>
        </div>
      )}
    </>
  );
}
