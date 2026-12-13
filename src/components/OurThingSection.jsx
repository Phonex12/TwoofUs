import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_PATH =
  'M 960 75 C 865 95, 795 145, 755 220 C 725 280, 775 385, 835 350 C 890 318, 830 205, 680 230 C 500 260, 295 375, 360 560 C 405 690, 560 725, 550 910 C 540 1045, 890 1020, 845 1260 C 805 1450, 410 1375, 430 1610 C 445 1765, 760 1755, 705 1970 C 660 2110, 325 1995, 315 2115 C 305 2225, 455 2235, 365 2340 C 300 2415, 215 2465, 145 2495';

const MOBILE_PATH =
  'M 320 40 C 260 120, 120 140, 120 240 C 120 340, 290 380, 280 510 C 270 640, 100 680, 110 810 C 120 940, 290 980, 280 1110 C 270 1240, 100 1280, 110 1410 C 120 1540, 290 1580, 280 1710 C 270 1840, 120 1880, 120 2010 C 120 2090, 80 2130, 50 2160';

function MilestoneIcon({ id }) {
  switch (id) {
    case 'strategy':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="11" fill="#D8FF00" stroke="#0A0A0C" strokeWidth="2.5" />
          <path
            d="M15 33L20 19L33 15L28 28L15 33Z"
            fill="#FF2E8B"
            stroke="#0A0A0C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="2.5" fill="#F8F4EE" />
        </svg>
      );
    case 'identity':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="32"
            height="32"
            rx="7"
            transform="rotate(-8 24 24)"
            fill="#FF2E8B"
            stroke="#0A0A0C"
            strokeWidth="2.5"
          />
          <text
            x="16"
            y="29"
            fill="#D8FF00"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="900"
            fontSize="16"
          >
            B
          </text>
          <text
            x="27"
            y="30"
            fill="#F8F4EE"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="900"
            fontSize="16"
          >
            I
          </text>
        </svg>
      );
    case 'web':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="6" y="10" width="36" height="28" rx="6" fill="#0A0A0C" stroke="#FF2E8B" strokeWidth="2.5" />
          <line x1="6" y1="18" x2="42" y2="18" stroke="#FF2E8B" strokeWidth="2" />
          <circle cx="12" cy="14" r="1.7" fill="#FF2E8B" />
          <circle cx="17" cy="14" r="1.7" fill="#D8FF00" />
          <rect x="11" y="23" width="16" height="9" rx="2.5" fill="#D8FF00" />
          <rect x="30" y="23" width="7" height="9" rx="2.5" fill="#FF2E8B" />
        </svg>
      );
    case 'illustration':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect
            x="7"
            y="9"
            width="34"
            height="30"
            rx="8"
            transform="rotate(5 24 24)"
            fill="#F8F4EE"
            stroke="#0A0A0C"
            strokeWidth="2.5"
          />
          <circle cx="20" cy="22" r="5" fill="#FF2E8B" stroke="#0A0A0C" strokeWidth="2" />
          <path d="M13 33C16 27 28 26 35 33" stroke="#0A0A0C" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="33" cy="17" r="3" fill="#D8FF00" stroke="#0A0A0C" strokeWidth="1.8" />
        </svg>
      );
    case 'motion':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="7" y="14" width="34" height="24" rx="5" fill="#FF2E8B" stroke="#0A0A0C" strokeWidth="2.5" />
          <path d="M7 14L13 8H41L35 14H7Z" fill="#D8FF00" stroke="#0A0A0C" strokeWidth="2.2" />
          <polygon points="21,21 31,26 21,31" fill="#F8F4EE" stroke="#0A0A0C" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'packaging':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 7L40 15.5V32.5L24 41L8 32.5V15.5L24 7Z"
            fill="#D8FF00"
            stroke="#0A0A0C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M8 15.5L24 24L40 15.5M24 24V41" stroke="#0A0A0C" strokeWidth="2.3" />
          <path d="M16 11.2L32 19.8" stroke="#FF2E8B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'art':
    default:
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#0A0A0C" stroke="#FF2E8B" strokeWidth="2.5" />
          <path
            d="M24 11L27.5 20.5L37 24L27.5 27.5L24 37L20.5 27.5L11 24L20.5 20.5L24 11Z"
            fill="#D8FF00"
          />
        </svg>
      );
  }
}

