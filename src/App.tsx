import Hero from '@/components/Hero';
import About from '@/components/About';
import Navbar from '@/components/Navbar';
import Capabilities from '@/components/Capabilities';
import Advantages from '@/components/Advantages';
import Partners from '@/components/Partners';
import News from '@/components/News';
import CaseStudies from '@/components/CaseStudies';
import Certificates from '@/components/Certificates';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LiveChat from '@/components/LiveChat';
import SeoMeta from '@/components/SeoMeta';
import AppErrorBoundary from './AppErrorBoundary';

const SkipLink: React.FC = () => (
  <a
    href="#main"
    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[var(--z-toast)] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
  >
    Skip to main content
  </a>
);

const App: React.FC = () => {
  return (
    <AppErrorBoundary>
      <SeoMeta />
      <SkipLink />
      <Navbar />
      <div className="bg-black text-white">
        <main id="main">
          <Hero />
          <About />
          <Capabilities />
          <Advantages />
          <Partners />
          <News />
          <CaseStudies />
          <Certificates />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <LiveChat />
      </div>
    </AppErrorBoundary>
  );
};

export default App;
