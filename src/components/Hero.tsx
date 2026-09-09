import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import FadingVideo from './FadingVideo';
import BlurText from './BlurText';
import CarbonCalculator from './CarbonCalculator';
import { ArrowUpRight, LeafIcon } from './Icons';
import TrustBadges from './TrustBadges';
import { useTranslationObject } from '@/hooks';
import { HERO_VIDEO } from '@/content';

const fadeProps = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const [showCalculator, setShowCalculator] = useState(false);
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const stats = useTranslationObject<Record<'ip' | 'bio' | 'brands' | 'lead',
    { value: string; unit: string; label: string }
  >>('hero.stats') ?? { ip: { value: '0', unit: '', label: '' }, bio: { value: '0', unit: '', label: '' }, brands: { value: '0', unit: '', label: '' }, lead: { value: '0', unit: '', label: '' } };
  const trusted = useTranslationObject<string[]>('hero.trusted') ?? [];

  return (
    <section className="min-h-[100dvh] overflow-hidden bg-black relative">
      {/* Hero video background */}
      <FadingVideo
        src={HERO_VIDEO}
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: '120%', height: '120%' }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/50 via-black/40 to-black/60" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Asymmetric split: content left, breathing space right */}
        <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center pt-20">
          {/* Left: content block — left-aligned, no center bias */}
          <div className="w-full lg:w-3/5 xl:w-1/2 px-8 md:px-16 lg:px-20 py-16 lg:py-0">

            {/* Badge */}
            <motion.div
              {...fadeProps}
              transition={{ ...fadeProps.transition, delay: 0.2 }}
              className="liquid-glass rounded-full px-4 py-2 flex items-center gap-2"
            >
              <span className="px-2 py-0.5 rounded-full bg-white text-black text-[10px] font-body font-semibold tracking-wide">
                NEW
              </span>
              <span className="text-xs md:text-sm text-white/90 font-body font-light">
                {t('hero.badge')}
              </span>
            </motion.div>

            {/* Headline — left-aligned, no center */}
            <BlurText
              text={t('hero.title')}
              className="mt-6 max-w-2xl text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-display text-white leading-[0.97] tracking-[-0.04em]"
            />

            {/* Subtext */}
            <motion.p
              {...fadeProps}
              transition={{ ...fadeProps.transition, delay: 0.7 }}
              className="mt-5 text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-xl"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* CTA — single primary, 1-2 words, no wrap */}
            <motion.div
              {...fadeProps}
              transition={{ ...fadeProps.transition, delay: 1.0 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="liquid-glass-strong rounded-full px-8 py-3.5 inline-flex items-center gap-2.5 text-white font-body font-medium hover:bg-white/10 active:scale-[0.98] transition-all"
              >
                {t('hero.ctaPrimary')}
                <ArrowUpRight size={16} />
              </button>

              {/* Secondary: Carbon Calculator */}
              <button
                type="button"
                onClick={() => setShowCalculator(true)}
                className="inline-flex items-center gap-2 text-white/80 text-sm font-body font-medium hover:text-white transition-colors px-4 py-3 rounded-full liquid-glass group"
              >
                <LeafIcon size={16} className="text-[#6dbd6d] group-hover:scale-110 transition-transform" />
                <span>Carbon Calculator</span>
              </button>
            </motion.div>

            {/* Stats — bento-style 2x2 on mobile, 4-col on desktop */}
            <motion.div
              {...fadeProps}
              transition={{ ...fadeProps.transition, delay: 1.2 }}
              className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl"
            >
              {[stats.ip, stats.bio, stats.brands, stats.lead].map((s) => (
                <div
                  key={s.label}
                  className="liquid-glass p-4 rounded-[1.25rem] text-left"
                >
                  <div className="flex items-baseline gap-0.5">
                    <span className="display-num text-white text-3xl md:text-4xl">
                      {s.value}
                    </span>
                    {s.unit && (
                      <span className="display-num text-white/80 text-base">
                        {s.unit}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-white/80 font-body font-light mt-1.5 leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Trust strip — separated by hairline, not middle-dot */}
            <motion.div
              {...fadeProps}
              transition={{ ...fadeProps.transition, delay: 1.3 }}
              className="mt-8"
            >
              <div className="h-px bg-white/10 mb-4" />
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/70 font-body font-light">
                {trusted.map((t) => (
                  <span key={t} className="whitespace-nowrap">{t}</span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: breathing space (video does the visual work) */}
          <div className="hidden lg:block lg:w-2/5 xl:w-1/2" />
        </div>

        {/* Trust badges — below the split, not floating */}
        <div className="px-8 md:px-16 lg:px-20 pb-12">
          <TrustBadges />
        </div>
      </div>

      <AnimatePresence>
        {showCalculator && (
          <CarbonCalculator onClose={() => setShowCalculator(false)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
