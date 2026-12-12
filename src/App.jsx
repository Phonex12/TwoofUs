import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { SiteProvider } from './context/SiteContext';
import { I18nProvider } from './i18n/I18nContext';
import Preloader from './components/Preloader';
import InteractiveDotGrid from './components/InteractiveDotGrid';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import StickyConversion from './components/StickyConversion';
import ContactOverlay from './components/ContactOverlay';
import Footer from './components/Footer';

const HomePage = lazy(() => import('./pages/HomePage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

function AppShell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isAdmin) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isAdmin]);

  return (
    <>
      {!isAdmin && <InteractiveDotGrid />}
      {!isAdmin && <Preloader />}
      {!isAdmin && <CustomCursor />}
      <Navbar />
      <Suspense
        fallback={
          <div style={{ minHeight: '90svh', display: 'grid', placeItems: 'center', background: 'var(--bg-jet)' }}>
            <span className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
              Loading 2ofUs...
            </span>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
      {!isAdmin && <Footer />}
      {!isAdmin && <StickyConversion />}
      <ContactOverlay />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <SiteProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </SiteProvider>
    </I18nProvider>
  );
}
