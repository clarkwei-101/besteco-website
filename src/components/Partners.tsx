import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject } from '@/hooks';
import { SITE } from '@/content';

interface BrandEntry { name: string }

/**
 * Partners — real brand logos + cert badges from besteco.com.hk
 * Eco green color palette throughout.
 *
 * Brand / supplier names live in i18n (`partners.brands.*`) so each locale
 * renders the localized label; image paths stay in content.ts.
 */
const Partners: React.FC = () => {
  const { t } = useTranslation();
  const certNames = useTranslationObject<BrandEntry[]>('partners.brands.certLogos') ?? [];
  const supplierNames = useTranslationObject<BrandEntry[]>('partners.brands.supplierLogos') ?? [];

  const certLogos = SITE.partners.certLogos.map((brand, i) => ({
    name: certNames[i]?.name ?? certNames[i]?.['name'] ?? '',
    file: brand.file,
  }));
  const supplierLogos = SITE.partners.supplierLogos.map((brand, i) => ({
    name: supplierNames[i]?.name ?? supplierNames[i]?.['name'] ?? '',
    file: brand.file,
  }));

  return (
    <section
      id="partners"
      className="relative min-h-screen overflow-hidden bg-forest-950 scroll-mt-20"
    >
      {/* Real factory banner background */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <img
          src={SITE.about.productsLineImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 eco-veins opacity-30 pointer-events-none" />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header */}
        <motion.div
          {...fadeUp}
          className="flex items-center gap-3 mb-8"
        >
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('partners.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-sage-500/25" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
            {t('partners.subtitle')}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 mb-12 md:mb-16">
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="lg:col-span-7 text-[clamp(2rem,5vw,4.25rem)] font-display text-white tracking-[-0.04em] leading-[0.95] headline-safe whitespace-pre-line max-w-[18ch]"
          >
            {t('partners.title')}
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-sage-500/20 text-sm md:text-base text-sage-100/85 font-body font-light leading-snug max-w-[44ch] self-end"
          >
            {t('partners.description')}
          </motion.p>
        </div>

        {/* Real brand logos — 8-col grid */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-end justify-between mb-6 border-t border-sage-500/25 pt-5">
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('partners.brandPartners')}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
              {certLogos.length} {t('partners.brandPartnersCount')}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-px bg-sage-500/15">
            {certLogos.map((brand, i) => (
              <motion.div
                key={`${brand.name}-${brand.file}`}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.5 + i * 0.04 }}
                className="group bg-forest-950 aspect-[4/3] flex flex-col items-center justify-center p-3 hover:bg-forest-800 transition-colors"
                title={brand.name}
              >
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-white">
                  <img
                    src={`/media/partners-real/${brand.file}`}
                    alt={brand.name}
                    loading="lazy"
                    className="max-w-[80%] max-h-[70%] w-auto h-auto object-contain"
                    style={{ filter: 'brightness(1.02)' }}
                  />
                </div>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-eyebrow text-sage-400/65 text-center line-clamp-1 w-full">
                  {brand.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Real supplier & research partners */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-end justify-between mb-6 border-t border-sage-500/25 pt-5">
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('partners.supplyTitle')}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
              {supplierLogos.length} {t('partners.supplyCount')}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px bg-sage-500/15">
            {supplierLogos.map((brand, i) => (
              <motion.div
                key={`${brand.name}-${brand.file}`}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.75 + i * 0.05 }}
                className="group bg-forest-950 aspect-[5/4] flex flex-col items-center justify-center p-4 hover:bg-forest-800 transition-colors"
                title={brand.name}
              >
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-white">
                  <img
                    src={`/media/partners-real/${brand.file}`}
                    alt={brand.name}
                    loading="lazy"
                    className="max-w-[80%] max-h-[70%] w-auto h-auto object-contain"
                  />
                </div>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-eyebrow text-sage-400/65 text-center line-clamp-1 w-full">
                  {brand.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Three categories — editorial row */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.9 }}
          className="border-t border-sage-500/25 pt-8"
        >
          <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-6 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('partners.networkTitle')}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-x-10">
            <div className="border-t border-sage-500/25 pt-5">
              <div className="flex items-baseline justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
                  {t('partners.brandRow.label')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
                  {t('partners.brandRow.count')}
                </span>
              </div>
              <p className="text-base md:text-lg font-display text-white tracking-[-0.02em] leading-snug">
                {t('partners.brandRow.names')}
              </p>
              <p className="text-xs md:text-sm text-sage-100/70 font-body font-light leading-snug mt-3">
                {t('partners.brandRow.desc')}
              </p>
            </div>

            <div className="border-t border-sage-500/25 pt-5">
              <div className="flex items-baseline justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
                  {t('partners.supplyRow.label')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
                  {t('partners.supplyRow.count')}
                </span>
              </div>
              <p className="text-base md:text-lg font-display text-white tracking-[-0.02em] leading-snug">
                {t('partners.supplyRow.names')}
              </p>
              <p className="text-xs md:text-sm text-sage-100/70 font-body font-light leading-snug mt-3">
                {t('partners.supplyRow.desc')}
              </p>
            </div>

            <div className="border-t border-sage-500/25 pt-5">
              <div className="flex items-baseline justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
                  {t('partners.reachRow.label')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
                  {t('partners.reachRow.count')}
                </span>
              </div>
              <p className="text-base md:text-lg font-display text-white tracking-[-0.02em] leading-snug">
                {t('partners.reachRow.names')}
              </p>
              <p className="text-xs md:text-sm text-sage-100/70 font-body font-light leading-snug mt-3">
                {t('partners.reachRow.desc')}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer line */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 1.05 }}
          className="mt-12 flex items-center justify-between font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65"
        >
          <span className="flex items-center gap-2">
            <span className="eco-leaf-icon text-sage-400" />
            {t('partners.endOfPartners')}
          </span>
          <span>{t('news.nextSection')}</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;