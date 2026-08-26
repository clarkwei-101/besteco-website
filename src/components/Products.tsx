import { useTranslation } from 'react-i18next';
import { AnimatedSection } from '@/hooks';

export const Products: React.FC = () => {
  const { t } = useTranslation();

  const products = [
    {
      key: 'cupLid',
      icon: '☕',
      color: 'from-green-500 to-emerald-400',
      popular: true
    },
    {
      key: 'cup',
      icon: '🥤',
      color: 'from-blue-500 to-cyan-400',
      popular: false
    },
    {
      key: 'plate',
      icon: '🍽️',
      color: 'from-amber-500 to-yellow-400',
      popular: false
    },
    {
      key: 'board',
      icon: '📦',
      color: 'from-purple-500 to-violet-400',
      popular: false
    },
  ];

  const materials = [
    { key: 'bagasse', icon: '🌿' },
    { key: 'bamboo', icon: '🎋' },
    { key: 'recycled', icon: '📄' },
  ];

  return (
    <AnimatedSection id="products" className="section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-eco-blue font-semibold mb-4 block animate-item">Products</span>
          <h2 className="section-title text-gradient mb-4 animate-item">{t('products.title')}</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto animate-item">
            {t('products.subtitle')} - {t('products.description')}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {products.map((product, index) => (
            <div 
              key={product.key} 
              className={`glass-card p-6 relative overflow-hidden group cursor-pointer animate-item ${
                product.popular ? 'ring-2 ring-eco-green/50' : ''
              }`}
            >
              {/* Popular Badge */}
              {product.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-eco-green/20 rounded-full">
                  <span className="text-xs text-eco-green font-semibold">Popular</span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-4xl">{product.icon}</span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {t(`products.items.${product.key}.name`)}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {t(`products.items.${product.key}.desc`)}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {(['features'] as const).map(() =>
                  (t(`products.items.${product.key}.features`) as unknown as string[]).map((feature, i) => (
                    <span key={i} className="px-2 py-1 bg-white/5 rounded-lg text-xs text-gray-300">
                      {feature}
                    </span>
                  ))
                )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-eco-green/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Materials Section */}
        <div className="glass-card p-8 md:p-12">
          <h3 className="text-2xl font-bold text-white mb-8 text-center animate-item">
            {t('products.materials.title')}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {materials.map((material, index) => (
              <div key={material.key} className="text-center animate-item">
                <div className="text-5xl mb-4">{material.icon}</div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  {t(`products.materials.${material.key}`)}
                </h4>
                <p className="text-gray-400 text-sm">
                  {t(`products.materials.${material.key}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 animate-item">
          <a href="#contact" className="btn-liquid inline-flex items-center space-x-2">
            <span>{t('products.viewAll')}</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Products;