const MILESTONES = [
  {
    id: 'strategy',
    wordLeft: 'BRAND',
    wordRight: 'STRATEGY',
    desc: 'We find the idea, the angle, and the reasons your customers should care.',
    cx: 755,
    cy: 220,
    mobileX: 120,
    mobileY: 240,
    align: 'right',
    tilt: '-2.5deg',
  },
  {
    id: 'identity',
    wordLeft: 'BRAND',
    wordRight: 'IDENTITY',
    desc: 'We give your brand a distinctive look, feel, and personality that feel unmistakably yours.',
    cx: 360,
    cy: 560,
    mobileX: 280,
    mobileY: 510,
    align: 'left',
    tilt: '-2deg',
  },
  {
    id: 'web',
    wordLeft: 'WEB',
    wordRight: 'DESIGN',
    desc: 'We turn your brand into a digital experience that looks great, feels right, and is easy to navigate.',
    cx: 550,
    cy: 910,
    mobileX: 110,
    mobileY: 810,
    align: 'center',
    tilt: '-2.2deg',
  },
  {
    id: 'illustration',
    wordLeft: 'ILLUSTRATION',
    wordRight: '',
    desc: 'We create distinctive illustrations and visual motifs that add character to your brand.',
    cx: 845,
    cy: 1260,
    mobileX: 280,
    mobileY: 1110,
    align: 'right',
    tilt: '-2deg',
  },
  {
    id: 'motion',
    wordLeft: 'MOTION',
    wordRight: 'DESIGN',
    desc: 'We bring brands to life through thoughtful scroll choreography and dynamic movement.',
    cx: 430,
    cy: 1610,
    mobileX: 110,
    mobileY: 1410,
    align: 'left',
    tilt: '2deg',
  },
  {
    id: 'packaging',
    wordLeft: 'PACKAGING',
    wordRight: 'DESIGN',
    desc: 'We craft tactile packaging, menus, and physical touchpoints that stand out in hands and on shelves.',
    cx: 705,
    cy: 1970,
    mobileX: 280,
    mobileY: 1710,
    align: 'right',
    tilt: '-2deg',
  },
  {
    id: 'art',
    wordLeft: 'ART',
    wordRight: 'DIRECTION',
    desc: 'We shape the visual language, photography mood, and typography across every touchpoint.',
    cx: 365,
    cy: 2340,
    mobileX: 120,
    mobileY: 2010,
    align: 'left',
    tilt: '2deg',
  },
];

function findClosestFraction(pathEl, targetX, targetY) {
  const totalLen = pathEl.getTotalLength();
  if (!totalLen) return 0;
  let bestDist = Infinity;
  let bestLen = 0;
  const samples = 240;
  for (let i = 0; i <= samples; i++) {
    const len = (i / samples) * totalLen;
    const pt = pathEl.getPointAtLength(len);
    const dist = (pt.x - targetX) ** 2 + (pt.y - targetY) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      bestLen = len;
    }
  }
  return bestLen / totalLen;
}

