import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { languages } from '@/i18n';
import ThemeToggle from './ThemeToggle';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const navItems = [
    { key: 'about', href: '#about' },
    { key: 'products', href: '#products' },
    { key: 'advantages', href: '#advantages' },
    { key: 'partners', href: '#partners' },
    { key: 'news', href: '#news' },
    { key: 'certificates', href: '#certificates' },
    { key: 'faq', href: '#faq' },
    { key: 'contact', href: '#contact' },
  ];

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setIsLangOpen(false);
  };

  return (
    <nav className="nav-glass fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3">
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
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="lang-selector flex items-center space-x-2"
            >
              <span className="text-lg">{languages.find(l => l.code === i18n.language)?.code.split('-')[1] || 'CN'}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-48 glass-card py-2 animate-fade-in">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full text-left px-4 py-2 hover:bg-white/10 transition-colors ${
                      i18n.language === lang.code ? 'text-eco-green' : 'text-white'
                    }`}
                  >
                    <span className="text-sm">{lang.nativeName}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="#contact" className="btn-liquid text-sm">
            {t('contact.title')}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2"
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
        <div className="md:hidden mt-4 -mx-4 md:-mx-8 glass-card p-6 animate-fade-in flex flex-col gap-1 shadow-2xl">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block w-full py-3 px-2 text-base text-gray-200 hover:text-white hover:bg-white/5 rounded-lg transition-colors border-b border-white/10 last:border-0"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
          <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
            <select
              value={i18n.language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="lang-selector w-full"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName}
                </option>
              ))}
            </select>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="btn-liquid w-full text-center block"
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
