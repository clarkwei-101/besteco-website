/** Shared hero video URL — used by both the Hero and Contact sections. */
export const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4';

/** About section background video — second clip from the same CloudFront set. */
export const ABOUT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_093722_ccfc7ebf-182f-419f-8a62-2dc02db7dd9d.mp4';

export const CAPABILITIES_VIDEO = HERO_VIDEO;
export const ADVANTAGES_VIDEO = ABOUT_VIDEO;
export const PARTNERS_VIDEO = HERO_VIDEO;
export const NEWS_VIDEO = ABOUT_VIDEO;
export const CERTIFICATES_VIDEO = ABOUT_VIDEO;

export const SITE = {
  brand: {
    name: 'BestEco',
    short: 'BE',
    fullName: 'BestEco Industrial Chain (Shenzhen) Co., Ltd.',
  },
  nav: [
    { id: 'about', labelKey: 'nav.about' },
    { id: 'capabilities', labelKey: 'nav.products' },
    { id: 'advantages', labelKey: 'nav.advantages' },
    { id: 'partners', labelKey: 'nav.partners' },
    { id: 'news', labelKey: 'nav.news' },
    { id: 'certificates', labelKey: 'nav.certificates' },
    { id: 'contact', labelKey: 'nav.contact' },
  ],
  hero: {
    bgImages: [
      '/media/factory-real/banner1.jpg',
      '/media/factory-real/banner2.jpg',
      '/media/factory-real/banner3.jpg',
    ],
    heroImage: '/media/factory-real/banner2.jpg',
  },
  about: {
    bgImage: '/media/factory-real/banner1.jpg',
    factoryImage: '/media/factory-real/factory-longyan.jpg',
    rawMaterialImage: '/media/factory-real/raw-material.jpg',
    productsLineImage: '/media/factory-real/products-line.jpg',
    // New real images from besteco
    bambooForest: '/media/factory-real/raw-material.jpg',
    factoryBanner: '/media/factory-real/banner1.jpg',
    productsShowcase: '/media/factory-real/products-line.jpg',
  },
  products: {
    // Real product images from besteco.com.hk — 4 hero cards
    images: [
      '/media/products-real/1-1.jpg',     // 90mm triangular lid (starbucks style)
      '/media/products-real/1-18.jpg',    // 8oz bagasse cup
      '/media/products-real/1-2.jpg',     // 90mm round lid
      '/media/products-real/1-20.jpg',    // square plate
    ],
    // 16-product editorial grid — every photo from besteco.com.hk.
    // Labels and specs live in i18n (`products.extended`); keep just
    // the image path here so each locale can localize the text.
    extended: [
      { src: '/media/products-real/1-1.jpg', i18nKey: '0' },
      { src: '/media/products-real/1-2.jpg', i18nKey: '1' },
      { src: '/media/products-real/1-3.jpg', i18nKey: '2' },
      { src: '/media/products-real/1-10.jpg', i18nKey: '3' },
      { src: '/media/products-real/1-11.jpg', i18nKey: '4' },
      { src: '/media/products-real/1-12.jpg', i18nKey: '5' },
      { src: '/media/products-real/1-13.jpg', i18nKey: '6' },
      { src: '/media/products-real/1-15.jpg', i18nKey: '7' },
      { src: '/media/products-real/1-18.jpg', i18nKey: '8' },
      { src: '/media/products-real/1-19.jpg', i18nKey: '9' },
      { src: '/media/products-real/1-20.jpg', i18nKey: '10' },
      { src: '/media/products-real/1-21.jpg', i18nKey: '11' },
      { src: '/media/products-real/2-1.jpg', i18nKey: '12' },
      { src: '/media/products-real/2-2.jpg', i18nKey: '13' },
      { src: '/media/products-real/1-23-1.jpg', i18nKey: '14' },
      { src: '/media/products-real/1-26.jpg', i18nKey: '15' },
    ],
  },
  bento: {
    hero: '/media/factory-real/factory-longyan.jpg',
    bamboo: '/media/factory-real/raw-material.jpg',
    workshop: '/media/factory-real/banner4.jpg',
    factory: '/media/factory-real/banner3.jpg',
    fiber: '/media/factory-real/products-line.jpg',
    leaf: '/media/factory-real/raw-material.jpg',
    material: '/media/showcase-real/5.jpg',
    worldMap: '/media/showcase-real/ys3.jpg',
  },
  partners: {
    // Brand and supplier logos — names live in i18n (`partners.brands.*`)
    // so each locale can localize the display name while the image file
    // stays the same.
    certLogos: [
      { file: 'h1.jpg' },
      { file: 'h2.jpg' },
      { file: 'h3.jpg' },
      { file: 'h5.jpg' },
      { file: 'h4.jpg' },
      { file: 'h6.jpg' },
      { file: 'h7.jpg' },
      { file: 'h8.jpg' },
      { file: 'h9.jpg' },
      { file: 'h11.jpg' },
      { file: 'h12.jpg' },
      { file: 'h15.jpg' },
      { file: 'h16.jpg' },
      { file: 'h17.jpg' },
      { file: 'h18.jpg' },
      { file: 'h19.jpg' },
    ],
    supplierLogos: [
      { file: 'h21.jpg' },
      { file: 'h13.jpg' },
      { file: 'h14.jpg' },
      { file: 'h20.jpg' },
      { file: 'h10.jpg' },
    ],
  },
  certificates: {
    bgImage: '/media/hero/banner4.jpg',
    certImageBase: '/media/showcase/',
  },
  // Real team photos — only the image paths live in content.ts. Names,
  // roles, and credentials are rendered from i18n (`team.members`) so
  // every locale renders the correct language.
  team: {
    photos: [
      { src: '/media/showcase-real/td1.jpg', tag: 'P.01' },
      { src: '/media/showcase-real/td2.jpg', tag: 'P.02' },
      { src: '/media/showcase-real/td3.jpg', tag: 'P.03' },
      { src: '/media/showcase-real/td4.jpg', tag: 'P.04' },
      { src: '/media/showcase-real/td5.jpg', tag: 'P.05' },
    ],
  },
  // CSR / sugarcane field / eco-activity photography
  showcase: {
    fields: '/media/showcase-real/sy_gy.jpg',          // sugarcane field (Fujian)
    school: '/media/showcase-real/ny_zr.jpg',          // school eco-education activity
    factoryBanner: '/media/factory-real/banner1.jpg', // factory banner
    bambooForest: '/media/factory-real/raw-material.jpg',
    worldMap: '/media/showcase-real/ys3.jpg',          // bamboo fibre world map
    bambooWeave: '/media/showcase-real/ys1.jpg',       // bamboo fibre close-up
    materialBoard: '/media/showcase-real/5.jpg',       // eco-material sample board
  },
  contact: {
    bgImage: '/media/factory-real/banner5.jpg',
    info: {
      phone: '19075380186',
      email: 'besteco.info@bestinc.com.hk',
      secondEmail: 'lena.li@bestinc.com.hk',
    },
  },
  socialLinks: [
    { key: 'wechat', href: '#' },
    { key: 'weibo', href: '#' },
    { key: 'linkedin', href: '#' },
    { key: 'facebook', href: '#' },
    { key: 'instagram', href: '#' },
    { key: 'twitter', href: '#' },
  ],
};

export type SiteContent = typeof SITE;
