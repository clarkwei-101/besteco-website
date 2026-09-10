import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Navbar from '@/components/Navbar';
import Capabilities from '@/components/Capabilities';
import Advantages from '@/components/Advantages';
import Team from '@/components/Team';
import Showcase from '@/components/Showcase';
import Partners from '@/components/Partners';
import News from '@/components/News';
import Certificates from '@/components/Certificates';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LiveChat from '@/components/LiveChat';
import SeoMeta from '@/components/SeoMeta';
import AppErrorBoundary from './AppErrorBoundary';
import { useLenisAnchors, useRouteLangSync } from '@/hooks';

// Heavy / below-the-fold sections are lazy-loaded so the initial bundle
// stays light. The first paint delivers the hero + nav; the rest of
// the page hydrates as the user scrolls.
const FAQ = lazy(() => import('@/components/FAQ'));
const CaseStudies = lazy(() => import('@/components/CaseStudies'));
const TrustBadges = lazy(() => import('@/components/TrustBadges'));

const SkipLink: React.FC = () => (
  <a
    href="#main"
    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[var(--z-toast)] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
  >
    Skip to main content
  </a>
);

/** Scroll to top on route change, or to a hash anchor if present. */
const RouteScroll: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait for the new page to mount its sections before scrolling
      // to the hash target — 200ms is enough for the lazy chunks to
      // render their anchor IDs while still feeling snappy.
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) {
          const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
          if (lenis && typeof lenis.scrollTo === 'function') {
            lenis.scrollTo(el, { offset: -80, duration: 1.2 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 200);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);
  return null;
};

/** Mounts all global providers that need to live above <Routes/>. */
const GlobalProviders: React.FC = () => {
  useRouteLangSync();
  useLenisAnchors();
  return null;
};

/** Home page — all sections stacked, scrollable */
const Home: React.FC = () => (
  <>
    <Hero />
    <About />
    <Capabilities />
    <Advantages />
    <Team />
    <Showcase />
    <Partners />
    <News />
    <Certificates />
    <Contact />
    <Suspense fallback={null}>
      <CaseStudies />
      <FAQ />
      <TrustBadges />
    </Suspense>
  </>
);

const AboutPage: React.FC = () => (
  <>
    <About />
    <Capabilities />
    <Advantages />
    <Contact />
  </>
);

const ProductsPage: React.FC = () => (
  <>
    <Capabilities />
    <Advantages />
    <Contact />
  </>
);

const TeamPage: React.FC = () => (
  <>
    <Team />
    <Showcase />
    <Contact />
  </>
);

const PartnersPage: React.FC = () => (
  <>
    <Partners />
    <News />
    <Certificates />
    <Contact />
  </>
);

const ContactPage: React.FC = () => <Contact />;

const NotFound: React.FC = () => (
  <section className="relative min-h-[80vh] flex items-center justify-center px-6">
    <div className="text-center max-w-md">
      <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-3">
        404 / Not Found
      </div>
      <h1 className="font-display text-5xl md:text-6xl text-white tracking-[-0.04em] leading-[0.95] mb-4 headline-safe">
        This page does not exist.
      </h1>
      <p className="text-sm md:text-base text-sage-100/70 font-body font-light leading-relaxed mb-6">
        The link you followed may be broken, or the page may have been moved.
      </p>
      <a
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-sage-500 text-forest-950 px-6 py-3 font-body font-semibold hover:bg-sage-400 active:scale-[0.98] transition-all"
      >
        Back to home
      </a>
    </div>
  </section>
);

const App: React.FC = () => {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <SeoMeta />
        <RouteScroll />
        <GlobalProviders />
        <SkipLink />
        <Navbar />
        <div className="bg-forest-950 text-white">
          <main id="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/advantages" element={<ProductsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/showcase" element={<TeamPage />} />
              <Route path="/partners" element={<PartnersPage />} />
              <Route path="/news" element={<PartnersPage />} />
              <Route path="/certificates" element={<PartnersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <LiveChat />
        </div>
      </BrowserRouter>
    </AppErrorBoundary>
  );
};

export default App;
