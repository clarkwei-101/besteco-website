import { Suspense } from 'react';
import { Navbar, Hero, About, Products, Advantages, Contact, Footer, ThreeScene } from '@/components';
import { useLenis } from '@/hooks';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  useLenis();

  return (
    <div className="page-container">
      {/* Three.js Background */}
      <Suspense fallback={<div className="fixed inset-0 bg-slate-900" />}>
        <ThreeScene />
      </Suspense>

      {/* Liquid Background Effect */}
      <div className="liquid-bg">
        <div className="liquid-blob liquid-blob-1"></div>
        <div className="liquid-blob liquid-blob-2"></div>
        <div className="liquid-blob liquid-blob-3"></div>
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Products />
        <Advantages />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
