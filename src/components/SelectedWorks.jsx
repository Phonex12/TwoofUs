import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { TransitionLink } from '../context/TransitionContext';

gsap.registerPlugin(ScrollTrigger);

const PINK_FILL_PATH =
  'M25.002 153.857C25.002 153.857 151.002 -28.0122 236.002 40.3572C351.002 132.857 -86.2292 534.598 62.5019 617.857C173.257 679.857 466.502 -70.1428 646.002 40.3572C889.446 190.221 -74.3269 862.107 151.002 983.857C337.002 1084.36 526.502 453.148 665.002 551.357C803.502 649.566 415.502 926.187 501.002 983.857C586.502 1041.53 703.002 794.357 703.002 794.357';

const MASK_BRUSH_PATH =
  'M25.007 729.507C25.007 729.507 136.507 1065.7 290.007 969.007C506.711 832.495 -164.765 175.16 89.5069 44.5066C315.057 -71.3883 462.507 559.507 615.507 515.007C768.507 470.507 615.507 25.0068 615.507 25.0068';

export function ProjectCard({ project, index = 0 }) {
  const maskId = `work-brush-mask-${project.slug}-${index}`;
  const pinkPathRef = useRef(null);
  const maskPathRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const pinkEl = pinkPathRef.current;
    const maskEl = maskPathRef.current;
    if (!pinkEl || !maskEl) return undefined;

    const pinkLen = pinkEl.getTotalLength();
    const maskLen = maskEl.getTotalLength();

    gsap.set(pinkEl, {
      strokeDasharray: `${pinkLen} ${pinkLen}`,
      strokeDashoffset: -pinkLen,
      strokeWidth: 0,
    });

    gsap.set(maskEl, {
      strokeDasharray: `${maskLen} ${maskLen}`,
      strokeDashoffset: -maskLen,
      strokeWidth: 0,
    });

    const tl = gsap.timeline({ paused: true });

    // Phase 1: Chunky rounded Hot Pink stroke enters from bottom-right (703, 794) & sweeps across
    tl.to(
      pinkEl,
      {
        strokeWidth: 300,
        duration: 0.12,
        ease: 'power1.out',
      },
      0
    )
      .to(
        pinkEl,
        {
          strokeDashoffset: 0,
          duration: 0.58,
          ease: 'power2.inOut',
        },
        0
      )
      .to(
        pinkEl,
        {
          strokeWidth: 1200,
          duration: 0.36,
          ease: 'power2.out',
        },
        0.34
      )
      // Phase 2: Curved brush mask sweeps across the Hot Pink fill to unveil hover_image
      .to(
        maskEl,
        {
          strokeWidth: 320,
          duration: 0.1,
          ease: 'power1.out',
        },
        0.44
      )
      .to(
        maskEl,
        {
          strokeDashoffset: 0,
          duration: 0.62,
          ease: 'power2.inOut',
        },
        0.44
      )
      .to(
        maskEl,
        {
          strokeWidth: 920,
          duration: 0.36,
          ease: 'power2.out',
        },
        0.78
      );

    tlRef.current = tl;
    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [project.slug]);

  const handleEnter = () => {
    tlRef.current?.timeScale(1).play();
  };

  const handleLeave = () => {
    tlRef.current?.timeScale(1.35).reverse();
  };

  return (
    <div className="work-card-reveal" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <TransitionLink
        to={`/work/${project.slug}`}
        transitionColor={project.accent_color || '#FF2E8B'}
        transitionLabel={project.title}
        className="work-card-link"
        data-cursor="VIEW PROJECT"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={handleEnter}
        onBlur={handleLeave}
        style={{ display: 'block' }}
      >
        <div className="work-card-mask">
          <div className="work-card-img-wrap">
            <img
              src={project.cover_image}
              alt={`${project.title} — ${project.category} case study by 2ofUs`}
              width="600"
              height="750"
              loading="lazy"
              decoding="async"
              className="work-card-img-base"
            />

            {/* Phase 1: Hot Pink (#FF2E8B) Sweeping Brush Stroke Fill from Bottom-Right */}
            <svg
              className="work-pink-stroke-svg"
              viewBox="0 0 728 1020"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <path
                ref={pinkPathRef}
                d={PINK_FILL_PATH}
                stroke="#FF2E8B"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Phase 2: Curved Brush Mask Reveals Hover Image Over the Hot Pink Fill */}
            <svg
              className="work-mask-overlay-svg"
              viewBox="0 0 709 1012"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="-200" y="-200" width="1109" height="1412">
                  <path
                    ref={maskPathRef}
                    d={MASK_BRUSH_PATH}
                    stroke="#FFFFFF"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </mask>
              </defs>
              <image
                href={project.hover_image || project.cover_image}
                x="0"
                y="0"
                width="709"
                height="1012"
                preserveAspectRatio="xMidYMid slice"
                mask={`url(#${maskId})`}
              />
            </svg>

            {/* Sample Concept vs Client Work Badge */}
            <span
              className="font-mono-tag"
              style={{
                position: 'absolute',
                top: 16,
                left: 16,
                zIndex: 4,
                padding: '5px 11px',
                borderRadius: 999,
                background: 'rgba(10,10,12,0.84)',
                color: project.work_type === 'client' ? '#D8FF00' : '#FF2E8B',
                border: '1px solid rgba(255,255,255,0.14)',
                fontSize: '0.68rem',
              }}
            >
              {project.work_type === 'client' ? 'CLIENT WORK' : 'SAMPLE CONCEPT'}
            </span>
          </div>
        </div>

        {/* Bottom Metadata Bar (two26.studio style) */}
        <div
          style={{
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: project.accent_color || 'var(--pink)',
                color: '#0A0A0C',
                display: 'grid',
                placeItems: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: '1.15rem',
                flexShrink: 0,
              }}
            >
              {project.title.slice(0, 2)}
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 'clamp(1.45rem, 4vw, 1.85rem)', color: '#F7F4EF', lineHeight: 0.95 }}>
                {project.title}
              </div>
              <div className="font-mono-tag" style={{ color: 'var(--pink)', fontSize: '0.7rem', marginTop: 4 }}>
                {project.category}
              </div>
            </div>
          </div>

          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'var(--pink)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            <ArrowUpRight size={18} />
          </span>
        </div>
      </TransitionLink>
    </div>
  );
}

