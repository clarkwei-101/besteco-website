import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject, useOrdinalLabel } from '@/hooks';

interface CertItem { code: string; name: string; img: string }
interface Category { key: string; label: string }

/**
 * Certificates — editorial numbered list with eco palette
 * - Top: section number + headline + description
 * - Tab toggle (sage active state)
 * - Items as hairline rows: number + code badge + name
 */
const Certificates: React.FC = () => {
  const { t } = useTranslation();
  const categories = useTranslationObject<Category[]>('certificates.categories') ?? [];
  const allItems = useTranslationObject<Record<string, CertItem[]>>('certificates.items') ?? {};
  const [active, setActive] = useState<string>(categories[0]?.key ?? 'patent');

  const items = allItems[active] ?? [];
  const itemTags = items.map((_, i) => useOrdinalLabel('certificate', i));

  return (
    <section
      id="certificates"
      className="relative min-h-screen overflow-hidden bg-forest-950 scroll-mt-20"
    >
      <div className="absolute inset-0 eco-veins opacity-30 pointer-events-none" />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header */}
        <motion.div
          {...fadeUp}
          className="flex items-center gap-3 mb-8"
        >
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('certificates.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-white/20" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-white/45">
            {t('certificates.subtitle')}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end mb-12 md:mb-16">
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <h2 className="text-[clamp(2rem,5vw,4.25rem)] font-display text-white tracking-[-0.04em] leading-[0.95] headline-safe whitespace-pre-line max-w-[16ch]">
              {t('certificates.title')}
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-white/10"
          >
            <p className="text-sm md:text-base text-white/80 font-body font-light leading-snug max-w-[44ch]">
              {t('certificates.description')}
            </p>
            <div className="mt-6 border border-sage-500/30 rounded-full p-1 flex items-center gap-1 self-start inline-flex">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActive(cat.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-eyebrow transition-colors ${
                    active === cat.key
                      ? 'bg-sage-500 text-forest-950'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Items list — editorial rows */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.4 }}
          className="border-t border-white/15"
        >
          {items.map((cert, i) => (
            <div
              key={`${active}-${cert.name}-${i}`}
              className="grid grid-cols-12 gap-y-1 md:gap-x-6 py-4 md:py-5 border-b border-white/12 hover:bg-sage-500/[0.03] transition-colors -mx-4 px-4 group cursor-pointer"
            >
              <span className="col-span-2 md:col-span-1 font-mono text-[10px] uppercase tracking-eyebrow text-white/45">
                {itemTags[i] ?? String(i + 1).padStart(3, '0')}
              </span>
              <span className="col-span-3 md:col-span-2 font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
                <span className="eco-leaf-icon" />
                {cert.code}
              </span>
              <h3 className="col-span-7 md:col-span-8 text-base md:text-lg font-body font-medium text-white leading-snug group-hover:text-sage-100 transition-colors">
                {cert.name}
              </h3>
              <div className="hidden md:flex md:col-span-1 md:justify-end items-center">
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-white/45 group-hover:text-sage-400 transition-colors">
                  {t('certificates.viewItem')}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Footer line */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.55 }}
          className="mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-eyebrow text-white/45"
        >
          <span className="flex items-center gap-2">
            <span className="eco-leaf-icon text-sage-500" />
            {t('certificates.entriesIn', {
              n: items.length,
              cat: categories.find((c) => c.key === active)?.label ?? '',
            })}
          </span>
          <span>{t('certificates.nextSection')}</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;