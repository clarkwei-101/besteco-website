/** Shared hero video URL — used by both the Hero and Contact sections. */
export const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4';

export const SITE = {
  brand: {
    name: '百市生态',
    short: 'BE',
    fullName: '百市生态产业链（深圳）有限公司',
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
    // Used by About section background
    bgImages: [
      '/media/hero/banner4.jpg',
      '/media/hero/banner5.jpg',
      '/media/hero/banner1.jpg',
    ],
  },
  about: {
    // About section background uses banner1
    bgImage: '/media/hero/banner1.jpg',
    factoryImage: '/media/factory/sy_gy.jpg',
  },
  products: {
    images: [
      '/media/products/cup-lid-full.jpg',
      '/media/products/cup-full.jpg',
      '/media/products/plate-full.jpg',
      '/media/products/board-full.jpg',
    ],
  },
  certificates: {
    // Certificates section background uses banner4
    bgImage: '/media/hero/banner4.jpg',
    certImageBase: '/media/showcase/',
  },
  contact: {
    // Contact section background uses banner5 (index 1 of hero bgImages)
    bgImage: '/media/hero/banner5.jpg',
    info: {
      phone: '19075380186',
      email: 'besteco.info@bestinc.com.hk',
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