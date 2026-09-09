import { useTranslation } from 'react-i18next';
import { PhoneIcon, MailIcon, PinIcon, ArrowUpRight } from './Icons';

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
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6dbd6d] to-[#6d9dbd] flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <span className="text-white font-bold text-2xl">B</span>
              </div>
              <div>
                <span className="font-display text-2xl text-white leading-none">BestEco</span>
                <span className="block text-[10px] text-white/40 tracking-widest uppercase mt-0.5">Bio-Based Materials</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed text-sm font-body">
              {t('about.description')}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#6dbd6d] font-body font-medium">
              <span className="w-2 h-2 rounded-full bg-[#6dbd6d]" />
              <span>Carbon Neutral Certified Factory Network</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase font-body">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {linkKeys.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className="text-gray-400 hover:text-white transition-colors text-sm font-body"
                  >
                    {t(`nav.${item}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase font-body">
              {t('nav.contact')}
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm font-body">
              <li className="flex items-start gap-3">
                <PhoneIcon size={16} className="shrink-0 mt-0.5 text-gray-500" />
                <a href={`tel:${t('contact.info.phone')}`} className="hover:text-white transition-colors">
                  {t('contact.info.phone')}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MailIcon size={16} className="shrink-0 mt-0.5 text-gray-500" />
                <a href={`mailto:${t('contact.info.email')}`} className="break-all hover:text-white transition-colors">
                  {t('contact.info.email')}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <PinIcon size={16} className="shrink-0 mt-0.5 text-gray-500" />
                <span className="leading-snug">{t('contact.info.address')}</span>
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-body font-medium text-white bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-full transition-colors"
            >
              {t('hero.ctaPrimary')}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs font-body">
          <p>
            {currentYear} {t('footer.company')} · {t('footer.rights')}
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a href="#contact" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-white/20 select-none">|</span>
            <a href="#contact" className="hover:text-white transition-colors">Terms of Service</a>
            <span className="text-white/20 select-none">|</span>
            <span>Made with care for a greener planet</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
