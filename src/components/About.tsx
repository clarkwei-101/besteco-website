import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject, useOrdinalLabel } from '@/hooks';
import { SITE } from '@/content';

interface Pillar { label: string; title: string }

/**
 * About — editorial manifesto with real factory imagery
 * - Light eco paper surface for "about" section (less dark, more editorial)
 * - Left: editorial headline + description
 * - Right: 283 big mono number + sub stats
 * - Below: 3 pillars as numbered editorial rows
 * - Bottom: factory photo + raw material photo + products line (real images)
 */
const About: React.FC = () => {
  const { t } = useTranslation();
  const pillars = useTranslationObject<Pillar[]>('about.pillars') ?? [];
  const label0 = useOrdinalLabel('pillar', 0);
  const label1 = useOrdinalLabel('pillar', 1);
  const label2 = useOrdinalLabel('pillar', 2);
  const pillarLabels = [label0, label1, label2];

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden scroll-mt-20"
      style={{ background: 'var(--paper)' }}
    >
      {/* Subtle leaf veins pattern overlay */}
      <div className="absolute inset-0 eco-veins opacity-50 pointer-events-none" style={{ filter: 'invert(1)' }} />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Top meta — sage accent on paper */}
        <motion.div
          {...fadeUp}
          className="flex items-center gap-3 mb-10 md:mb-14"
        >
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('about.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-forest-800/20" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55">
            {t('about.factory.location')}
          </span>
        </motion.div>

        {/* Main split: editorial headline + giant number */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
          <div className="lg:col-span-7">
            <motion.h2
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="text-[clamp(2.25rem,5.5vw,4.75rem)] font-display text-forest-950 tracking-[-0.04em] leading-[0.95] headline-safe whitespace-pre-line max-w-[18ch]"
            >
              {t('about.title')}
            </motion.h2>

            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.35 }}
              className="mt-7 md:mt-9 text-sm md:text-base text-forest-900/80 font-body font-light leading-relaxed max-w-[58ch]"
            >
              {t('about.description')}
            </motion.p>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-forest-800/15">
            {/* Massive number card */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.4 }}
            >
              <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-4">
                {t('about.ipLabel')}
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono font-medium text-[clamp(7rem,16vw,12rem)] text-forest-950 tabular-nums leading-[0.85]">
                  283
                </span>
                <span className="font-mono text-base text-forest-800/55 self-end pb-4">
                  /{t('about.itemsUnit')}
                </span>
              </div>
              <p className="mt-4 text-sm text-forest-900/65 font-body font-light leading-snug max-w-[36ch]">
                {t('about.nationalStandards')}. {t('about.biodegradable')} 100%.
              </p>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.55 }}
              className="mt-10 grid grid-cols-3 gap-x-4"
            >
              <div>
                <div className="font-mono text-2xl md:text-3xl text-forest-950 tabular-nums">5</div>
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 mt-2">
                  {t('about.nationalStandards')}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl md:text-3xl text-forest-950 tabular-nums">2</div>
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 mt-2">
                  {t('about.manufacturingHubs')}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl md:text-3xl text-forest-950 tabular-nums">100<span className="text-sage-600">%</span></div>
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 mt-2">
                  {t('about.biodegradable')}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Pillars row — numbered */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.7 }}
          className="mt-16 md:mt-24 border-t border-forest-800/15 pt-8 md:pt-10"
        >
          <div className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 mb-6 flex items-center gap-2">
            <span className="eco-leaf-icon text-sage-500" />
            {t('about.pillarsTitle')}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-x-10">
            {pillars.map((p, i) => (
              <div key={p.label} className="border-t border-forest-800/20 pt-5">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600">
                    {pillarLabels[i] ?? pillarLabels[0]}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/45">
                    {p.label}
                  </span>
                </div>
                <h3 className="text-2xl md:text-[1.75rem] font-display text-forest-950 tracking-[-0.025em] leading-[1.1]">
                  {p.title}
                </h3>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Real factory / product imagery — three editorial tiles */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.85 }}
          className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
        >
          {/* Factory — large tile, spans 2 cols */}
          <div className="md:col-span-2 relative aspect-[16/9] md:aspect-[16/10] overflow-hidden border border-forest-800/15">
            <img
              src={SITE.about.factoryImage}
              alt={t('about.factory.title')}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 flex items-end justify-between gap-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-2 flex items-center gap-2">
                  <span className="eco-leaf-icon" />
                  {t('about.factory.badge')} · {t('about.factory.region')}
                </div>
                <div className="text-2xl md:text-3xl font-display text-white tracking-[-0.025em] leading-[1.05] headline-safe">
                  {t('about.factory.title')}
                </div>
              </div>
              <div className="hidden md:block font-mono text-[10px] uppercase tracking-eyebrow text-white/70 text-right shrink-0">
                CN · 2026
              </div>
            </div>
          </div>

          {/* Raw material — small tile, top right */}
          <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden border border-forest-800/15">
            <img
              src={SITE.about.rawMaterialImage}
              alt={t('common.rawMaterialAlt')}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-1">
                {t('about.factory.badge')}
              </div>
              <div className="text-base md:text-lg font-display text-white tracking-[-0.02em]">
                {t('about.rawMaterial')}
              </div>
            </div>
          </div>

          {/* Products line — full width below */}
          <div className="md:col-span-3 relative aspect-[16/6] md:aspect-[21/6] overflow-hidden border border-forest-800/15">
            <img
              src={SITE.about.productsLineImage}
              alt={t('common.productionLineAlt')}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-end justify-between gap-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-1">
                  {t('about.integrated')}
                </div>
                <div className="text-base md:text-xl font-display text-white tracking-[-0.025em]">
                  {t('about.productionLine')}
                </div>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-eyebrow text-white/70 hidden md:block">
                {t('about.factory.tag')}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;