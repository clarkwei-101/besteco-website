import { useTranslation } from 'react-i18next';
import { AnimatedSection } from '@/hooks';
import ProductFilter from './ProductFilter';

export const Products: React.FC = () => {
  const { t } = useTranslation();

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

        {/* Product Filter */}
        <ProductFilter />

        {/* Materials + CTA Section */}
        <div className="mt-20">
          <div className="glass-card p-8 md:p-12">
            <h3 className="text-2xl font-bold text-white mb-8 text-center animate-item">
              {t('products.materials.title')}
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              {materials.map((material) => (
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
      </div>
    </AnimatedSection>
  );
};

export default Products;
