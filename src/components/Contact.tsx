import { useTranslation } from 'react-i18next';
import { AnimatedSection } from '@/hooks';

export const Contact: React.FC = () => {
  const { t } = useTranslation();

  const socialLinks = [
    { name: 'wechat', icon: '💬', href: '#' },
    { name: 'weibo', icon: '🌐', href: '#' },
    { name: 'linkedin', icon: '💼', href: '#' },
    { name: 'facebook', icon: '👤', href: '#' },
    { name: 'instagram', icon: '📷', href: '#' },
  ];

  return (
    <AnimatedSection id="contact" className="section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-eco-green font-semibold mb-4 block animate-item">Contact Us</span>
          <h2 className="section-title text-gradient mb-4 animate-item">{t('contact.title')}</h2>
          <p className="text-xl text-gray-400 animate-item">{t('contact.subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="animate-item">
            <div className="glass-card p-8 md:p-12 h-full">
              <h3 className="text-2xl font-bold text-white mb-8">联系方式</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-eco-green/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">👤</span>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">{t('contact.info.contact')}</div>
                    <div className="text-white font-semibold">{t('contact.info.contactPerson')}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-eco-blue/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">{t('contact.info.phone')}</div>
                    <a href={`tel:${t('contact.info.phoneNumber')}`} className="text-white font-semibold hover:text-eco-green transition-colors">
                      {t('contact.info.phoneNumber')}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-eco-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✉️</span>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">{t('contact.info.email')}</div>
                    <a href={`mailto:${t('contact.info.emailAddress')}`} className="text-white font-semibold hover:text-eco-green transition-colors break-all">
                      {t('contact.info.emailAddress')}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">{t('contact.info.address')}</div>
                    <div className="text-white font-semibold">{t('contact.info.addressText')}</div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <h4 className="text-lg font-semibold text-white mb-4">{t('contact.social.title')}</h4>
                <p className="text-gray-400 text-sm mb-6">{t('contact.social.desc')}</p>
                
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="social-icon group"
                      title={t(`social.${social.name}`)}
                    >
                      <span className="text-xl group-hover:scale-110 transition-transform">{social.icon}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-item">
            <div className="glass-card p-8 md:p-12">
              <h3 className="text-2xl font-bold text-white mb-8">{t('contact.form.title')}</h3>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">{t('contact.form.name')}</label>
                    <input
                      type="text"
                      placeholder={t('contact.form.placeholder.name')}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-eco-green/50 focus:outline-none transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">{t('contact.form.phone')}</label>
                    <input
                      type="tel"
                      placeholder={t('contact.form.placeholder.phone')}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-eco-green/50 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">{t('contact.form.email')}</label>
                  <input
                    type="email"
                    placeholder={t('contact.form.placeholder.email')}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-eco-green/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">{t('contact.form.type')}</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-eco-green/50 focus:outline-none transition-colors appearance-none cursor-pointer">
                    <option value="product">{t('contact.form.types.product')}</option>
                    <option value="cooperation">{t('contact.form.types.cooperation')}</option>
                    <option value="support">{t('contact.form.types.support')}</option>
                    <option value="other">{t('contact.form.types.other')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">{t('contact.form.message')}</label>
                  <textarea
                    rows={5}
                    placeholder={t('contact.form.placeholder.message')}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-eco-green/50 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-liquid w-full flex items-center justify-center space-x-2">
                  <span>{t('contact.form.submit')}</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Contact;
