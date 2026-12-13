import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TransitionContext = createContext(null);

function pickColorForRoute(to, explicitColor) {
  if (explicitColor) return explicitColor;
  if (typeof to === 'string') {
    if (to.startsWith('/work')) return '#D8FF00';
    if (to.startsWith('/about')) return '#FF2E8B';
  }
  return '#FF2E8B';
}

export function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const overlayRef = useRef(null);
  const labelRef = useRef(null);
  const lenisRef = useRef(null);
  const busyRef = useRef(false);
  const tlRef = useRef(null);

  const [overlayState, setOverlayState] = useState({
    active: false,
    color: '#FF2E8B',
    isLightText: true,
    label: '',
  });

  const registerLenis = useCallback((lenisInstance) => {
    lenisRef.current = lenisInstance;
  }, []);

  const navigateWithTransition = useCallback(
    (to, event, options = {}) => {
      if (!to) return;

      const targetPath = typeof to === 'string' ? to.split('#')[0] || '/' : to.pathname || '/';
      const hasHash = typeof to === 'string' && to.includes('#');

      // Already on target page without hash: smoothly scroll to top
      if (location.pathname === targetPath && !hasHash) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 1.4 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;

      // Determine exact origin from the clicked button/link element
      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;
      const el = event?.currentTarget;
      if (el && typeof el.getBoundingClientRect === 'function') {
        const rect = el.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (event && typeof event.clientX === 'number' && typeof event.clientY === 'number') {
        x = event.clientX;
        y = event.clientY;
      }

      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const color = pickColorForRoute(targetPath, options.color);
      const isLightText = color.toUpperCase() !== '#D8FF00';
      const label =
        options.label ||
        (targetPath === '/about'
          ? 'ABOUT 2ofUs'
          : targetPath === '/work'
          ? 'OUR WORK'
          : targetPath.startsWith('/work/')
          ? 'CASE STUDY'
          : '2ofUs STUDIO');

      setOverlayState({
        active: true,
        color,
        isLightText,
        label,
      });

      // Wait one animation frame so overlay DOM is mounted with the new color
      requestAnimationFrame(() => {
        const overlayEl = overlayRef.current;
        const labelEl = labelRef.current;
        if (!overlayEl) {
          navigate(to);
          busyRef.current = false;
          return;
        }

        if (tlRef.current) tlRef.current.kill();

        gsap.set(overlayEl, {
          clipPath: `circle(0px at ${x}px ${y}px)`,
          opacity: 1,
        });
        if (labelEl) {
          gsap.set(labelEl, { opacity: 0, scale: 0.9, y: 12 });
        }

        const tl = gsap.timeline({
          onComplete: () => {
            setOverlayState((prev) => ({ ...prev, active: false }));
            busyRef.current = false;
            ScrollTrigger.refresh();
          },
        });

        tlRef.current = tl;

        // 1. Expand color circle from the clicked button to fill the entire viewport
        tl.to(overlayEl, {
          clipPath: `circle(${Math.ceil(maxRadius)}px at ${x}px ${y}px)`,
          duration: 0.68,
          ease: 'power3.inOut',
        });

        if (labelEl) {
          tl.to(
            labelEl,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.28,
              ease: 'power2.out',
            },
            '-=0.25'
          );
        }

        // 2. Swap route while screen is 100% filled, and reset scroll to top
        tl.add(() => {
          navigate(to);
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
          }
          window.scrollTo(0, 0);
        });

        // Brief hold so new page content mounts cleanly behind the full-screen color
        tl.to({}, { duration: 0.16 });

        if (labelEl) {
          tl.to(labelEl, {
            opacity: 0,
            y: -10,
            duration: 0.22,
            ease: 'power2.in',
          });
        }

        // 3. Dissolve color fill away to reveal the actual page content
        tl.to(
          overlayEl,
          {
            opacity: 0,
            duration: 0.52,
            ease: 'power3.out',
          },
          '-=0.1'
        );
      });
    },
    [location.pathname, navigate]
  );

  return (
    <TransitionContext.Provider value={{ navigateWithTransition, registerLenis, lenisRef }}>
      {children}

      {overlayState.active && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99980,
            backgroundColor: overlayState.color,
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'all',
            willChange: 'clip-path, opacity',
          }}
        >
          <div
            ref={labelRef}
            className="font-display"
            style={{
              fontSize: 'clamp(2.4rem, 6vw, 4.8rem)',
              color: overlayState.isLightText ? '#FFFFFF' : '#0A0A0C',
              letterSpacing: '-0.02em',
              userSelect: 'none',
            }}
          >
            {overlayState.label}
          </div>
        </div>
      )}
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error('usePageTransition must be used inside TransitionProvider');
  return ctx;
}

export function TransitionLink({
  to,
  onClick,
  transitionColor,
  transitionLabel,
  children,
  ...rest
}) {
  const { navigateWithTransition } = usePageTransition();

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigateWithTransition(to, e, {
      color: transitionColor,
      label: transitionLabel,
    });
  };

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
