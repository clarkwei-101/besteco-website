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

const App: React.FC = () => {
  return (
    <AppErrorBoundary>
      <SeoMeta />
      <Navbar />
      <div id="top" className="bg-black text-white">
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
        <Footer />
        <LiveChat />
      </div>
    </AppErrorBoundary>
  );
};

export default App;
