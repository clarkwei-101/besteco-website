import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import CarbonCalculator from './CarbonCalculator';
import BlurText from './BlurText';
import { ArrowUpRight, LeafIcon } from './Icons';
import { useTranslationObject } from '@/hooks';
import { SITE } from '@/content';

const fadeProps = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

/**
 * Hero — editorial asymmetric layout
 * - Left column: massive manifesto headline + subtext + CTAs + stats strip
 * - Right column: real factory photo from besteco.com.hk (vertical crop)
 * - Top-right meta column: edition / language strip + leaf material names
 * - Bottom-right: scroll indicator
 * - Eco color palette: sage green accents replace amber
 */
const STATS_DEFAULT = { ip: { value: '0', unit: '', label: '' }, bio: { value: '0', unit: '', label: '' }, brands: { value: '0', unit: '', label: '' }, lead: { value: '0', unit: '', label: '' } };
const TRUSTED_DEFAULT: string[] = [];

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showCalculator, setShowCalculator] = useState(false);
  const goTo = (path: string) => navigate(path);

  // Safely get stats - ensure it's an object with the expected shape
  const rawStats = useTranslationObject<Record<string, { value: string; unit: string; label: string }>>('hero.stats');
  const stats = (rawStats && typeof rawStats === 'object' && rawStats !== null)
    ? rawStats
    : STATS_DEFAULT;

  // Safely get trusted array - ensure it's an array
  const rawTrusted = useTranslationObject<string[]>('hero.trusted');
  const trusted = Array.isArray(rawTrusted) ? rawTrusted : TRUSTED_DEFAULT;

  return (
    <section className="relative overflow-hidden bg-forest-950" style={{ minHeight: '100vh' }}>
      {/* Fallback for old browsers that don't support 100dvh (iOS Safari < 15.4).
          Modern browsers compute the same value via 100dvh; we layer both so the
          hero always fills the viewport without the address-bar overlap. */}
      <style>{`@supports (min-height: 100dvh) { .hero-min-h { min-height: 100dvh !important; height: 100dvh !important; } }`}</style>
      <div className="absolute inset-0 hero-min-h" />
      {/* Right-side factory photo — real photo from besteco.com.hk */}
      <div className="absolute right-0 top-0 bottom-0 w-[42%] hidden lg:block z-0">
        <img
          src={SITE.hero.heroImage}
          alt={t('hero.factoryAlt')}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-forest-950/40" />
      </div>

      {/* Mobile fallback: full background photo */}
      <div className="absolute inset-0 lg:hidden z-0">
        <img
          src={SITE.hero.heroImage}
          alt={t('hero.factoryAlt')}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/85 via-forest-950/70 to-forest-950/95" />
      </div>

      {/* Subtle leaf-veins pattern overlay */}
      <div className="absolute inset-0 z-0 eco-veins opacity-40 pointer-events-none" />

      {/* Top-right meta column */}
      <div className="absolute right-6 md:right-10 lg:right-16 top-24 md:top-28 z-20 hidden md:flex flex-col items-end gap-4 max-w-[14rem]">
        <motion.div
          {...fadeProps}
          transition={{ ...fadeProps.transition, delay: 0.4 }}
          className="border-t border-sage-500/30 pt-3 text-right"
        >
          <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
            {t('hero.issue')}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-eyebrow text-white/55 mt-1">
            {t('hero.languagesLine')}
          </div>
        </motion.div>

        <motion.div
          {...fadeProps}
          transition={{ ...fadeProps.transition, delay: 0.6 }}
          className="border-t border-sage-500/30 pt-3 text-right"
        >
          <div className="font-display text-base text-white leading-tight whitespace-pre-line">
            {t('hero.bioMaterials')}
          </div>
        </motion.div>
      </div>

      {/* Bottom-right vertical scroll indicator */}
      <div className="absolute right-6 md:right-10 lg:right-16 bottom-10 z-20 hidden md:flex flex-col items-center gap-2">
        <motion.div
          {...fadeProps}
          transition={{ ...fadeProps.transition, delay: 1.4 }}
          className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400"
        >
          {t('hero.scroll')}
        </motion.div>
        <motion.div
          {...fadeProps}
          transition={{ ...fadeProps.transition, delay: 1.5 }}
          className="w-px h-12 bg-sage-500/40"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col" style={{ minHeight: '100vh' }}>
        <div className="flex-1" />

        <div className="px-6 md:px-10 lg:px-16 pb-12 md:pb-16 lg:max-w-[58%]">
          {/* Top-left small label with leaf */}
          <motion.div
            {...fadeProps}
            transition={{ ...fadeProps.transition, delay: 0.2 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('hero.bioBasedCo')}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-eyebrow text-white/45">
              {t('hero.badge')}
            </span>
          </motion.div>

          {/* Massive editorial headline */}
          <BlurText
            text={t('hero.title')}
            className="max-w-[18ch] md:max-w-[20ch] text-[clamp(2.75rem,8.5vw,7.5rem)] font-display text-white tracking-[-0.045em] leading-[0.9] headline-safe"
          />

          {/* Subtext + CTAs row */}
          <motion.div
            {...fadeProps}
            transition={{ ...fadeProps.transition, delay: 0.7 }}
            className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
          >
            <p className="md:col-span-7 text-sm md:text-base text-white/80 font-body font-light leading-relaxed max-w-[42ch]">
              {t('hero.subtitle')}
            </p>

            <div className="md:col-span-5 flex flex-wrap items-center gap-3 md:justify-end">
              <button
                type="button"
                onClick={() => goTo('/contact')}
                className="inline-flex items-center gap-2 rounded-full bg-sage-500 text-forest-950 px-6 py-3 font-body font-semibold hover:bg-sage-400 active:scale-[0.98] transition-all"
              >
                {t('hero.ctaPrimary')}
                <ArrowUpRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => setShowCalculator(true)}
                className="inline-flex items-center gap-2 rounded-full border border-sage-500/40 text-white px-5 py-3 font-body font-medium hover:bg-sage-500/10 hover:border-sage-500 active:scale-[0.98] transition-all"
              >
                <LeafIcon size={16} className="text-sage-400" />
                <span>{t('hero.carbonCalculator')}</span>
              </button>
            </div>
          </motion.div>

          {/* Bottom: stats strip + trusted-by */}
          <motion.div
            {...fadeProps}
            transition={{ ...fadeProps.transition, delay: 1.1 }}
            className="mt-10 md:mt-14 border-t border-sage-500/25 pt-5"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
              {[stats.ip, stats.bio, stats.brands, stats.lead]
                .filter((s): s is { value: string; unit: string; label: string } => Boolean(s && typeof s === 'object' && 'label' in s))
                .map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-3xl md:text-4xl text-white tabular-nums leading-none">
                      {s.value}
                    </span>
                    {s.unit && (
                      <span className="font-mono text-sm text-sage-400">
                        {s.unit}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-eyebrow text-white/55 mt-2">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Material strip — single-line, with leaf separators */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-eyebrow text-white/55">
              {trusted
                .filter((item): item is string => typeof item === 'string')
                .map((item, i) => (
                <span key={item} className="flex items-center gap-5">
                  <span className="text-white/75 flex items-center gap-1.5">
                    <span className="eco-leaf-icon text-sage-500 text-[0.7em]" />
                    {item}
                  </span>
                  {i < trusted.length - 1 && (
                    <span className="text-white/20">/</span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute left-6 md:left-10 lg:left-16 bottom-4 z-20 font-mono text-[10px] uppercase tracking-eyebrow text-sage-500/60 hidden md:block"
      >
        {t('hero.index')}
      </motion.div>

      <AnimatePresence>
        {showCalculator && (
          <CarbonCalculator onClose={() => setShowCalculator(false)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;