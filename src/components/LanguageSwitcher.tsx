import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { languages } from '@/i18n';
import { Globe } from './Icons';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = languages.find((l) => l.code === i18n.language) ?? languages[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="liquid-glass h-12 rounded-full pl-3 pr-4 flex items-center gap-2 text-white/90 hover:text-white text-sm font-body"
        aria-label="Switch language"
      >
        <Globe size={16} />
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden md:inline">{current.nativeName}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="liquid-glass-strong absolute right-0 top-14 w-56 rounded-2xl p-2 z-50"
            style={{
              maxHeight: 'min(70vh, 480px)',
              overflowY: 'auto',
            }}
          >
            {languages.map((lang) => {
              const active = lang.code === i18n.language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    i18n.changeLanguage(lang.code);
                    document.documentElement.dir = lang.dir;
                    document.documentElement.lang = lang.code;
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-body transition-colors ${
                    active
                      ? 'bg-white text-black'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <span className="text-base leading-none">{lang.flag}</span>
                  <span className="flex-1 text-left">{lang.nativeName}</span>
                  {active && (
                    <span className="text-[10px] tracking-widest uppercase">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;