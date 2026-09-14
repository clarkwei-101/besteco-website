import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// All locales are bundled eagerly so there are no network round-trips on
// language switch and no SSR/hydration race conditions.  The total
// uncompressed size of all 15 locales is ~494 KB (~148 KB gzipped), which
// is an acceptable trade-off for instant, reliable language switching.
import zhCN from './locales/zh-CN.json';
import zhHK from './locales/zh-HK.json';
import enUS from './locales/en-US.json';
import jaJP from './locales/ja-JP.json';
import koKR from './locales/ko-KR.json';
import esES from './locales/es-ES.json';
import frFR from './locales/fr-FR.json';
import deDE from './locales/de-DE.json';
import ptBR from './locales/pt-BR.json';
import ruRU from './locales/ru-RU.json';
import arSA from './locales/ar-SA.json';
import hiIN from './locales/hi-IN.json';
import thTH from './locales/th-TH.json';
import viVN from './locales/vi-VN.json';
import idID from './locales/id-ID.json';

export const languages = [
  { code: 'zh-CN', name: '简体中文', nativeName: '简体中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'zh-HK', name: '繁體中文', nativeName: '繁體中文', flag: '🇭🇰', dir: 'ltr' },
  { code: 'en-US', name: 'English',    nativeName: 'English',    flag: '🇺🇸', dir: 'ltr' },
  { code: 'ja-JP', name: 'Japanese',   nativeName: '日本語',     flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko-KR', name: 'Korean',     nativeName: '한국어',     flag: '🇰🇷', dir: 'ltr' },
  { code: 'es-ES', name: 'Spanish',     nativeName: 'Español',    flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr-FR', name: 'French',      nativeName: 'Français',   flag: '🇫🇷', dir: 'ltr' },
  { code: 'de-DE', name: 'German',      nativeName: 'Deutsch',    flag: '🇩🇪', dir: 'ltr' },
  { code: 'pt-BR', name: 'Portuguese',  nativeName: 'Português', flag: '🇧🇷', dir: 'ltr' },
  { code: 'ru-RU', name: 'Russian',     nativeName: 'Русский',   flag: '🇷🇺', dir: 'ltr' },
  { code: 'ar-SA', name: 'Arabic',      nativeName: 'العربية',   flag: '🇸🇦', dir: 'rtl' },
  { code: 'hi-IN', name: 'Hindi',       nativeName: 'हिन्दी',    flag: '🇮🇳', dir: 'ltr' },
  { code: 'th-TH', name: 'Thai',        nativeName: 'ไทย',       flag: '🇹🇭', dir: 'ltr' },
  { code: 'vi-VN', name: 'Vietnamese',  nativeName: 'Tiếng Việt',flag: '🇻🇳', dir: 'ltr' },
  { code: 'id-ID', name: 'Indonesian',  nativeName: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

const resources = {
  'zh-CN': { translation: zhCN },
  'zh-HK': { translation: zhHK },
  'en-US': { translation: enUS },
  'ja-JP': { translation: jaJP },
  'ko-KR': { translation: koKR },
  'es-ES': { translation: esES },
  'fr-FR': { translation: frFR },
  'de-DE': { translation: deDE },
  'pt-BR': { translation: ptBR },
  'ru-RU': { translation: ruRU },
  'ar-SA': { translation: arSA },
  'hi-IN': { translation: hiIN },
  'th-TH': { translation: thTH },
  'vi-VN': { translation: viVN },
  'id-ID': { translation: idID },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    // Default for foreign-trade audience. New visitors without an explicit
    // choice (URL ?lang=, localStorage cache) land on English.
    fallbackLng: 'en-US',
    supportedLngs: languages.map((l) => l.code),
    interpolation: {
      escapeValue: false,
    },
    detection: {
      // Explicit user choice only: URL query (?lang=) wins, then the
      // persisted localStorage choice. We deliberately omit `navigator`
      // so brand-new visitors whose OS/browser is set to Chinese still
      // land on English — the audience for this site is international.
      order: ['querystring', 'localStorage'],
      lookupQuerystring: 'lang',
      // Bumped key from `i18nextLng` to `i18nextLng_v2` so visitors whose
      // browsers silently cached a `zh-CN` choice from the navigator
      // detector get a fresh English default after this rollout.
      lookupLocalStorage: 'i18nextLng_v2',
      caches: ['localStorage'],
    },
  });

export default i18n;
