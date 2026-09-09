import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { languages } from '@/i18n';
import { useClickOutside, useLenisAnchors } from '@/hooks';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { key: 'about', href: '#about' },
  { key: 'products', href: '#products' },
  { key: 'advantages', href: '#advantages' },
  { key: 'partners', href: '#partners' },
  { key: 'news', href: '#news' },
  { key: 'certificates', href: '#certificates' },
  { key: 'faq', href: '#faq' },
  { key: 'contact', href: '#contact' },
] as const;

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const langRef = useRef<HTMLDivElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);

  // Smooth-scroll for in-page anchor clicks (Lenis-aware)
  useLenisAnchors(true);

  useClickOutside(langRef, () => setIsLangOpen(false), isLangOpen);
  useClickOutside(mobileRef, () => setIsOpen(false), isOpen);

  const currentLang = languages.find((l) => l.code === i18n.language) ?? languages[0];
  const currentShort = currentLang.code.split('-')[1] ?? currentLang.code.toUpperCase();

  const handleLanguageChange = async (langCode: string) => {
    setIsLangOpen(false);
    await i18n.changeLanguage(langCode);
  };

  const closeMobile = () => setIsOpen(false);

  return (
    <nav className="nav-glass fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3" aria-label="BestEco home">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-eco-green to-eco-blue flex items-center justify-center">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <span className="text-xl font-bold text-white hidden sm:block">BestEco</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-gray-300 hover:text-white transition-colors duration-300 relative group"
            >
              {t(`nav.${item.key}`)}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-eco-green to-eco-blue group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Language Selector & Theme Toggle */}
        <div className="hidden md:flex items-center space-x-3">
          <ThemeToggle />

          {/* Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen((v) => !v)}
              className="lang-selector"
              aria-haspopup="listbox"
              aria-expanded={isLangOpen}
              aria-label={t('nav.language', { defaultValue: 'Language' })}
            >
              <span aria-hidden="true">{currentLang.flag}</span>
              <span>{currentShort}</span>
              <svg
                className="chev w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {isLangOpen && (
              <div
                role="listbox"
                aria-label={t('nav.language', { defaultValue: 'Language' })}
                className="absolute right-0 mt-2 w-56 max-h-[70vh] overflow-y-auto glass-card py-2 animate-fade-in z-50"
              >
                {languages.map((lang) => {
                  const selected = i18n.language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2 flex items-center gap-3 transition-colors hover:bg-white/10 ${
                        selected ? 'text-eco-green' : 'text-white'
                      }`}
                    >
                      <span className="text-base" aria-hidden="true">{lang.flag}</span>
                      <span className="text-sm flex-1">{lang.nativeName}</span>
                      {selected && (
                        <svg
                          className="w-4 h-4 text-eco-green"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a href="#contact" className="btn-liquid text-sm">
            {t('contact.title')}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="md:hidden text-white p-2"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu — full-width, stacked */}
      {isOpen && (
        <div
          id="mobile-menu"
          ref={mobileRef}
          className="md:hidden mt-4 -mx-4 md:-mx-8 glass-card p-6 animate-fade-in flex flex-col gap-1 shadow-2xl max-h-[80vh] overflow-y-auto"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={closeMobile}
              className="block w-full py-3 px-2 text-base text-gray-200 hover:text-white hover:bg-white/5 rounded-lg transition-colors border-b border-white/10 last:border-0"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
          <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
            <div className="grid grid-cols-3 gap-1.5 max-h-48 overflow-y-auto">
              {languages.map((lang) => {
                const selected = i18n.language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleLanguageChange(lang.code)}
                    aria-pressed={selected}
                    className={`px-2 py-2 rounded-lg text-xs font-body font-medium transition-colors flex items-center gap-2 ${
                      selected
                        ? 'bg-white text-black'
                        : 'liquid-glass text-white/80 hover:text-white'
                    }`}
                  >
                    <span aria-hidden="true">{lang.flag}</span>
                    <span className="truncate">{lang.nativeName}</span>
                  </button>
                );
              })}
            </div>
            <a
              href="#contact"
              onClick={closeMobile}
              className="btn-liquid w-full text-center justify-center"
            >
              {t('contact.title')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
