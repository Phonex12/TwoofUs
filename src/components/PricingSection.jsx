import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useI18n } from '../i18n/I18nContext';

const FEATURE_ROWS = [
  { key: 'websiteDevelopment', label: 'Website development' },
  { key: 'pageCount', label: 'Number of website pages' },
  { key: 'branding', label: 'Branding' },
  { key: 'socialMediaSetup', label: 'Social media setup' },
  { key: 'gbpAssistance', label: 'Google Business Profile assistance' },
  { key: 'digitalCatalogue', label: 'Digital menu / catalogue' },
  { key: 'bookingEnquiry', label: 'Booking or enquiry integrations' },
  { key: 'ongoingSupport', label: 'Ongoing support' },
];

function formatINR(amount) {
  if (amount === null || amount === undefined || amount === '') return 'Custom Quote';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function PricingSection() {
  const { packages, openContact } = useSite();
  const { t } = useI18n();

  return (
    <section
      id="pricing"
      style={{
        padding: 'clamp(72px, 9vw, 120px) 0',
        background: 'transparent',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--border-dark)',
      }}
    >
      <div className="container">
        <div style={{ marginBottom: 38 }}>
          <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
            {t.pricing.eyebrow}
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.6rem)', margin: 0 }}>
            {t.pricing.title}
          </h2>
          <p style={{ color: 'var(--ink-muted)', maxWidth: 640, marginTop: 10 }}>
            Transparent deliverables tailored to your stage of growth. Pricing is displayed in INR when configured by our team or scoped accurately via a quick brief.
          </p>
        </div>

        {/* 3 Tier Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 22,
            marginBottom: 40,
          }}
        >
          {packages.map((pkg) => {
            const popular = Boolean(pkg.is_popular);
            return (
              <div
                key={pkg.id || pkg.slug}
                style={{
                  borderRadius: 26,
                  padding: 28,
                  background: popular ? '#16161c' : '#111116',
                  border: popular ? '2px solid var(--chartreuse)' : '1px solid var(--border-dark)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 22,
                  position: 'relative',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <h3
                      className="font-display"
                      style={{
                        fontSize: '2.2rem',
                        margin: 0,
                        color: popular ? 'var(--chartreuse)' : '#FFFFFF',
                      }}
                    >
                      {pkg.name}
                    </h3>
                    {popular && (
                      <span
                        className="font-mono-tag"
                        style={{
                          background: 'var(--pink)',
                          color: '#fff',
                          padding: '4px 10px',
                          borderRadius: 999,
                          fontSize: '0.68rem',
                        }}
                      >
                        MOST CHOSEN
                      </span>
                    )}
                  </div>

                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', margin: '8px 0 18px' }}>
                    {pkg.tagline}
                  </p>

                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.4rem',
                      color: pkg.price_inr ? '#FFFFFF' : 'var(--pink)',
                      marginBottom: 18,
                    }}
                  >
                    {formatINR(pkg.price_inr)}
                  </div>

                  <div style={{ display: 'grid', gap: 10 }}>
                    {FEATURE_ROWS.map((row) => (
                      <div
                        key={row.key}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                          fontSize: '0.86rem',
                          color: '#E5E2DC',
                        }}
                      >
                        <Check size={15} color={popular ? '#D8FF00' : '#FF2E8B'} style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>
                          <strong style={{ color: '#fff' }}>{row.label}:</strong>{' '}
                          <span style={{ color: 'var(--ink-muted)' }}>{pkg.features?.[row.key] || 'Included'}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openContact({
                      source: 'quote_request',
                      packageInterest: pkg.name,
                      goals: `Requesting a custom quote for the ${pkg.name} package.`,
                    })
                  }
                  className={`cta-pill ${popular ? 'cta-pill--chartreuse' : ''}`}
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  data-cursor="LET'S TALK"
                >
                  <span className="cta-pill__label">{t.pricing.quoteCta}</span>
                  <span className="cta-pill__badge">
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Full Feature Comparison Matrix */}
        <div
          style={{
            overflowX: 'auto',
            borderRadius: 22,
            border: '1px solid var(--border-dark)',
            background: '#111116',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-dark)', background: '#16161c' }}>
                <th style={{ textAlign: 'left', padding: '16px 20px', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Comparison Category
                </th>
                {packages.map((pkg) => (
                  <th
                    key={pkg.slug}
                    style={{
                      textAlign: 'left',
                      padding: '16px 20px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem',
                      color: pkg.is_popular ? 'var(--chartreuse)' : '#fff',
                    }}
                  >
                    {pkg.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURE_ROWS.map((row) => (
                <tr key={row.key} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <td style={{ padding: '14px 20px', fontWeight: 700, fontSize: '0.88rem' }}>{row.label}</td>
                  {packages.map((pkg) => (
                    <td
                      key={`${pkg.slug}-${row.key}`}
                      style={{ padding: '14px 20px', fontSize: '0.85rem', color: 'var(--ink-muted)' }}
                    >
                      {pkg.features?.[row.key] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
