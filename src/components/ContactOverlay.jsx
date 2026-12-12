import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { INDIAN_CITIES } from '../i18n/translations';

const BUSINESS_TYPES = [
  'Restaurants & Cafés',
  'Beauty & Hair Salons',
  'Shops & Retail',
  'Clothing & Fashion',
  'Health & Wellness',
  'Other Local Business',
];

const SERVICE_OPTIONS = [
  'Custom Website',
  'Digital Menu / Catalogue',
  'Brand Identity & Logo',
  'Appointment / Booking Flow',
  'WhatsApp Business Integration',
  'Google Business Profile Setup',
  'E-Commerce / Lookbook',
  'Social Media Launch Kit',
];

const TIMELINES = ['As soon as possible', 'Within 2–4 weeks', '1–2 months', 'Just exploring options'];
const BUDGETS = ['Under ₹25,000', '₹25,000 – ₹60,000', '₹60,000 – ₹1,20,000', '₹1,20,000+', 'Need guidance'];

export default function ContactOverlay() {
  const { contactOpen, contactPrefill, closeContact, settings, buildWhatsAppUrl } = useSite();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [form, setForm] = useState({
    source: 'contact_form',
    business_name: '',
    business_type: 'Restaurants & Cafés',
    city: 'Mumbai',
    existing_website: '',
    services_selected: ['Custom Website'],
    package_interest: '',
    timeline: 'Within 2–4 weeks',
    budget_range: 'Need guidance',
    goals: '',
    contact_name: '',
    phone: '',
    email: '',
    checker_score: null,
    checker_answers: null,
    website_hp: '',
  });

  useEffect(() => {
    if (!contactOpen) return;
    setStep(1);
    setError('');
    setSuccessMsg('');
    setForm((prev) => ({
      ...prev,
      source: contactPrefill?.source || 'contact_form',
      business_type: contactPrefill?.businessType || prev.business_type,
      services_selected:
        Array.isArray(contactPrefill?.services) && contactPrefill.services.length > 0
          ? contactPrefill.services
          : prev.services_selected,
      package_interest: contactPrefill?.packageInterest || '',
      goals: contactPrefill?.goals || prev.goals,
      checker_score: contactPrefill?.checkerScore ?? null,
      checker_answers: contactPrefill?.checkerAnswers ?? null,
    }));
  }, [contactOpen, contactPrefill]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && contactOpen) closeContact();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [contactOpen, closeContact]);

  if (!contactOpen) return null;

  const toggleService = (srv) => {
    setForm((prev) => {
      const exists = prev.services_selected.includes(srv);
      const next = exists
        ? prev.services_selected.filter((s) => s !== srv)
        : [...prev.services_selected, srv];
      return { ...prev, services_selected: next };
    });
  };

  const validateStep = () => {
    setError('');
    if (step === 1) {
      if (form.business_name.trim().length < 2) {
        setError('Please enter your business name.');
        return false;
      }
      if (!form.city.trim()) {
        setError('Please specify your city.');
        return false;
      }
    } else if (step === 2) {
      if (form.services_selected.length === 0) {
        setError('Please choose at least one service.');
        return false;
      }
    } else if (step === 4) {
      if (form.contact_name.trim().length < 2) {
        setError('Please enter your name.');
        return false;
      }
      if (form.phone.trim().length < 7) {
        setError('Please enter a valid phone or WhatsApp number.');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError('Please enter a valid email address.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit enquiry.');
      }
      setSuccessMsg(
        data.message ||
          'Enquiry received! Our team will review your business details and get back shortly.'
      );
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a project with 2ofUs"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99990,
        backgroundColor: 'var(--pink)',
        color: '#0A0A0C',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Decorative Stroke Wipe Graphic */}
      <svg
        viewBox="0 0 998 901"
        fill="none"
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.14,
        }}
      >
        <path
          d="M372.5 886C372.5 886 879.181 886 855 766.5C801.982 504.5 19.5 1042.52 19.5 646.5C19.5 316.5 952.535 583.56 978 318.5C1000 89.5 193.6 431.263 111 221C34.6544 26.6589 565 19 565 19"
          stroke="#0A0A0C"
          strokeWidth="60"
          strokeLinecap="round"
        />
      </svg>

      {/* Header */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingTop: 22,
          paddingBottom: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          className="font-display"
          style={{ fontSize: '2rem', color: '#FFFFFF', letterSpacing: '-0.03em' }}
        >
          2ofUS
        </div>
        <button
          type="button"
          onClick={closeContact}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 18px',
            borderRadius: 999,
            border: 'none',
            background: '#FFFFFF',
            color: '#0A0A0C',
            fontWeight: 700,
            fontSize: '0.9rem',
          }}
        >
          <X size={16} />
          <span>Close</span>
        </button>
      </div>

      {/* Main Grid */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(28px, 4vw, 56px)',
          alignItems: 'center',
          paddingTop: 16,
          paddingBottom: 48,
        }}
      >
        {/* Left Brand Pitch & Instant Contacts */}
        <div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(3rem, 6.2vw, 5.2rem)',
              color: '#FFFFFF',
              margin: 0,
            }}
          >
            WANT TO START A NEW PROJECT?
          </h2>
          <p
            style={{
              fontSize: '1.35rem',
              fontWeight: 700,
              color: 'rgba(255,255,255,0.85)',
              marginTop: 10,
            }}
          >
            or just say hello!
          </p>

          <div
            style={{
              marginTop: 28,
              display: 'grid',
              gap: 12,
              background: 'rgba(10,10,12,0.16)',
              padding: 20,
              borderRadius: 20,
              border: '1px solid rgba(255,255,255,0.22)',
            }}
          >
            <a
              href={buildWhatsAppUrl(
                `Hi 2ofUs! I'm interested in ${form.package_interest || 'a digital solution'} for my ${form.business_type} business.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, color: '#FFFFFF' }}
            >
              <MessageCircle size={18} color="#D8FF00" />
              <span>Instant WhatsApp Chat ({settings.phoneDisplay})</span>
            </a>
            <a
              href={`tel:${(settings.phoneDisplay || '').replace(/[^0-9+]/g, '')}`}
              style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, color: '#FFFFFF' }}
            >
              <Phone size={18} color="#D8FF00" />
              <span>Call Studio: {settings.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, color: '#FFFFFF' }}
            >
              <Mail size={18} color="#D8FF00" />
              <span>{settings.email}</span>
            </a>
            <a
              href={settings.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, color: '#FFFFFF' }}
            >
              <MapPin size={18} color="#D8FF00" />
              <span>{settings.city}</span>
            </a>
          </div>
        </div>

        {/* Right Multi-Step Enquiry Form */}
        <div
          style={{
            background: '#0A0A0C',
            color: '#F7F4EF',
            borderRadius: 26,
            padding: 'clamp(22px, 3vw, 36px)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {successMsg ? (
            <div style={{ textAlign: 'center', padding: '28px 10px' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'var(--chartreuse)',
                  color: '#0A0A0C',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 18px',
                }}
              >
                <CheckCircle2 size={34} />
              </div>
              <h3 className="font-display" style={{ fontSize: '2.2rem', margin: '0 0 10px', color: '#D8FF00' }}>
                WE GOT YOUR BRIEF!
              </h3>
              <p style={{ color: 'var(--ink-muted)', marginBottom: 24 }}>{successMsg}</p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={buildWhatsAppUrl(
                    `Hi 2ofUs! I just submitted an enquiry for ${form.business_name} (${form.city}). Looking forward to connecting!`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-pill cta-pill--chartreuse"
                >
                  <span className="cta-pill__label">Ping on WhatsApp Too</span>
                  <span className="cta-pill__badge">
                    <MessageCircle size={15} />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={closeContact}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 999,
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent',
                    color: '#fff',
                    fontWeight: 700,
                  }}
                >
                  Return to Site
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Progress Indicator */}
              <div style={{ marginBottom: 22 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                  }}
                >
                  <span className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
                    Step {step} of 4 —{' '}
                    {step === 1
                      ? 'Business Details'
                      : step === 2
                      ? 'Services Required'
                      : step === 3
                      ? 'Project Expectations'
                      : 'Contact Info'}
                  </span>
                  {form.package_interest && (
                    <span
                      className="font-mono-tag"
                      style={{
                        background: 'rgba(255,46,139,0.2)',
                        color: 'var(--pink)',
                        padding: '3px 9px',
                        borderRadius: 999,
                      }}
                    >
                      {form.package_interest}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    height: 6,
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.1)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${(step / 4) * 100}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--pink), var(--chartreuse))',
                      transition: 'width 0.35s var(--ease-out-expo)',
                    }}
                  />
                </div>
              </div>

              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website_hp}
                onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
                style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0 }}
                aria-hidden="true"
              />

              {/* Step 1: Business Details */}
              {step === 1 && (
                <div style={{ display: 'grid', gap: 14 }}>
                  <label style={labelStyle}>
                    <span>Business Name *</span>
                    <input
                      type="text"
                      placeholder="e.g. Spice Route Bistro / Studio Glow"
                      value={form.business_name}
                      onChange={(e) => setForm({ ...form, business_name: e.target.value })}
                      style={inputStyle}
                      required
                    />
                  </label>

                  <label style={labelStyle}>
                    <span>Business Category *</span>
                    <select
                      value={form.business_type}
                      onChange={(e) => setForm({ ...form, business_type: e.target.value })}
                      style={inputStyle}
                    >
                      {BUSINESS_TYPES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <label style={labelStyle}>
                      <span>City *</span>
                      <select
                        value={INDIAN_CITIES.includes(form.city) ? form.city : 'Other Indian City'}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        style={inputStyle}
                      >
                        {INDIAN_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label style={labelStyle}>
                      <span>Existing Website / IG (optional)</span>
                      <input
                        type="text"
                        placeholder="https:// or @handle"
                        value={form.existing_website}
                        onChange={(e) => setForm({ ...form, existing_website: e.target.value })}
                        style={inputStyle}
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Step 2: Services Required */}
              {step === 2 && (
                <div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: 12 }}>
                    Select everything you&apos;d like help with:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {SERVICE_OPTIONS.map((srv) => {
                      const active = form.services_selected.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => toggleService(srv)}
                          style={{
                            padding: '8px 14px',
                            borderRadius: 999,
                            border: active ? '1.5px solid var(--chartreuse)' : '1px solid rgba(255,255,255,0.18)',
                            background: active ? 'var(--chartreuse)' : 'rgba(255,255,255,0.05)',
                            color: active ? '#0A0A0C' : '#F7F4EF',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {srv}
                        </button>
                      );
                    })}
                  </div>

                  <label style={{ ...labelStyle, marginTop: 16 }}>
                    <span>Package Interest (optional)</span>
                    <select
                      value={form.package_interest}
                      onChange={(e) => setForm({ ...form, package_interest: e.target.value })}
                      style={inputStyle}
                    >
                      <option value="">Not sure yet — recommend for me</option>
                      <option value="STARTER">STARTER Package</option>
                      <option value="GROWTH">GROWTH Package</option>
                      <option value="COMPLETE">COMPLETE Package</option>
                    </select>
                  </label>
                </div>
              )}

              {/* Step 3: Expectations */}
              {step === 3 && (
                <div style={{ display: 'grid', gap: 14 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <label style={labelStyle}>
                      <span>Preferred Timeline</span>
                      <select
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        style={inputStyle}
                      >
                        {TIMELINES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label style={labelStyle}>
                      <span>Estimated Budget (INR)</span>
                      <select
                        value={form.budget_range}
                        onChange={(e) => setForm({ ...form, budget_range: e.target.value })}
                        style={inputStyle}
                      >
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label style={labelStyle}>
                    <span>What are you hoping to achieve?</span>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your customers, menu/catalogue size, or what isn't working right now..."
                      value={form.goals}
                      onChange={(e) => setForm({ ...form, goals: e.target.value })}
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </label>
                </div>
              )}

              {/* Step 4: Contact Info */}
              {step === 4 && (
                <div style={{ display: 'grid', gap: 14 }}>
                  <label style={labelStyle}>
                    <span>Your Full Name *</span>
                    <input
                      type="text"
                      placeholder="e.g. Aarav Mehta"
                      value={form.contact_name}
                      onChange={(e) => setForm({ ...form, contact_name: e.target.value })}
                      style={inputStyle}
                      required
                    />
                  </label>
                  <label style={labelStyle}>
                    <span>WhatsApp / Phone Number *</span>
                    <input
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle}
                      required
                    />
                  </label>
                  <label style={labelStyle}>
                    <span>Email Address *</span>
                    <input
                      type="email"
                      placeholder="you@yourbusiness.in"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      required
                    />
                  </label>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  style={{
                    marginTop: 14,
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: 'rgba(255, 46, 139, 0.16)',
                    border: '1px solid var(--pink)',
                    color: '#ff9ec7',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                  }}
                >
                  {error}
                </div>
              )}

              {/* Step Navigation */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 22,
                  gap: 12,
                }}
              >
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '10px 16px',
                      borderRadius: 999,
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'transparent',
                      color: '#F7F4EF',
                      fontWeight: 700,
                    }}
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>
                ) : (
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    Edit any step anytime
                  </span>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="cta-pill cta-pill--chartreuse"
                  >
                    <span className="cta-pill__label">Continue</span>
                    <span className="cta-pill__badge">
                      <ArrowRight size={15} />
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cta-pill cta-pill--chartreuse"
                  >
                    <span className="cta-pill__label">
                      {submitting ? 'Sending...' : 'Send Enquiry'}
                    </span>
                    <span className="cta-pill__badge">
                      {submitting ? <Loader2 size={15} className="animate-spin" /> : <ArrowRight size={15} />}
                    </span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'grid',
  gap: 6,
  fontSize: '0.84rem',
  fontWeight: 600,
  color: '#d4d4dc',
};

const inputStyle = {
  width: '100%',
  padding: '11px 14px',
  borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.18)',
  background: '#16161c',
  color: '#F7F4EF',
  fontSize: '0.94rem',
  fontFamily: 'inherit',
  outline: 'none',
};
