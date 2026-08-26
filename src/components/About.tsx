import { useTranslation } from 'react-i18next';
import { AnimatedSection } from '@/hooks';

export const About: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      key: 'tech',
      color: 'from-eco-green to-emerald-400'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      key: 'quality',
      color: 'from-eco-blue to-sky-400'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      key: 'green',
      color: 'from-eco-gold to-amber-400'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      key: 'service',
      color: 'from-purple-500 to-violet-400'
    },
  ];

  return (
    <AnimatedSection id="about" className="section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-eco-green font-semibold mb-4 block animate-item">About Us</span>
          <h2 className="section-title text-gradient mb-4 animate-item">{t('about.title')}</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto animate-item">{t('about.subtitle')}</p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Image/Visual */}
          <div className="relative animate-item">
            <div className="glass-card p-8 hover-3d">
              <div className="hover-3d-inner">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-eco-green/20 to-eco-blue/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🌱</div>
                    <div className="text-4xl font-bold text-gradient">{t('about.missionText')}</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 glass-card flex items-center justify-center animate-float">
              <span className="text-3xl">🏭</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 glass-card flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
              <span className="text-2xl">♻️</span>
            </div>
          </div>

          {/* Right - Text */}
          <div className="animate-item">
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {t('about.description')}
            </p>
            
            {/* Key Points */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-eco-green/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🎯</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">{t('about.strategy')}</h4>
                  <p className="text-gray-400">{t('about.strategyText')}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-eco-blue/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🌍</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">{t('about.vision')}</h4>
                  <p className="text-gray-400">{t('about.visionText')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="glass-card p-6 group hover-glow animate-item">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                {t(`about.features.${feature.key}`)}
              </h4>
              <p className="text-sm text-gray-400">
                {t(`about.features.${feature.key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
