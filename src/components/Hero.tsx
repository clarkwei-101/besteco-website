import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import FadingVideo from './FadingVideo';
import BlurText from './BlurText';
import CarbonCalculator from './CarbonCalculator';
import { ArrowUpRight } from './Icons';
import TrustBadges from './TrustBadges';

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4';

const fadeProps = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const [showCalculator, setShowCalculator] = useState(false);
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const stats = t('hero.stats', { returnObjects: true }) as Record<
    'ip' | 'bio' | 'brands' | 'lead',
    { value: string; unit: string; label: string }
  >;
  const trusted = t('hero.trusted', { returnObjects: true }) as string[];

  return (
    <section className="h-screen overflow-hidden bg-black relative">
      {/* Hero video background */}
      <FadingVideo
        src={HERO_VIDEO}
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: '120%', height: '120%' }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

      {/* Main content — offset for fixed Navbar height */}
      <div className="relative z-10 flex flex-col h-full pt-20">
        {/* Center content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">

          {/* Badge */}
          <motion.div
            {...fadeProps}
            transition={{ ...fadeProps.transition, delay: 0.4 }}
            className="liquid-glass rounded-full px-4 py-2 flex items-center gap-2"
          >
            <span className="px-2 py-0.5 rounded-full bg-white text-black text-[10px] font-semibold tracking-wide">
              NEW
            </span>
            <span className="text-xs md:text-sm text-white/90 font-body font-light">
              {t('hero.badge')}
            </span>
          </motion.div>

          {/* Headline */}
          <BlurText
            text={t('hero.title')}
            className="mt-6 max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px]"
          />

          {/* Subtext */}
          <motion.p
            {...fadeProps}
            transition={{ ...fadeProps.transition, delay: 0.8 }}
            className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...fadeProps}
            transition={{ ...fadeProps.transition, delay: 1.1 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4"
          >
            {/* Primary CTA — scroll to contact */}
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="liquid-glass-strong rounded-full px-6 py-3 inline-flex items-center gap-2 text-white text-sm font-body font-medium hover:bg-white/10 transition-colors"
            >
              {t('hero.ctaPrimary')}
              <ArrowUpRight size={16} />
            </button>

            {/* Carbon Calculator */}
            <button
              type="button"
              onClick={() => setShowCalculator(true)}
              className="inline-flex items-center gap-2 text-white/80 text-sm font-body font-medium hover:text-white transition-colors px-4 py-3 rounded-full liquid-glass"
            >
              <span>🌱</span>
              Carbon Calculator
            </button>
          </motion.div>

          <AnimatePresence>
            {showCalculator && (
              <CarbonCalculator onClose={() => setShowCalculator(false)} />
            )}
          </AnimatePresence>

          {/* Trust badges */}
          <TrustBadges />

          {/* Stats cards */}
          <motion.div
            {...fadeProps}
            transition={{ ...fadeProps.transition, delay: 1.3 }}
            className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl w-full"
          >
            {[stats.ip, stats.bio, stats.brands, stats.lead].map((s) => (
              <div
                key={s.label}
                className="liquid-glass p-4 rounded-[1.25rem] text-left"
              >
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-heading italic tracking-[-1px] leading-none">
                    {s.value}
                  </span>
                  {s.unit && (
                    <span className="text-base font-heading italic text-white/80">
                      {s.unit}
                    </span>
                  )}
                </div>
                <div className="text-xs text-white/80 font-body font-light mt-2 leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom trust bar */}
        <motion.div
          {...fadeProps}
          transition={{ ...fadeProps.transition, delay: 1.4 }}
          className="flex flex-col items-center gap-4 pb-8"
        >
          <div className="liquid-glass rounded-full px-4 py-2">
            <span className="text-xs md:text-sm text-white/90 font-body font-light">
              {trusted.join(' · ')}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
