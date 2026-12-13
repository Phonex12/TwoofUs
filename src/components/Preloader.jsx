import React, { useEffect, useState } from 'react';

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadySeen = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('2ofus_intro_seen') === '1';
    if (reduced || alreadySeen) {
      setDone(true);
      setRemoved(true);
      return undefined;
    }

    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('2ofus_intro_seen', '1');
    }

    const t1 = setTimeout(() => setDone(true), 450);
    const t2 = setTimeout(() => setRemoved(true), 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`preloader-overlay ${done ? 'is-done' : ''}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Subtle Background Stroke Ribbon */}
      <svg
        viewBox="0 0 1200 400"
        fill="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.16,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M-60 280 C 200 60, 480 390, 740 160 C 940 -20, 1080 280, 1280 110"
          stroke="#FF2E8B"
          strokeWidth="36"
          strokeLinecap="round"
          className="preloader-stroke-anim"
        />
      </svg>

      {/* Center Drawn 2ofUs Mark */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <svg
          width="260"
          height="92"
          viewBox="0 0 260 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 30C18 16 34 10 46 18C60 27 42 52 18 72H56"
            stroke="#FF2E8B"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="preloader-stroke-anim"
          />
          <circle
            cx="84"
            cy="52"
            r="19"
            stroke="#D8FF00"
            strokeWidth="8"
            className="preloader-stroke-anim"
          />
          <path
            d="M120 72V26C120 15 129 12 138 15M110 42H134"
            stroke="#FF2E8B"
            strokeWidth="8"
            strokeLinecap="round"
            className="preloader-stroke-anim"
          />
          <path
            d="M154 20V54C154 66 164 73 176 73C188 73 196 66 196 54V20"
            stroke="#F7F4EF"
            strokeWidth="8"
            strokeLinecap="round"
            className="preloader-stroke-anim"
          />
          <path
            d="M242 36C238 29 224 29 218 36C212 43 220 49 231 52C242 55 247 63 239 70C231 76 216 74 212 66"
            stroke="#D8FF00"
            strokeWidth="8"
            strokeLinecap="round"
            className="preloader-stroke-anim"
          />
        </svg>
        <div
          className="font-mono-tag"
          style={{ color: 'var(--chartreuse)', marginTop: 10, letterSpacing: '0.18em' }}
        >
          SMALL BUSINESSES · BIG PRESENCE
        </div>
      </div>
    </div>
  );
}
