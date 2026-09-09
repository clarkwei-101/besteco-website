import { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: 'zh-CN', locale: 'zh_CN', href: 'https://www.bestinc.com.hk/zh/' },
  { code: 'zh-TW', locale: 'zh_TW', href: 'https://www.bestinc.com.hk/zh-tw/' },
  { code: 'en-US', locale: 'en_US', href: 'https://www.bestinc.com.hk/en/' },
  { code: 'ja-JP', locale: 'ja_JP', href: 'https://www.bestinc.com.hk/ja/' },
  { code: 'ko-KR', locale: 'ko_KR', href: 'https://www.bestinc.com.hk/ko/' },
  { code: 'ar-SA', locale: 'ar_SA', href: 'https://www.bestinc.com.hk/ar/', dir: 'rtl' },
  { code: 'de-DE', locale: 'de_DE', href: 'https://www.bestinc.com.hk/de/' },
  { code: 'fr-FR', locale: 'fr_FR', href: 'https://www.bestinc.com.hk/fr/' },
  { code: 'es-ES', locale: 'es_ES', href: 'https://www.bestinc.com.hk/es/' },
  { code: 'pt-BR', locale: 'pt_BR', href: 'https://www.bestinc.com.hk/pt/' },
  { code: 'it-IT', locale: 'it_IT', href: 'https://www.bestinc.com.hk/it/' },
  { code: 'nl-NL', locale: 'nl_NL', href: 'https://www.bestinc.com.hk/nl/' },
  { code: 'pl-PL', locale: 'pl_PL', href: 'https://www.bestinc.com.hk/pl/' },
  { code: 'tr-TR', locale: 'tr_TR', href: 'https://www.bestinc.com.hk/tr/' },
  { code: 'vi-VN', locale: 'vi_VN', href: 'https://www.bestinc.com.hk/vi/' },
];

const KEYWORDS_CN = '以竹代塑, 生物基新材料, 甘蔗渣包装, 竹纤维, 纸塑餐具, 可降解包装, 可堆肥餐具, 环保包装, 可持续发展, ESG';
const KEYWORDS_EN = 'biodegradable packaging, sugarcane bagasse, bamboo fiber, pulp molding, eco-friendly tableware, compostable containers, sustainable packaging China, molded fiber packaging, eco packaging supplier';
const SITE_URL = 'https://www.bestinc.com.hk';
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const SeoMeta: React.FC = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;
  const currentLangData = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[2];

  const isCn = currentLang.startsWith('zh');
  const isEn = currentLang.startsWith('en');

  const canonicalPath = currentLang === 'en-US' ? 'en' : currentLang.split('-')[0];
  const canonicalUrl = `${SITE_URL}/${canonicalPath}/`;

  const title = isEn || !isCn
    ? 'BestEco | Sustainable Packaging Solutions'
    : '百市生态 | 可持续环保包装解决方案';

  const description = isEn
    ? 'BestEco by Best Inc (HK: 9269) delivers innovative sustainable packaging: sugarcane bagasse containers, bamboo fiber packaging, and molded pulp products for global brands. ISO certified, eco-friendly solutions.'
    : '百市生态（香港上市 9269）提供创新可持续包装：甘蔗渣容器、竹纤维包装、纸塑产品。服务全球品牌，ISO认证，环保解决方案领导者。';

  // Schema.org JSON is expensive to stringify — cache per language
  const organizationSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'BestEco',
      alternateName: '百市生态',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description: isEn
        ? 'Leading sustainable packaging solutions provider specializing in biodegradable, compostable packaging products made from sugarcane bagasse, bamboo fiber, and molded pulp.'
        : '领先可持续包装解决方案提供商，专注于以甘蔗渣、竹纤维、纸塑为原料的可降解、可堆肥包装产品。',
      foundingDate: '2018',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hong Kong',
        addressCountry: 'HK',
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
    [isEn]
  );

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={isCn ? KEYWORDS_CN : KEYWORDS_EN} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content="BestEco - Best Inc." />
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
      <meta name="twitter:creator" content="@BestEco" />

      {/* Alternate language versions */}
      {LANGUAGES.map((lang) => (
        <link
          key={`hreflang-${lang.code}`}
          rel="alternate"
          hrefLang={lang.code.toLowerCase()}
          href={lang.href}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/en/`} />

      {/* og:locale:alternate for broader crawler support */}
      {LANGUAGES.map((lang) => (
        <meta
          key={`locale-${lang.code}`}
          property="og:locale:alternate"
          content={lang.locale}
        />
      ))}

      {/* Structured Data - Organization */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
    </Helmet>
  );
};

export default SeoMeta;
