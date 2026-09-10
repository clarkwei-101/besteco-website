import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from './Icons';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject, useOrdinalLabel } from '@/hooks';

interface AdvantageItem { title: string; desc: string; tags: string[] }

/**
 * Advantages — editorial split with numbered rows
 * - Light eco paper surface (alternates with dark sections)
 * - Top: editorial header
 * - Below: 4 advantages as horizontal rows with hairline dividers
 */
const Advantages: React.FC = () => {
  const { t } = useTranslation();
  const items = useTranslationObject<AdvantageItem[]>('advantages.items') ?? [];
  const labels = items.map((_, i) => useOrdinalLabel('advantage', i));

  return (
    <section
      id="advantages"
      className="relative min-h-screen overflow-hidden scroll-mt-20"
      style={{ background: 'var(--bone-50)' }}
    >
      <div className="absolute inset-0 eco-veins opacity-50 pointer-events-none" style={{ filter: 'invert(1)' }} />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header */}
        <motion.div
          {...fadeUp}
          className="flex items-center gap-3 mb-8"
        >
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('advantages.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-forest-800/20" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/45">
            {t('advantages.subtitle')}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 mb-14 md:mb-20">
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="lg:col-span-7 text-[clamp(2rem,5vw,4.25rem)] font-display text-forest-950 tracking-[-0.04em] leading-[0.95] headline-safe whitespace-pre-line max-w-[18ch]"
          >
            {t('advantages.title')}
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-forest-800/15 text-sm md:text-base text-forest-900/80 font-body font-light leading-snug max-w-[44ch] self-end"
          >
            {t('advantages.description')}
          </motion.p>
        </div>

        {/* Advantages list — editorial rows with hairlines */}
        <div className="border-t border-forest-800/20">
          {items.map((item, i) => (
            <motion.a
              key={item.title}
              href="#contact"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.35 + i * 0.1 }}
              className="group grid grid-cols-12 gap-y-3 md:gap-x-6 items-baseline py-6 md:py-8 border-b border-forest-800/15 hover:bg-forest-800/[0.03] transition-colors -mx-4 px-4"
            >
              <span className="col-span-3 md:col-span-1 font-mono text-[10px] uppercase tracking-eyebrow text-sage-600">
                {labels[i] ?? `A.${String(i + 1).padStart(2, '0')}`}
              </span>

              <h3 className="col-span-9 md:col-span-5 text-2xl md:text-[1.75rem] font-display text-forest-950 tracking-[-0.025em] leading-[1.1]">
                {item.title}
              </h3>

              <p className="col-span-12 md:col-span-4 text-sm md:text-base text-forest-900/70 font-body font-light leading-snug">
                {item.desc}
              </p>

              <div className="hidden md:flex md:col-span-2 md:justify-end">
                <span className="w-9 h-9 rounded-full border border-sage-500/40 flex items-center justify-center text-sage-600 group-hover:bg-sage-500 group-hover:text-forest-950 group-hover:border-sage-500 transition-colors">
                  <ArrowUpRight size={14} />
                </span>
              </div>

              <div className="col-span-12 md:col-span-11 md:col-start-2 flex flex-wrap gap-x-3 gap-y-1 mt-1">
                {item.tags.map((tag, ti) => (
                  <span key={tag} className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/45 flex items-center gap-3">
                    <span className="eco-leaf-icon text-sage-500 text-[0.6em]" />
                    {tag}{ti < item.tags.length - 1 && <span className="text-forest-800/15 ml-3">/</span>}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom footer line */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.85 }}
          className="mt-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55"
        >
          <span className="flex items-center gap-2">
            <span className="eco-leaf-icon text-sage-500" />
            {t('advantages.endOfAdvantages')}
          </span>
          <span>{t('advantages.nextSection')}</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Advantages;