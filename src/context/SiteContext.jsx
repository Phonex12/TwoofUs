import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STATIC_FAQS,
  STATIC_PROJECTS,
  STATIC_SETTINGS,
  STATIC_TESTIMONIALS,
} from '../../server/staticData.js';

const SiteContext = createContext(null);

const FALLBACK_SETTINGS = {
  ...STATIC_SETTINGS,
};

export function SiteProvider({ children }) {
  const [content, setContent] = useState({
    settings: FALLBACK_SETTINGS,
    projects: STATIC_PROJECTS,
    services: [],
    packages: [],
    faqs: STATIC_FAQS,
    testimonials: STATIC_TESTIMONIALS,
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
        projects: Array.isArray(data.projects) && data.projects.length ? data.projects : STATIC_PROJECTS,
        services: data.services || [],
        packages: data.packages || [],
        faqs: Array.isArray(data.faqs) && data.faqs.length ? data.faqs : STATIC_FAQS,
        testimonials:
          Array.isArray(data.testimonials) && data.testimonials.length
            ? data.testimonials
            : STATIC_TESTIMONIALS,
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
      const num = (content.settings?.whatsappNumber || '918793818185').replace(/[^0-9]/g, '');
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
