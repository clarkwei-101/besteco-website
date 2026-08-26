import { useTranslation } from 'react-i18next';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const Hero: React.FC = () => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const elements = containerRef.current.querySelectorAll('.animate-item');
    gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.15, 
        delay: 0.3,
        ease: 'power3.out' 
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="hero-section relative overflow-hidden">
      {/* Liquid Background Blobs */}
      <div className="liquid-bg">
        <div className="liquid-blob liquid-blob-1"></div>
        <div className="liquid-blob liquid-blob-2"></div>
        <div className="liquid-blob liquid-blob-3"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 glass-card mb-8 animate-item">
          <span className="w-2 h-2 bg-eco-green rounded-full mr-2 animate-pulse"></span>
          <span className="text-sm text-gray-300">{t('about.mission')}</span>
        </div>

        {/* Main Title */}
        <h1 className="hero-title text-gradient mb-6 animate-item">
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto animate-item">
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-item">
          <a href="#about" className="btn-liquid flex items-center space-x-2">
            <span>{t('hero.cta')}</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a href="#products" className="glass px-8 py-4 rounded-xl text-white hover:bg-white/10 transition-all duration-300 flex items-center space-x-2 group">
            <svg className="w-5 h-5 text-eco-green group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>{t('hero.watchVideo')}</span>
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 animate-item">
          {[
            { number: '283+', label: '知识产权' },
            { number: '2', label: '制造基地' },
            { number: '100%', label: '可降解' },
            { number: '5', label: '行业标准' },
          ].map((stat, index) => (
            <div key={index} className="glass-card p-6 text-center hover-glow">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
