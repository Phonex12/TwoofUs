import React, { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '../components/HeroSection';
import CurvedMarquee from '../components/CurvedMarquee';
import FocusStatement from '../components/FocusStatement';
import ShowcaseStrip from '../components/ShowcaseStrip';
import OurThingSection from '../components/OurThingSection';
import SelectedWorks from '../components/SelectedWorks';
import TestimonialsAndTrust from '../components/TestimonialsAndTrust';
import FaqSection from '../components/FaqSection';
import { useSite } from '../context/SiteContext';
import { DEFAULT_SITE_URL, usePageMeta } from '../utils/seo';

export default function HomePage() {
  const location = useLocation();
  const { faqs, settings } = useSite();

  const homeJsonLd = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : DEFAULT_SITE_URL;
    const graph = [
      {
        '@type': 'ProfessionalService',
        '@id': `${origin}/#service`,
        name: '2ofUs Creative Digital Studio',
        url: `${origin}/`,
        image: `${origin}/images/hero-collage.jpg`,
        email: settings.email || 'hello@2ofus.studio',
        telephone: settings.phoneDisplay || '+91 8793818185',
        description:
          'Custom website design, brand strategy, brand identity, digital menus, product catalogues, illustration, and motion design for small businesses.',
        serviceType: [
          'Brand Strategy',
          'Brand Identity',
          'Custom Website Design & Development',
          'Digital Menus & Catalogues',
          'WhatsApp & Booking Integrations',
          'Illustration & Motion Design',
        ],
      },
    ];

    if (Array.isArray(faqs) && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    return { '@context': 'https://schema.org', '@graph': graph };
  }, [faqs, settings.email, settings.phoneDisplay]);

  usePageMeta({
    title: '2ofUs — Creative Digital Studio for Small Businesses | Web Design & Branding',
    description:
      '2ofUs is an independent creative digital studio crafting custom websites, brand identity, digital menus, catalogues, and WhatsApp-ready experiences for small businesses.',
    path: '/',
    image: '/images/hero-collage.jpg',
    jsonLd: homeJsonLd,
  });

  useEffect(() => {
    ScrollTrigger.refresh();
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [location.hash]);

  return (
    <main>
      <HeroSection />
      <CurvedMarquee />
      <FocusStatement />
      <ShowcaseStrip />
      <OurThingSection />
      <SelectedWorks />
      <TestimonialsAndTrust />
      <FaqSection />
    </main>
  );
}
