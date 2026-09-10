import { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: 'zh-CN', locale: 'zh_CN' },
  { code: 'zh-TW', locale: 'zh_TW' },
  { code: 'en-US', locale: 'en_US' },
  { code: 'ja-JP', locale: 'ja_JP' },
  { code: 'ko-KR', locale: 'ko_KR' },
  { code: 'ar-SA', locale: 'ar_SA', dir: 'rtl' },
  { code: 'de-DE', locale: 'de_DE' },
  { code: 'fr-FR', locale: 'fr_FR' },
  { code: 'es-ES', locale: 'es_ES' },
  { code: 'pt-BR', locale: 'pt_BR' },
  { code: 'ru-RU', locale: 'ru_RU' },
  { code: 'hi-IN', locale: 'hi_IN' },
  { code: 'th-TH', locale: 'th_TH' },
  { code: 'vi-VN', locale: 'vi_VN' },
  { code: 'id-ID', locale: 'id_ID' },
];

// The production canonical URL. After deployment this stays constant;
// dynamic locales use the ?lang= query parameter for hreflang.
const SITE_URL = 'https://www.besteco.com.hk';
const OG_IMAGE = `${SITE_URL}/og-image.svg`;

const SeoMeta: React.FC = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const currentLangData = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[2];

  // Canonical always points at the bare homepage — the locale switcher
  // appends ?lang= for hreflang duplicates but the canonical URL is the
  // language-agnostic homepage so search engines don't de-duplicate it.
  const canonicalUrl = SITE_URL + '/';

  const title = t('seo.title', {
    defaultValue: currentLang.startsWith('zh')
      ? '百市生态 | 可持续环保包装解决方案'
      : 'BestEco | Sustainable Packaging Solutions',
  });
  const description = t('seo.description', {
    defaultValue: currentLang.startsWith('zh')
      ? '百市生态（香港上市 9269）提供创新可持续包装：甘蔗渣容器、竹纤维包装、纸塑产品。'
      : 'BestEco by Best Inc (HK: 9269) delivers innovative sustainable packaging: sugarcane bagasse containers, bamboo fiber packaging, and molded pulp products.',
  });
  const keywords = t('seo.keywords', {
    defaultValue: currentLang.startsWith('zh')
      ? '以竹代塑, 生物基新材料, 甘蔗渣包装, 竹纤维, 纸塑餐具'
      : 'biodegradable packaging, sugarcane bagasse, bamboo fiber, pulp molding, eco-friendly tableware',
  });

  // Schema.org JSON — memoized per language so we don't re-stringify on
  // every render.
  const organizationSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'BestEco',
      alternateName: '百市生态',
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      description,
      foundingDate: '2018',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Shenzhen',
        addressRegion: 'Guangdong',
        addressCountry: 'CN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'besteco.info@bestinc.com.hk',
        contactType: 'customer service',
      },
      sameAs: [
        'https://www.linkedin.com/company/besteco',
      ],
    }),
    [description]
  );

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="author" content="BestEco — Best Inc." />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="BestEco" />
      <meta property="og:locale" content={currentLangData.locale} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:site" content="@BestEco" />

      {/* hreflang alternates — every locale gets a URL with ?lang= so
          search engines serve the correct translation to each region. */}
      {LANGUAGES.map((lang) => (
        <link
          key={`hreflang-${lang.code}`}
          rel="alternate"
          hrefLang={lang.code.toLowerCase()}
          href={`${SITE_URL}/?lang=${lang.code}`}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/?lang=en-US`} />

      {/* Structured Data — Organization */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
    </Helmet>
  );
};

export default SeoMeta;
