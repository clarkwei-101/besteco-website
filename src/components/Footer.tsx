import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PhoneIcon, MailIcon, PinIcon, ArrowUpRight } from './Icons';
import { SITE } from '@/content';

const linkKeys = ['about', 'products', 'advantages', 'team', 'showcase', 'partners', 'news', 'certificates'] as const;

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const pathMap: Record<string, string> = {
    about: '/about',
    capabilities: '/products',
    advantages: '/advantages',
    partners: '/partners',
    news: '/news',
    certificates: '/certificates',
    contact: '/contact',
  };

  return (
    <footer className="relative z-10 border-t border-forest-700/30 bg-forest-950">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand — full besteco logo */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <img
                src="/media/products-real/logo.png"
                alt={t('common.brandAlt')}
                className="h-14 md:h-16 w-auto object-contain"
              />
            </div>
            <p className="text-white/60 mb-6 max-w-md leading-relaxed text-sm font-body">
              {t('about.description')}
            </p>
            <div className="flex items-center gap-2 text-xs text-sage-400 font-body font-medium">
              <span className="w-2 h-2 rounded-full bg-sage-500" />
              <span>{t('products.footerTag')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase font-body">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-3">
              {linkKeys.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => navigate(pathMap[item] ?? `/${item}`)}
                    className="text-white/55 hover:text-sage-400 transition-colors text-sm font-body text-left"
                  >
                    {t(`nav.${item}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase font-body">
              {t('nav.contact')}
            </h4>
            <ul className="space-y-4 text-white/55 text-sm font-body">
              <li className="flex items-start gap-3">
                <PhoneIcon size={16} className="shrink-0 mt-0.5 text-sage-500" />
                <a href={`tel:${SITE.contact.info.phone}`} className="hover:text-sage-400 transition-colors">
                  {SITE.contact.info.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MailIcon size={16} className="shrink-0 mt-0.5 text-sage-500" />
                <a href={`mailto:${SITE.contact.info.email}`} className="break-all hover:text-sage-400 transition-colors">
                  {SITE.contact.info.email}
                </a>
              </li>
              {SITE.contact.info.secondEmail && (
                <li className="flex items-start gap-3">
                  <MailIcon size={16} className="shrink-0 mt-0.5 text-sage-500" />
                  <a href={`mailto:${SITE.contact.info.secondEmail}`} className="break-all hover:text-sage-400 transition-colors">
                    {SITE.contact.info.secondEmail}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <PinIcon size={16} className="shrink-0 mt-0.5 text-sage-500" />
                <span className="leading-snug">{t('contact.info.address')}</span>
              </li>
            </ul>
            <a
              href="/contact"
              onClick={(e) => { e.preventDefault(); navigate('/contact'); }}
              className="mt-6 inline-flex items-center gap-2 text-sm font-body font-medium text-forest-950 bg-sage-500 hover:bg-sage-400 px-5 py-2.5 rounded-full transition-colors"
            >
              {t('hero.ctaPrimary')}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/45 text-xs font-body">
          <p>
            © {currentYear} {t('footer.company')} · {t('footer.rights')}
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <button type="button" onClick={() => navigate('/contact')} className="hover:text-sage-400 transition-colors">{t('footer.privacyPolicy')}</button>
            <span className="text-white/20 select-none">|</span>
            <button type="button" onClick={() => navigate('/contact')} className="hover:text-sage-400 transition-colors">{t('footer.termsOfService')}</button>
            <span className="text-white/20 select-none">|</span>
            <span>{t('footer.madeWith')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;