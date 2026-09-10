import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const RTL_LANGS = new Set(['ar-SA', 'he-IL', 'fa-IR']);

/**
 * Sync the document `<html lang>` and `dir` attributes with the
 * currently-active i18next language so screen-readers and search
 * engines see the correct language for the rendered page.
 *
 * The inline pre-hydration script in `index.html` already set the lang
 * attribute from localStorage / navigator.language to avoid FOUC.
 * This hook then keeps it in sync once i18next finishes initializing
 * or the user switches languages.
 */
export function useRouteLangSync(): void {
  const { i18n } = useTranslation();
  useEffect(() => {
    const apply = (lng: string) => {
      const el = document.documentElement;
      el.setAttribute('lang', lng);
      el.setAttribute('dir', RTL_LANGS.has(lng) ? 'rtl' : 'ltr');
    };
    apply(i18n.language || 'zh-CN');
    const handler = (lng: string) => apply(lng);
    i18n.on('languageChanged', handler);
    return () => {
      i18n.off('languageChanged', handler);
    };
  }, [i18n]);
}

export default useRouteLangSync;
