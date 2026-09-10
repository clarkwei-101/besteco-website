import { useRef, useState, useEffect, useMemo, KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { languages } from '@/i18n';
import { useClickOutside } from '@/hooks';
import ThemeToggle from './ThemeToggle';

// Routes the top nav can navigate to. Each maps the i18n key to a real
// /subpage so the browser URL actually changes (e.g. /products).
const navItems = [
  { key: 'about', path: '/about' },
  { key: 'products', path: '/products' },
  { key: 'advantages', path: '/advantages' },
  { key: 'team', path: '/team' },
  { key: 'showcase', path: '/showcase' },
  { key: 'partners', path: '/partners' },
  { key: 'news', path: '/news' },
  { key: 'certificates', path: '/certificates' },
  { key: 'contact', path: '/contact' },
] as const;

// Group the 15 supported languages by script family so the dropdown
// reads as a coherent list instead of a flat alphabet soup. RTL
// languages stay grouped together and use the document `dir` attribute
// to flip the chevron.
const LANGUAGE_GROUPS: { label: string; codes: string[] }[] = [
  {
    label: '中文',
    codes: ['zh-CN', 'zh-HK'],
  },
  {
    label: 'English',
    codes: ['en-US'],
  },
  {
    label: '日本語 / 한국어',
    codes: ['ja-JP', 'ko-KR'],
  },
  {
    label: 'Español / Português',
    codes: ['es-ES', 'pt-BR'],
  },
  {
    label: 'Français / Deutsch',
    codes: ['fr-FR', 'de-DE'],
  },
  {
    label: 'العربية / हिन्दी',
    codes: ['ar-SA', 'hi-IN'],
  },
  {
    label: 'ภาษาไทย / Tiếng Việt / Bahasa',
    codes: ['th-TH', 'vi-VN', 'id-ID'],
  },
  {
    label: 'Русский',
    codes: ['ru-RU'],
  },
];

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const langRef = useRef<HTMLDivElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const langButtonRef = useRef<HTMLButtonElement | null>(null);

  useClickOutside(langRef, () => setIsLangOpen(false), isLangOpen);
  useClickOutside(mobileRef, () => setIsOpen(false), isOpen);

  const currentLang = useMemo(
    () => languages.find((l) => l.code === i18n.language) ?? languages[0],
    [i18n.language]
  );
  const currentShort = currentLang.code.split('-')[1] ?? currentLang.code.toUpperCase();

  const handleLanguageChange = async (langCode: string) => {
    setIsLangOpen(false);
    // Move focus back to the language toggle button so keyboard users
    // don't lose their place after activating a listbox option.
    langButtonRef.current?.focus();
    await i18n.changeLanguage(langCode);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', langCode);
    window.history.replaceState({}, '', url.toString());
  };

  // Keyboard support on the language listbox: ↑ ↓ Enter / Esc.
  const onLangListKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      setIsLangOpen(false);
      langButtonRef.current?.focus();
    }
  };

  // Close the mobile menu whenever the route changes (including when
  // the user taps the currently-active link).
  const location = useLocation();
  useEffect(() => {
    setIsOpen(false);
    setIsLangOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path;
  };

  const isRTL = currentLang.dir === 'rtl';

  return (
    <nav className="nav-glass fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo — full besteco logo from real product photos */}
        <Link
          to="/"
          className="flex items-center"
          aria-label={t('footer.company', { defaultValue: 'BestEco home' })}
        >
          <img
            src="/media/products-real/logo.png"
            alt={t('common.brandAlt')}
            className="h-10 md:h-12 w-auto object-contain drop-shadow-sm"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-7">
          {navItems.map((item) => (
            <Link
              key={item.key}
              to={item.path}
              className={`relative group text-sm font-body transition-colors duration-300 ${
                isActive(item.path)
                  ? 'text-sage-300'
                  : 'text-sage-100/70 hover:text-sage-300'
              }`}
            >
              {t(`nav.${item.key}`)}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-sage-400 to-leaf-400 transition-all duration-300 ${
                  isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Language Selector & Theme Toggle */}
        <div className="hidden md:flex items-center space-x-3">
          <ThemeToggle />

          {/* Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              ref={langButtonRef}
              type="button"
              onClick={() => setIsLangOpen((v) => !v)}
              className="lang-selector"
              aria-haspopup="listbox"
              aria-expanded={isLangOpen}
              aria-label={t('lang.switch', { defaultValue: 'Language' })}
            >
              <span aria-hidden="true">{currentLang.flag}</span>
              <span>{currentShort}</span>
              <svg
                className="chev w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={{ transform: isRTL ? 'scaleX(-1)' : undefined }}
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
                aria-label={t('lang.switch', { defaultValue: 'Language' })}
                onKeyDown={onLangListKeyDown}
                className="absolute right-0 mt-2 w-72 max-h-[70vh] overflow-y-auto glass-card py-2 animate-fade-in z-50"
              >
                {LANGUAGE_GROUPS.map((group) => (
                  <div key={group.label} className="px-2 py-1">
                    <div className="px-2 py-1 font-mono text-[9px] uppercase tracking-eyebrow text-white/35">
                      {group.label}
                    </div>
                    {group.codes.map((code) => {
                      const lang = languages.find((l) => l.code === code);
                      if (!lang) return null;
                      const selected = i18n.language === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => handleLanguageChange(lang.code)}
                          className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center gap-3 transition-colors hover:bg-sage-500/10 ${
                            selected ? 'text-sage-400' : 'text-white'
                          }`}
                        >
                          <span className="text-base" aria-hidden="true">{lang.flag}</span>
                          <span className="text-sm flex-1">{lang.nativeName}</span>
                          {selected && (
                            <svg
                              className="w-4 h-4 text-sage-400"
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
                ))}
              </div>
            )}
          </div>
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
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          ref={mobileRef}
          className="md:hidden mt-4 -mx-4 md:-mx-8 glass-card p-6 animate-fade-in flex flex-col gap-1 shadow-2xl max-h-[80vh] overflow-y-auto"
        >
          {navItems.map((item) => (
            <Link
              key={item.key}
              to={item.path}
              className={`block w-full py-3 px-2 text-base rounded-lg transition-colors border-b border-white/10 last:border-0 ${
                isActive(item.path)
                  ? 'text-sage-300 bg-sage-500/10'
                  : 'text-sage-100/85 hover:text-sage-300 hover:bg-sage-500/10'
              }`}
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-3">
            <ThemeToggle />
            <select
              value={i18n.language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              aria-label={t('lang.switch', { defaultValue: 'Language' })}
              className="flex-1 bg-white/[0.04] border border-white/10 rounded-full px-3 py-2 text-xs text-white"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-forest-900">
                  {lang.flag} {lang.nativeName}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
