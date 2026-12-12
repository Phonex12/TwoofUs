import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const BUSINESS_OPTS = [
  'Restaurants & Cafés',
  'Beauty & Hair Salons',
  'Shops & Retail',
  'Clothing & Fashion',
  'Other Local Business',
];

const NEED_GOALS = [
  {
    id: 'no_site',
    label: 'We do not have a website yet (or need a modern rebuild)',
    rec: 'Custom mobile-first website development',
    serviceKey: 'Custom Website',
  },
  {
    id: 'menu_cat',
    label: 'Want customers to view an online menu or product catalogue',
    rec: 'Interactive digital menu / catalogue integration',
    serviceKey: 'Digital Menu / Catalogue',
  },
  {
    id: 'google',
    label: 'Want to appear clearly on Google Search & Maps',
    rec: 'Google Business Profile & local discoverability setup',
    serviceKey: 'Google Business Profile Setup',
  },
  {
    id: 'whatsapp',
    label: 'Want customers to enquire or order easily on WhatsApp',
    rec: 'WhatsApp click-to-chat & prefilled enquiry routing',
    serviceKey: 'WhatsApp Business Integration',
  },
  {
    id: 'booking',
    label: 'Need table reservations or appointment slot requests',
    rec: 'Reservation / appointment request integration',
    serviceKey: 'Appointment / Booking Flow',
  },
  {
    id: 'brand',
    label: 'Want stronger visual branding & cohesive social templates',
    rec: 'Brand identity refresh & social media kit',
    serviceKey: 'Brand Identity & Logo',
  },
];

export default function ServiceRecommendation() {
  const { openContact } = useSite();
  const [bizType, setBizType] = useState('Restaurants & Cafés');
  const [selectedGoals, setSelectedGoals] = useState(['no_site', 'menu_cat', 'google', 'whatsapp']);

  const toggleGoal = (id) => {
    setSelectedGoals((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((g) => g !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const plan = useMemo(() => {
    const chosen = NEED_GOALS.filter((g) => selectedGoals.includes(g.id));
    const prefix =
      bizType === 'Restaurants & Cafés'
        ? 'Restaurant '
        : bizType === 'Beauty & Hair Salons'
        ? 'Salon '
        : bizType === 'Shops & Retail'
        ? 'Retail '
        : bizType === 'Clothing & Fashion'
        ? 'Fashion '
        : '';

    const recommendations = chosen.map((g) =>
      g.id === 'no_site' ? `${prefix}website development` : g.rec
    );
    const services = Array.from(new Set(chosen.map((g) => g.serviceKey)));
    const suggestedTier = chosen.length >= 5 ? 'COMPLETE' : chosen.length >= 3 ? 'GROWTH' : 'STARTER';

    return { recommendations, services, suggestedTier };
  }, [bizType, selectedGoals]);

  return (
    <section
      id="recommender"
      data-cursor="TRY IT"
      style={{
        padding: 'clamp(72px, 9vw, 120px) 0',
        background: 'rgba(20, 20, 24, 0.85)',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--border-dark)',
      }}
    >
      <div className="container">
        <div style={{ marginBottom: 32 }}>
          <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 8 }}>
            Smart Service Recommendation
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', margin: 0 }}>
            WHAT DOES YOUR <span style={{ color: 'var(--chartreuse)' }}>BUSINESS NEED?</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: 28,
            alignItems: 'stretch',
          }}
        >
          {/* Left Inputs */}
          <div
            style={{
              background: '#0A0A0C',
              borderRadius: 26,
              padding: 'clamp(20px, 3vw, 32px)',
              border: '1px solid var(--border-dark)',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: 12 }}>
              1. Pick your business category
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
              {BUSINESS_OPTS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBizType(b)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 999,
                    border: bizType === b ? '1.5px solid var(--chartreuse)' : '1px solid rgba(255,255,255,0.14)',
                    background: bizType === b ? 'var(--chartreuse)' : '#141418',
                    color: bizType === b ? '#0A0A0C' : '#F7F4EF',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                  }}
                >
                  {b}
                </button>
              ))}
            </div>

            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: 12 }}>
              2. Select what matters most right now
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {NEED_GOALS.map((g) => {
                const active = selectedGoals.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => toggleGoal(g.id)}
                    style={{
                      textAlign: 'left',
                      padding: '12px 15px',
                      borderRadius: 14,
                      border: active ? '1.5px solid var(--pink)' : '1px solid rgba(255,255,255,0.1)',
                      background: active ? 'rgba(255,46,139,0.12)' : '#141418',
                      color: '#F7F4EF',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        background: active ? 'var(--pink)' : 'rgba(255,255,255,0.08)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        fontSize: '0.75rem',
                        fontWeight: 900,
                      }}
                    >
                      {active ? '✓' : ''}
                    </span>
                    <span>{g.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Output: Personalized Service Plan */}
          <div
            style={{
              background: '#0A0A0C',
              borderRadius: 26,
              padding: 'clamp(22px, 3vw, 34px)',
              border: '1.5px solid var(--chartreuse)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <span className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
                  <Sparkles size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> Personalized Service Plan
                </span>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'var(--pink)',
                    color: '#fff',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                  }}
                >
                  Suggested Tier: {plan.suggestedTier}
                </span>
              </div>

              <h3 className="font-display" style={{ fontSize: '2.1rem', margin: '12px 0 8px' }}>
                RECOMMENDED FOR {bizType.toUpperCase()}
              </h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', margin: '0 0 18px' }}>
                Based on your selections, here is the focused build scope we recommend to strengthen how customers discover and contact you:
              </p>

              <div style={{ display: 'grid', gap: 10 }}>
                {plan.recommendations.map((rec) => (
                  <div
                    key={rec}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '12px 14px',
                      borderRadius: 14,
                      background: '#141418',
                      border: '1px solid rgba(255,255,255,0.08)',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                    }}
                  >
                    <CheckCircle2 size={17} color="#D8FF00" style={{ flexShrink: 0 }} />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  openContact({
                    source: 'custom_plan',
                    businessType: bizType,
                    services: plan.services,
                    packageInterest: plan.suggestedTier,
                    goals: `Recommended plan (${plan.suggestedTier}): ${plan.recommendations.join(', ')}`,
                  })
                }
                className="cta-pill cta-pill--chartreuse"
                style={{ width: '100%', justifyContent: 'space-between' }}
                data-cursor="LET'S TALK"
              >
                <span className="cta-pill__label">GET MY CUSTOM PLAN</span>
                <span className="cta-pill__badge">
                  <ArrowUpRight size={16} />
                </span>
              </button>
              <p style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginTop: 10, marginBottom: 0 }}>
                Final scope and timeline are tailored after a quick discovery call — no lock-in commitments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