export default function SelectedWorks() {
  const { projects, openContact } = useSite();
  const gridRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || projects.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.work-card-reveal').forEach((card) => {
        gsap.from(card, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, gridRef);

    return () => ctx.revert();
  }, [projects.length]);

  const featured = projects.slice(0, 3);

  return (
    <section
      ref={gridRef}
      style={{
        padding: 'clamp(72px, 9vw, 120px) 0',
        background: 'transparent',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 46 }}>
          <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 10 }}>
            Featured Case Studies
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', margin: 0 }}>
            SELECTED <span style={{ color: 'var(--pink)' }}>WORKS</span>
          </h2>
          <p style={{ color: 'var(--ink-muted)', maxWidth: 580, margin: '12px auto 0', fontSize: '0.95rem' }}>
            Explore how 2ofUs transforms local hospitality, salon, retail, and fashion experiences. Sample concepts are clearly labeled.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: 'clamp(24px, 3vw, 40px)',
          }}
        >
          {featured.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>

        {/* two26.studio-inspired Projects End Bridge */}
        <div style={{ textAlign: 'center', marginTop: 'clamp(56px, 7vw, 88px)' }}>
          <p
            className="font-display"
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              color: 'var(--pink)',
              maxWidth: 820,
              margin: '0 auto 24px',
              lineHeight: 0.96,
            }}
          >
            WE COULD KEEP GOING, BUT THERE&apos;S A WHOLE PAGE FOR THAT.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <TransitionLink
              to="/work"
              transitionColor="#D8FF00"
              className="cta-pill cta-pill--chartreuse"
              data-cursor="VIEW PROJECT"
            >
              <span className="cta-pill__label">Explore All Case Studies</span>
              <span className="cta-pill__badge">
                <ArrowUpRight size={15} />
              </span>
            </TransitionLink>
            <button
              type="button"
              onClick={() => openContact({ source: 'contact_form' })}
              className="cta-pill"
              data-cursor="LET'S TALK"
            >
              <span className="cta-pill__label">Start Your Project</span>
              <span className="cta-pill__badge">
                <ArrowUpRight size={15} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