export default function OurThingSection() {
  const desktopWrapRef = useRef(null);
  const desktopFillRef = useRef(null);
  const desktopNodeRefs = useRef([]);

  const mobileWrapRef = useRef(null);
  const mobileFillRef = useRef(null);
  const mobileNodeRefs = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setupPathAnimation = (wrapEl, fillEl, nodeRefs, getTargetCoords) => {
      if (!wrapEl || !fillEl) return undefined;

      const totalLen = fillEl.getTotalLength();
      const thresholds = MILESTONES.map((m) => {
        const { x, y } = getTargetCoords(m);
        return Math.max(0.02, findClosestFraction(fillEl, x, y) - 0.025);
      });

      if (reduced) {
        fillEl.style.strokeDasharray = `${totalLen}`;
        fillEl.style.strokeDashoffset = '0';
        nodeRefs.current.forEach((node) => node?.classList.add('is-reached'));
        return undefined;
      }

      gsap.set(fillEl, {
        strokeDasharray: totalLen,
        strokeDashoffset: totalLen,
      });

      const updateNodes = (progress) => {
        nodeRefs.current.forEach((node, idx) => {
          if (!node) return;
          if (progress >= thresholds[idx]) {
            node.classList.add('is-reached');
          } else {
            node.classList.remove('is-reached');
          }
        });
      };

      updateNodes(0);

      const ctx = gsap.context(() => {
        gsap.to(fillEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapEl,
            start: 'top 62%',
            end: 'bottom 82%',
            scrub: 0.45,
            onUpdate: (self) => updateNodes(self.progress),
          },
        });
      }, wrapEl);

      return () => ctx.revert();
    };

    const cleanupDesktop = setupPathAnimation(
      desktopWrapRef.current,
      desktopFillRef.current,
      desktopNodeRefs,
      (m) => ({ x: m.cx, y: m.cy })
    );

    const cleanupMobile = setupPathAnimation(
      mobileWrapRef.current,
      mobileFillRef.current,
      mobileNodeRefs,
      (m) => ({ x: m.mobileX, y: m.mobileY })
    );

    return () => {
      if (cleanupDesktop) cleanupDesktop();
      if (cleanupMobile) cleanupMobile();
    };
  }, []);

  return (
    <section
      id="our-thing"
      aria-label="This Is Our Thing — Creative Capabilities"
      style={{
        background: 'var(--bg-cream)',
        color: 'var(--ink-dark)',
        position: 'relative',
        zIndex: 2,
        paddingTop: 'clamp(64px, 8vw, 110px)',
        paddingBottom: 'clamp(72px, 9vw, 120px)',
        overflow: 'hidden',
      }}
    >
      {/* Top Title Header */}
      <div className="container" style={{ textAlign: 'center', marginBottom: 'clamp(16px, 3vw, 32px)' }}>
        <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 10, fontWeight: 700 }}>
          What We Craft Every Day
        </div>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(3rem, 7vw, 6.2rem)',
            margin: 0,
            color: '#0A0A0C',
            lineHeight: 0.88,
            letterSpacing: '-0.025em',
          }}
        >
          THIS IS OUR
          <br />
          <span style={{ color: 'var(--pink)' }}>THING</span>
        </h2>
      </div>

      {/* DESKTOP / TABLET WINDING PATH (3 Milestones Visible Per Viewport) */}
      <div
        ref={desktopWrapRef}
        className="our-thing-desktop"
        style={{
          position: 'relative',
          width: 'clamp(880px, 84vw, 1180px)',
          maxWidth: '100%',
          margin: '0 auto',
          aspectRatio: '1200 / 2600',
        }}
      >
        <svg
          viewBox="0 0 1200 2600"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            overflow: 'visible',
            pointerEvents: 'none',
          }}
        >
          {/* Dim Unfilled Track */}
          <path
            d={DESKTOP_PATH}
            stroke="rgba(255, 46, 139, 0.22)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Scroll-Filled Hot Pink Path */}
          <path
            ref={desktopFillRef}
            d={DESKTOP_PATH}
            stroke="#FF2E8B"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Start & End Anchor Pins */}
          <circle cx="960" cy="75" r="10" fill="#FF2E8B" stroke="#0A0A0C" strokeWidth="3" />
          <circle cx="145" cy="2495" r="10" fill="#FF2E8B" stroke="#0A0A0C" strokeWidth="3" />
        </svg>

        {MILESTONES.map((m, idx) => {
          const leftPct = (m.cx / 1200) * 100;
          const topPct = (m.cy / 2600) * 100;

          return (
            <div
              key={m.id}
              ref={(el) => {
                desktopNodeRefs.current[idx] = el;
              }}
              className="our-thing-node"
              style={{
                position: 'absolute',
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 3,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                pointerEvents: 'auto',
              }}
            >
              {/* Title + Inline Icon Centered on Curve */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'clamp(10px, 1.3vw, 18px)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  className="font-display our-thing-title"
                  style={{
                    fontSize: 'clamp(2.2rem, 4.3vw, 4.1rem)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {m.wordLeft}
                </span>

                <span className="our-thing-icon" style={{ display: 'inline-flex', flexShrink: 0 }}>
                  <MilestoneIcon id={m.id} />
                </span>

                {m.wordRight && (
                  <span
                    className="font-display our-thing-title"
                    style={{
                      fontSize: 'clamp(2.2rem, 4.3vw, 4.1rem)',
                      lineHeight: 0.9,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {m.wordRight}
                  </span>
                )}
              </div>

              {/* Tilted Pill Description */}
              <div
                className="our-thing-pill"
                style={{
                  marginTop: 8,
                  marginLeft: m.align === 'left' ? 56 : m.align === 'right' ? 92 : 70,
                  maxWidth: 270,
                  padding: '10px 18px',
                  borderRadius: 999,
                  background: '#F8F4EE',
                  border: '1.5px solid #FF2E8B',
                  color: '#0A0A0C',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  lineHeight: 1.35,
                  boxShadow: '0 10px 24px rgba(10, 10, 12, 0.08)',
                  transform: `rotate(${m.tilt})`,
                }}
              >
                {m.desc}
              </div>
            </div>
          );
        })}
      </div>

      {/* MOBILE COMPACT WINDING VIEW */}
      <div
        ref={mobileWrapRef}
        className="our-thing-mobile"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 440,
          margin: '0 auto',
          padding: '0 16px',
          height: 'clamp(1750px, 235svh, 2240px)',
        }}
      >
        <svg
          viewBox="0 0 400 2200"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <path
            d={MOBILE_PATH}
            stroke="rgba(255, 46, 139, 0.22)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            ref={mobileFillRef}
            d={MOBILE_PATH}
            stroke="#FF2E8B"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="320" cy="40" r="8" fill="#FF2E8B" stroke="#0A0A0C" strokeWidth="2.5" />
          <circle cx="50" cy="2160" r="8" fill="#FF2E8B" stroke="#0A0A0C" strokeWidth="2.5" />
        </svg>

        {MILESTONES.map((m, idx) => (
          <div
            key={m.id}
            ref={(el) => {
              mobileNodeRefs.current[idx] = el;
            }}
            className="our-thing-node"
            style={{
              position: 'absolute',
              top: `${(m.mobileY / 2200) * 100}%`,
              left: 16,
              right: 16,
              transform: 'translateY(-50%)',
              zIndex: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: idx % 2 === 0 ? 'flex-end' : 'flex-start',
              textAlign: idx % 2 === 0 ? 'right' : 'left',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'clamp(6px, 2vw, 10px)', maxWidth: '100%' }}>
              <span className="font-display our-thing-title" style={{ fontSize: 'clamp(1.45rem, 6vw, 2.2rem)', lineHeight: 0.92 }}>
                {m.wordLeft}
              </span>
              <span className="our-thing-icon" style={{ display: 'inline-flex', flexShrink: 0 }}>
                <MilestoneIcon id={m.id} />
              </span>
              {m.wordRight && (
                <span className="font-display our-thing-title" style={{ fontSize: 'clamp(1.45rem, 6vw, 2.2rem)', lineHeight: 0.92 }}>
                  {m.wordRight}
                </span>
              )}
            </div>

            <div
              className="our-thing-pill"
              style={{
                marginTop: 8,
                maxWidth: 'min(265px, calc(100% - 12px))',
                padding: '8px 14px',
                borderRadius: 999,
                background: '#F8F4EE',
                border: '1.5px solid #FF2E8B',
                color: '#0A0A0C',
                fontSize: '0.78rem',
                fontWeight: 700,
                lineHeight: 1.35,
                transform: `rotate(${m.tilt})`,
              }}
            >
              {m.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
