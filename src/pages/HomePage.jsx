import React, { useEffect } from 'react';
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

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    document.title = '2ofUs — Small Businesses. Big Digital Presence.';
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
