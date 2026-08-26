import { useTranslation } from 'react-i18next';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-gradient-to-b from-transparent to-black/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-eco-green to-eco-blue flex items-center justify-center">
                <span className="text-white font-bold text-2xl">B</span>
              </div>
              <span className="text-2xl font-bold text-white">BestEco</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              {t('about.description')}
            </p>
            <p className="text-gray-500 text-sm">
              {t('about.mission')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">快速链接</h4>
            <ul className="space-y-3">
              {['about', 'products', 'news', 'certificates', 'contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="text-gray-400 hover:text-white transition-colors">
                    {t(`nav.${item}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">{t('contact.title')}</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>{t('contact.info.phoneNumber')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>✉️</span>
                <span className="break-all">besteco.info@bestinc.com.hk</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>
            © {currentYear} {t('footer.company')}. {t('footer.copyright')} © {t('footer.rights')}.
          </p>
          <p className="mt-4 md:mt-0">
            Made with ❤️ for a greener planet
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
