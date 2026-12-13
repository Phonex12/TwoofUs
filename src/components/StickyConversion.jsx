import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { usePageTransition } from '../context/TransitionContext';

export default function StickyConversion() {
  const { openContact, buildWhatsAppUrl } = useSite();
  const { lenisRef } = usePageTransition();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, { duration: 1.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        right: 'clamp(14px, 2vw, 24px)',
        bottom: 'clamp(14px, 2vw, 24px)',
        zIndex: 850,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 10,
        pointerEvents: 'none',
      }}
    >
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          style={{
            pointerEvents: 'auto',
            width: 42,
            height: 42,
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(10,10,12,0.88)',
            backdropFilter: 'blur(10px)',
            color: 'var(--chartreuse)',
            display: 'grid',
            placeItems: 'center',
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
          }}
        >
          <ArrowUp size={18} />
        </button>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, pointerEvents: 'auto' }}>
        <button
          type="button"
          onClick={() => openContact({ source: 'contact_form' })}
          data-cursor="LET'S TALK"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 16px',
            borderRadius: 999,
            background: '#0A0A0C',
            color: '#F7F4EF',
            border: '1.5px solid #D8FF00',
            fontWeight: 800,
            fontSize: '0.8rem',
            letterSpacing: '0.04em',
            boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
          }}
        >
          <span>LET&apos;S TALK</span>
          <ArrowUpRight size={15} color="#D8FF00" />
        </button>

        <a
          href={buildWhatsAppUrl(
            'Hi 2ofUs! I visited your website and would like to discuss a digital project for my business.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with 2ofUs on WhatsApp"
          title="Chat on WhatsApp"
          data-cursor="WHATSAPP"
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: '#25D366',
            color: '#0A0A0C',
            display: 'grid',
            placeItems: 'center',
            border: '2px solid #0A0A0C',
            boxShadow: '0 12px 30px rgba(37, 211, 102, 0.35)',
          }}
        >
          <MessageCircle size={24} strokeWidth={2.4} />
        </a>
      </div>
    </div>
  );
}
