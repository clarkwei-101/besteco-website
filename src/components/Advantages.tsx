import { useTranslation } from 'react-i18next';
import { AnimatedSection } from '@/hooks';

export const Advantages: React.FC = () => {
  const { t } = useTranslation();

  const advantages = [
    {
      key: 'integration',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      color: 'eco-green'
    },
    {
      key: 'materials',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      color: 'eco-blue'
    },
    {
      key: 'network',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'eco-gold'
    },
    {
      key: 'service',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: 'purple-500'
    },
  ];

  return (
    <AnimatedSection id="advantages" className="section bg-gradient-to-b from-transparent via-eco-green/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-eco-gold font-semibold mb-4 block animate-item">Why Choose Us</span>
          <h2 className="section-title text-gradient mb-4 animate-item">{t('advantages.title')}</h2>
          <p className="text-xl text-gray-400 animate-item">{t('advantages.subtitle')}</p>
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((adv, index) => (
            <div 
              key={adv.key} 
              className="relative group animate-item"
            >
              {/* Card */}
              <div className="glass-card p-8 h-full hover-glow transition-all duration-500 group-hover:translate-y-[-8px]">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-${adv.color}/20 flex items-center justify-center mb-6 group-hover:bg-${adv.color}/30 transition-colors`}>
                  <div className={`text-${adv.color}`}>
                    {adv.icon}
                  </div>
                </div>

                {/* Number */}
                <div className="absolute top-4 right-4 text-6xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                  0{index + 1}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {t(`advantages.items.${adv.key}.title`)}
                </h3>
                <p className="text-gray-400">
                  {t(`advantages.items.${adv.key}.desc`)}
                </p>

                {/* Bottom Border Animation */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${adv.color} to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Banner */}
        <div className="mt-20 glass-card p-8 md:p-12 animate-item">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">283+</div>
              <div className="text-gray-400">自主知识产权</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">5</div>
              <div className="text-gray-400">国家行业标准</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">2</div>
              <div className="text-gray-400">实体制造基地</div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Advantages;
