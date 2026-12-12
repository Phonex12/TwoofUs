import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const SiteContext = createContext(null);

const FALLBACK_SETTINGS = {
  brandName: '2ofUs',
  tagline: 'SMALL BUSINESSES. BIG DIGITAL PRESENCE.',
  whatsappNumber: '919820002260',
  phoneDisplay: '+91 98200 02260',
  email: 'hello@2ofus.studio',
  city: 'Mumbai · Pune · Bengaluru · India',
  studioHours: 'Mon–Sat · 10:00 – 19:00 IST',
  heroHeadline: 'WE HELP SMALL BUSINESSES THINK BIG.',
  heroSubtext:
    'Boutique branding, interactive websites, digital menus, and local visibility engineered for ambitious Indian businesses.',
  focusStatement:
    'We believe local businesses deserve the same craft, strategy, and visual audacity as global brands. No templates. No bloat. Just work that turns walk-by traffic into loyal regulars.',
  footerHeadline: "Enough scrolling. Let's build yours.",
  googleMapsUrl: 'https://maps.google.com/?q=Bandra+West+Mumbai+Maharashtra',
  instagramUrl: 'https://instagram.com/',
  linkedinUrl: 'https://linkedin.com/',
  showVerifiedLogos: false,
  verifiedLogos: [],
};

export function SiteProvider({ children }) {
  const [content, setContent] = useState({
    settings: FALLBACK_SETTINGS,
    projects: [],
    services: [],
    packages: [],
    faqs: [],
    testimonials: [],
  });
  const [loading, setLoading] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState(null);

  const refreshContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content');
      if (!res.ok) throw new Error('Failed to load content');
      const data = await res.json();
      setContent({
        settings: { ...FALLBACK_SETTINGS, ...(data.settings || {}) },
        projects: data.projects || [],
        services: data.services || [],
        packages: data.packages || [],
        faqs: data.faqs || [],
        testimonials: data.testimonials || [],
      });
    } catch {
      // Keep fallback settings if backend not reachable momentarily
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  const openContact = useCallback((prefill = null) => {
    setContactPrefill(prefill);
    setContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
  }, []);

  const buildWhatsAppUrl = useCallback(
    (customMessage) => {
      const num = (content.settings?.whatsappNumber || '919820002260').replace(/[^0-9]/g, '');
      const text = encodeURIComponent(
        customMessage ||
          "Hi 2ofUs! I'd love to discuss building a stronger digital presence for my business."
      );
      return `https://wa.me/${num}?text=${text}`;
    },
    [content.settings?.whatsappNumber]
  );

  return (
    <SiteContext.Provider
      value={{
        ...content,
        loading,
        refreshContent,
        contactOpen,
        contactPrefill,
        openContact,
        closeContact,
        buildWhatsAppUrl,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
