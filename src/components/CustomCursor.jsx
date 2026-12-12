import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const target = e.target?.closest?.('[data-cursor]');
      if (target) {
        setLabel(target.getAttribute('data-cursor') || '');
        setActive(true);
      } else {
        const interactive = e.target?.closest?.('a, button, [role="button"]');
        setLabel('');
        setActive(Boolean(interactive));
      }
    };

    const onLeave = () => {
      mouseX = -120;
      mouseY = -120;
      setLabel('');
      setActive(false);
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 99998,
        pointerEvents: 'none',
        padding: hasLabel ? '7px 14px' : '0',
        width: hasLabel ? 'auto' : active ? 34 : 16,
        height: hasLabel ? 'auto' : active ? 34 : 16,
        borderRadius: 999,
        backgroundColor: hasLabel
          ? '#D8FF00'
          : active
          ? 'rgba(255, 46, 139, 0.25)'
          : '#FF2E8B',
        border: hasLabel
          ? '1.5px solid #0A0A0C'
          : active
          ? '1.5px solid #FF2E8B'
          : 'none',
        color: '#0A0A0C',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.72rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        whiteSpace: 'nowrap',
        boxShadow: hasLabel ? '0 10px 25px rgba(0,0,0,0.35)' : 'none',
        transition: 'width 0.22s ease, height 0.22s ease, background-color 0.2s ease, padding 0.2s ease',
      }}
    >
      {label}
    </div>
  );
}
