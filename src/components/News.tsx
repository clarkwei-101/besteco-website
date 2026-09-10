import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from './Icons';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject } from '@/hooks';
import { SITE } from '@/content';

interface NewsItem { date: string; title: string; excerpt: string; image?: string }/**
 * News — editorial list with eco color palette (deep forest surface, sage accents)
 * - Cream paper surface for featured area, forest surface for list
 * - Featured oversized post with image
 * - Real news images from besteco.com.hk
 */
const News: React.FC = () => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'company' | 'industry'>('company');

  const company = useTranslationObject<NewsItem[]>('news.company') ?? [];
  const industry = useTranslationObject<NewsItem[]>('news.industry') ?? [];
  const items = tab === 'company' ? company : industry;

  // Real news images from besteco.com.hk (rotate through)
  const newsImages = [
    SITE.showcase.school,       // school eco-education activity
    SITE.showcase.fields,       // sugarcane field
    SITE.showcase.bambooWeave,  // bamboo fibre close-up
    SITE.showcase.materialBoard,// eco-material sample board
  ];

  return (
    <section
      id="news"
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
            {t('news.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-forest-800/20" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/45">
            {t('news.companyTab')} · {t('news.industryTab')}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end mb-10 md:mb-14">
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="lg:col-span-7 text-[clamp(2rem,5vw,4.25rem)] font-display text-forest-950 tracking-[-0.04em] leading-[0.95] headline-safe whitespace-pre-line max-w-[16ch]"
          >
            {t('news.title')}
          </motion.h2>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="lg:col-span-5 flex items-center gap-3 self-end"
          >
            <p className="text-sm md:text-base text-forest-900/75 font-body font-light leading-snug flex-1">
              {t('news.description')}
            </p>
            {/* Tab toggle */}
            <div className="border border-forest-800/25 rounded-full p-1 flex items-center gap-1 shrink-0">
              {(['company', 'industry'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-eyebrow transition-colors ${
                    tab === key
                      ? 'bg-sage-500 text-forest-950'
                      : 'text-forest-900/70 hover:text-forest-950'
                  }`}
                >
                  {t(key === 'company' ? 'news.companyTab' : 'news.industryTab')}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {/* Featured — editorial oversized post with image */}
            {items[0] && (
              <motion.article
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.1 }}
                className="border-t border-forest-800/20 pt-8 md:pt-10 mb-12 md:mb-16 grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 group cursor-pointer"
              >
                <div className="md:col-span-3">
                  <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-2 flex items-center gap-2">
                    <span className="eco-leaf-icon" />
                    {t('news.featured')} {items[0].date}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/45">
                    0{tab === 'company' ? 'A' : 'B'}
                  </div>
                </div>
                <div className="md:col-span-9">
                  {/* Real image */}
                  <div className="relative aspect-[16/8] overflow-hidden border border-forest-800/15 mb-5">
                    <img
                      src={newsImages[0]}
                      alt={items[0].title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/30 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-eyebrow text-white bg-forest-950/50 backdrop-blur-sm px-2 py-1 rounded">
                      {t('news.realScene')} {tab === 'company' ? t('news.companyTab') : t('news.industryTab')}
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-5xl lg:text-[3.5rem] font-display text-forest-950 tracking-[-0.035em] leading-[1.0] headline-safe mb-5 group-hover:text-sage-700 transition-colors">
                    {items[0].title}
                  </h3>
                  <p className="text-sm md:text-base text-forest-900/75 font-body font-light leading-snug max-w-[60ch]">
                    {items[0].excerpt}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm text-forest-950 font-body font-medium group-hover:gap-3 transition-all">
                    {t('news.readMore')}
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.article>
            )}

            {/* List — editorial rows with thumbnails */}
            <div className="border-t border-forest-800/20">
              {items.slice(1).map((n, i) => (
                <motion.article
                  key={`${tab}-${i}`}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.15 + i * 0.06 }}
                  className="group grid grid-cols-12 gap-y-3 md:gap-x-6 py-5 border-b border-forest-800/15 hover:bg-forest-800/[0.03] transition-colors -mx-4 px-4 cursor-pointer"
                >
                  {/* Small thumb */}
                  <div className="hidden md:block md:col-span-2">
                    <div className="relative aspect-[4/3] overflow-hidden bg-forest-800/5 border border-forest-800/15">
                      <img
                        src={newsImages[(i + 1) % newsImages.length]}
                        alt={n.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    </div>
                  </div>

                  <span className="col-span-3 md:col-span-1 font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 self-center">
                    {n.date}
                  </span>
                  <h4 className="col-span-9 md:col-span-7 text-base md:text-lg font-display text-forest-950 tracking-[-0.02em] leading-snug group-hover:text-sage-700 transition-colors self-center">
                    {n.title}
                  </h4>
                  <div className="hidden md:flex md:col-span-2 md:justify-end self-center">
                    <span className="w-8 h-8 rounded-full border border-sage-500/40 flex items-center justify-center text-sage-600 group-hover:bg-sage-500 group-hover:text-forest-950 group-hover:border-sage-500 transition-colors">
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer line */}
        <motion.div
          {...fadeUp}
          className="mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55"
        >
          <span className="flex items-center gap-2">
            <span className="eco-leaf-icon text-sage-500" />
            {t('news.entriesCount', { n: items.length })}
          </span>
          <span>{t('news.nextSection')}</span>
        </motion.div>
      </div>
    </section>
  );
};

export default News;