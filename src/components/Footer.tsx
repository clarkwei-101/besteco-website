import { useTranslation } from 'react-i18next';

const linkKeys = ['about', 'products', 'advantages', 'partners', 'news', 'certificates'] as const;

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-gradient-to-b from-transparent to-black/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-eco-green to-eco-blue flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <span className="text-white font-bold text-2xl">B</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-white block leading-none">BestEco</span>
                <span className="text-[10px] text-white/40 tracking-widest uppercase">Bio-Based Materials</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed text-sm">
              {t('about.description')}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Carbon Neutral Certified Factory Network</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {linkKeys.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t(`nav.${item}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase">
              {t('nav.contact')}
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start space-x-2">
                <span className="mt-0.5">📞</span>
                <a href={`tel:${t('contact.info.phone')}`} className="hover:text-white transition-colors">
                  {t('contact.info.phone')}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <span className="mt-0.5">✉️</span>
                <a href={`mailto:${t('contact.info.email')}`} className="break-all hover:text-white transition-colors">
                  {t('contact.info.email')}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <span className="mt-0.5">📍</span>
                <span className="leading-snug">{t('contact.info.address')}</span>
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors"
            >
              {t('hero.ctaPrimary')}
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
          <p>
            © {currentYear} {t('footer.company')} · {t('footer.rights')}
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>·</span>
            <span>Made with 🌱 for a greener planet</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
