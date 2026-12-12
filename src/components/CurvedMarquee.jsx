import React, { useEffect, useRef } from 'react';

export default function CurvedMarquee() {
  const tpRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let offset = -1200;
    let rafId = 0;

    const tick = () => {
      offset += 1.35;
      if (offset > 0) offset = -1420;
      if (tpRef.current) {
        tpRef.current.setAttribute('startOffset', `${offset}`);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const unit = 'SMALL BUSINESSES • BIG DIGITAL PRESENCE • 2ofUs STUDIO • ';
  const repeated = unit.repeat(6);

  return (
    <div
      style={{
        position: 'relative',
        marginTop: '-34px',
        marginBottom: '-24px',
        zIndex: 4,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMidYMid meet"
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
      >
        <defs>
          <path
            id="twoofus-marquee-curve"
            d="M-60 205 C 260 95, 560 72, 840 70 C 1100 68, 1290 88, 1520 120 L 5000 420"
            fill="none"
          />
        </defs>

        <path
          d="M-60 205 C 260 95, 560 72, 840 70 C 1100 68, 1290 88, 1520 120"
          stroke="#FF2E8B"
          strokeWidth="92"
          strokeLinecap="round"
          fill="none"
        />

        <text
          fill="#0A0A0C"
          fontFamily="Barlow Condensed, sans-serif"
          fontSize="50"
          fontWeight="900"
          letterSpacing="2"
          dominantBaseline="central"
        >
          <textPath ref={tpRef} href="#twoofus-marquee-curve" startOffset="-800">
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
