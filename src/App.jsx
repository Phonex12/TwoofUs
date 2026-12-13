import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteProvider } from './context/SiteContext';
import { I18nProvider } from './i18n/I18nContext';
import { TransitionProvider, usePageTransition } from './context/TransitionContext';
import Preloader from './components/Preloader';
import InteractiveDotGrid from './components/InteractiveDotGrid';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import StickyConversion from './components/StickyConversion';
import ContactOverlay from './components/ContactOverlay';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import CaseStudyPage from './pages/CaseStudyPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import { initOptionalAnalytics } from './utils/seo';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const { registerLenis } = usePageTransition();

  useEffect(() => {
    initOptionalAnalytics();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      lerp: 0.045,
      smoothWheel: true,
      wheelMultiplier: 0.45,
      touchMultiplier: 0.75,
      syncTouch: true,
      syncTouchLerp: 0.06,
    });

    registerLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', ScrollTrigger.update);
      registerLenis(null);
      lenis.destroy();
    };
  }, [registerLenis]);

  return (
    <>
      <InteractiveDotGrid />
      <Preloader />
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<CaseStudyPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <StickyConversion />
      <ContactOverlay />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <SiteProvider>
        <BrowserRouter>
          <TransitionProvider>
            <AppShell />
          </TransitionProvider>
        </BrowserRouter>
      </SiteProvider>
    </I18nProvider>
  );
}
