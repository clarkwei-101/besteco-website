import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { fadeUp } from '@/lib/motion';
import { SITE } from '@/content';

/**
 * Showcase — real-world scenes from besteco.com.hk
 * - Sugarcane fields (Fujian)
 * - Bamboo forest raw materials
 * - World supply map
 * - School science activity / CSR
 * Theme: paper cream surface alternating with deep forest, sage accents throughout
 */
const Showcase: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-forest-950 scroll-mt-20"
    >
      <div className="absolute inset-0 eco-veins opacity-30 pointer-events-none" />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 py-20 md:py-28">
        {/* Section meta — above the grid, no overlap */}
        <motion.div
          {...fadeUp}
          className="flex flex-wrap items-center gap-3 mb-8 md:mb-10"
        >
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('showcase.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-sage-500/25" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
            {t('showcase.realLabel')}
          </span>
        </motion.div>

        {/* Title + description — 7+5 grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-start mb-12 md:mb-16">
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="lg:col-span-7 text-[clamp(2rem,5vw,4.25rem)] font-display text-white tracking-[-0.04em] leading-[1.0] headline-safe whitespace-pre-line max-w-[18ch]"
          >
            {t('showcase.title')}
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-sage-500/20 text-sm md:text-base text-sage-100/80 font-body font-light leading-relaxed max-w-[44ch]"
          >
            {t('showcase.description')}
          </motion.p>
        </div>

        {/* Bento grid — 5 cells, real photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 auto-rows-[minmax(180px,1fr)]">
          {/* 1. Hero — sugarcane field (large, spans 2 cols x 2 rows) */}
          <motion.figure
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.4 }}
            className="group md:col-span-7 md:row-span-2 relative overflow-hidden bg-forest-900 border border-sage-500/15"
          >
            <img
              src={SITE.showcase.fields}
              alt={t('showcase.source')}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-forest-950/10" />
            <div className="absolute top-5 left-5 font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('showcase.source')}
            </div>
            <figcaption className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
              <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-2">
                {t('showcase.location')}
              </div>
              <h3 className="text-2xl md:text-4xl font-display text-white tracking-[-0.025em] leading-[1.05] headline-safe whitespace-pre-line">
                {t('showcase.headline')}
              </h3>
            </figcaption>
          </motion.figure>

          {/* 2. Bamboo forest — top right */}
          <motion.figure
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.55 }}
            className="group md:col-span-5 md:row-span-1 relative overflow-hidden bg-forest-900 border border-sage-500/15"
          >
            <img
              src={SITE.showcase.bambooForest}
              alt={t('showcase.fibre')}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
            <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
              {t('showcase.fibre')}
            </div>
            <figcaption className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <div className="text-base md:text-lg font-display text-white tracking-[-0.02em]">
                {t('showcase.bambooPulp')}
              </div>
              <p className="text-xs text-sage-100/70 font-body font-light mt-1">
                {t('showcase.fscChain')}
              </p>
            </figcaption>
          </motion.figure>

          {/* 3. Material swatches — middle right */}
          <motion.figure
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.7 }}
            className="group md:col-span-5 md:row-span-1 relative overflow-hidden bg-forest-900 border border-sage-500/15"
          >
            <img
              src={SITE.showcase.materialBoard}
              alt={t('showcase.material')}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
              {t('showcase.material')}
            </div>
            <figcaption className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <div className="text-base md:text-lg font-display text-white tracking-[-0.02em]">
                {t('showcase.formulae')}
              </div>
              <p className="text-xs text-sage-100/70 font-body font-light mt-1">
                {t('showcase.customColour')}
              </p>
            </figcaption>
          </motion.figure>

          {/* 4. World map — full width below */}
          <motion.figure
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.85 }}
            className="group md:col-span-12 md:row-span-1 relative overflow-hidden bg-forest-900 border border-sage-500/15 aspect-[16/5]"
          >
            <img
              src={SITE.showcase.worldMap}
              alt={t('showcase.reach')}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/80 via-forest-950/40 to-transparent" />
            <div className="absolute inset-0 flex items-center px-5 md:px-8">
              <figcaption className="flex-1">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-2 flex items-center gap-2">
                  <span className="eco-leaf-icon" />
                  {t('showcase.reach')}
                </div>
                <h3 className="text-xl md:text-3xl font-display text-white tracking-[-0.025em] leading-tight headline-safe">
                  {t('showcase.continents')}
                </h3>
              </figcaption>
              <div className="hidden md:flex items-center gap-6 shrink-0">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/70 text-right leading-relaxed whitespace-pre-line">
                  {t('showcase.regions')}
                </div>
              </div>
            </div>
          </motion.figure>

          {/* 5. CSR / school — bento bottom-left */}
          <motion.figure
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 1.0 }}
            className="group md:col-span-7 md:row-span-1 relative overflow-hidden bg-forest-900 border border-sage-500/15 aspect-[16/6]"
          >
            <img
              src={SITE.showcase.school}
              alt={t('showcase.community')}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-end justify-between gap-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-1 flex items-center gap-2">
                  <span className="eco-leaf-icon" />
                  {t('showcase.community')}
                </div>
                <div className="text-base md:text-xl font-display text-white tracking-[-0.025em]">
                  {t('showcase.ecoLiteracy')}
                </div>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65 hidden md:block">
                {t('showcase.students')}
              </div>
            </div>
          </motion.figure>

          {/* 6. Bamboo fibre close-up — bottom right */}
          <motion.figure
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 1.15 }}
            className="group md:col-span-5 md:row-span-1 relative overflow-hidden bg-forest-900 border border-sage-500/15 aspect-[16/6]"
          >
            <img
              src={SITE.showcase.bambooWeave}
              alt={t('showcase.fibreDetail')}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-1">
                {t('showcase.fibreDetail')}
              </div>
              <div className="text-base md:text-lg font-display text-white tracking-[-0.02em]">
                {t('showcase.bagasseFibre')}
              </div>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
