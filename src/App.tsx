import { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { gsap, MotionProvider, ScrollTrigger } from './motion/MotionContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GrainOverlay, ScrollProgressBar } from './components/MotionPrimitives';
import { CinematicPreloader } from './components/CinematicPreloader';
import { SolarCursorRig } from './components/SolarCursorRig';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ContactPage } from './pages/ContactPage';
import { SitemapPage } from './pages/SitemapPage';

function RouteEffects({ mainRef }: { mainRef: React.RefObject<HTMLElement | null> }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const el = mainRef.current;
    if (!el) return;
    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0.35, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        onComplete: () => ScrollTrigger.refresh(),
      },
    );
    return () => {
      tween.kill();
    };
  }, [pathname, mainRef]);
  return null;
}

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MotionProvider>
        <RouteEffects mainRef={mainRef} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <CinematicPreloader />
        <SolarCursorRig />
        <ScrollProgressBar />
        <GrainOverlay />
        <Header />
        <main ref={mainRef} id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesHubPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/sitemap" element={<SitemapPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </MotionProvider>
    </BrowserRouter>
  );
}
