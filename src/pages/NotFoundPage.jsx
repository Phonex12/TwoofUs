import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TransitionLink } from '../context/TransitionContext';
import { usePageMeta } from '../utils/seo';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — 2ofUs Creative Digital Studio',
    description: 'The requested page could not be found on 2ofUs.',
    path: '/404',
    noindex: true,
  });

  return (
    <main
      style={{
        minHeight: '85svh',
        display: 'grid',
        placeItems: 'center',
        padding: '120px 24px 80px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 560 }}>
        <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 12 }}>
          404 · Page Not Found
        </div>
        <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', margin: '0 0 16px' }}>
          WRONG <span style={{ color: 'var(--pink)' }}>TURN</span>
        </h1>
        <p style={{ color: 'var(--ink-muted)', fontSize: '1.02rem', lineHeight: 1.6, margin: '0 0 28px' }}>
          The page you are looking for does not exist or may have moved. Explore our home page, selected work, or studio story below.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <TransitionLink to="/" transitionColor="#FF2E8B" className="cta-pill cta-pill--chartreuse">
            <span className="cta-pill__label">Back to Home</span>
            <span className="cta-pill__badge">
              <ArrowUpRight size={15} />
            </span>
          </TransitionLink>
          <TransitionLink to="/work" transitionColor="#D8FF00" className="cta-pill">
            <span className="cta-pill__label">View Our Work</span>
            <span className="cta-pill__badge">
              <ArrowUpRight size={15} />
            </span>
          </TransitionLink>
        </div>
      </div>
    </main>
  );
}
