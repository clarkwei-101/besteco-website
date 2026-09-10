import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Default-locale is bundled with the main chunk so the first paint
// is never blocked by a network round-trip. Other locales are split
// into separate chunks and loaded only when the user picks them.
import zhCN from './locales/zh-CN.json';

const languages = [
  { code: 'zh-CN', name: '简体中文', nativeName: '简体中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'zh-TW', name: '繁體中文', nativeName: '繁體中文', flag: '🇭🇰', dir: 'ltr' },
  { code: 'en-US', name: 'English', nativeName: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'ja-JP', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko-KR', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', dir: 'ltr' },
  { code: 'es-ES', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr-FR', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de-DE', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'pt-BR', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', dir: 'ltr' },
  { code: 'ru-RU', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  { code: 'ar-SA', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'hi-IN', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'th-TH', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭', dir: 'ltr' },
  { code: 'vi-VN', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳', dir: 'ltr' },
  { code: 'id-ID', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
] as const;

export { languages };

export type LanguageCode = (typeof languages)[number]['code'];

// Map locale code → dynamic import (split into separate chunks).
const lazyLocales: Partial<Record<LanguageCode, () => Promise<{ default: Record<string, unknown> }>>> = {
  'zh-TW': () => import('./locales/zh-TW.json'),
  'en-US': () => import('./locales/en-US.json'),
  'ja-JP': () => import('./locales/ja-JP.json'),
  'ko-KR': () => import('./locales/ko-KR.json'),
  'es-ES': () => import('./locales/es-ES.json'),
  'fr-FR': () => import('./locales/fr-FR.json'),
  'de-DE': () => import('./locales/de-DE.json'),
  'pt-BR': () => import('./locales/pt-BR.json'),
  'ru-RU': () => import('./locales/ru-RU.json'),
  'ar-SA': () => import('./locales/ar-SA.json'),
  'hi-IN': () => import('./locales/hi-IN.json'),
  'th-TH': () => import('./locales/th-TH.json'),
  'vi-VN': () => import('./locales/vi-VN.json'),
  'id-ID': () => import('./locales/id-ID.json'),
};

const resources = {
  'zh-CN': { translation: zhCN },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'zh-CN',
    supportedLngs: languages.map((l) => l.code),
    interpolation: {
      escapeValue: false,
    },
    detection: {
      // URL query param wins over localStorage and navigator so users can
      // deep-link a locale (and our language switcher can update ?lang=).
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      caches: ['localStorage'],
    },
  });

/**
 * Dynamically load a locale chunk and register it with i18next.
 * Concurrent calls for the same locale share the same Promise so we
 * never load the same chunk twice.
 */
const inFlight = new Map<LanguageCode, Promise<void>>();

export const loadLocale = async (code: LanguageCode): Promise<void> => {
  if (i18n.hasResourceBundle(code, 'translation')) return;
  const loader = lazyLocales[code];
  if (!loader) return;
  const pending = inFlight.get(code);
  if (pending) return pending;
  const p = loader()
    .then((mod) => {
      i18n.addResourceBundle(code, 'translation', mod.default, true, true);
    })
    .catch((err) => {
      console.warn(`[i18n] Failed to load locale "${code}":`, err);
    })
    .finally(() => {
      inFlight.delete(code);
    });
  inFlight.set(code, p);
  return p;
};

// Prefetch the locale the detector picked so we don't show fallback strings
// for users whose browser language is one of the lazy ones. i18next's
// LanguageDetector only sets i18n.language during init(); it does NOT
// load the bundle. We kick off the dynamic import and then explicitly
// re-run changeLanguage once the bundle lands, so all `useTranslation`
// consumers get a real `languageChanged` event and re-render in the
// target locale.
const detected = i18n.language;
if (detected && detected !== 'zh-CN' && lazyLocales[detected as LanguageCode]) {
  void loadLocale(detected as LanguageCode).then(() => {
    // changeLanguage bails out early when the requested language is the
    // current one, so it does not fire `languageChanged` for consumers
    // already mounted at boot. Manually emit the event so all
    // `useTranslation` hooks re-resolve keys against the freshly-loaded
    // bundle instead of rendering the zh-CN fallback forever.
    i18n.emit('languageChanged', detected);
  });
}

// Wrap changeLanguage to preload the chunk before switching. The
// overload is preserved so the rest of the codebase can keep using
// i18n.changeLanguage with the original signature.
type ChangeLanguageCallback = (err: unknown, t: unknown) => void;
const originalChange = i18n.changeLanguage.bind(i18n);
const wrappedChange = async (
  lng?: string,
  callback?: ChangeLanguageCallback
): Promise<unknown> => {
  if (lng && lng !== 'zh-CN' && lazyLocales[lng as LanguageCode]) {
    await loadLocale(lng as LanguageCode);
  }
  return new Promise((resolve) => {
    originalChange(lng, ((err: unknown, t: unknown) => {
      callback?.(err, t);
      resolve(t);
    }) as never);
  });
};
i18n.changeLanguage = wrappedChange as typeof i18n.changeLanguage;

// Note: previously we monkey-patched `i18n.t` to auto-add `returnObjects: true`
// for keys with object suffixes. That broke legitimate string-typed keys and
// masked type errors. Components that need objects should use the dedicated
// `useTranslationObject` hook which does it explicitly.

export default i18n;
