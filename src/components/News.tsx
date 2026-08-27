import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, QuoteIcon } from './Icons';

const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

interface NewsItem { date: string; title: string; excerpt: string }

const News: React.FC = () => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'company' | 'industry'>('company');

  const company = t('news.company', { returnObjects: true }) as NewsItem[];
  const industry = t('news.industry', { returnObjects: true }) as NewsItem[];
  const items = tab === 'company' ? company : industry;

  return (
    <section
      id="news"
      className="min-h-screen overflow-hidden bg-black relative scroll-mt-20"
    >
      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col min-h-screen">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <motion.div
              {...fadeUp}
              className="text-sm font-body text-white/80 mb-6"
            >
              {t('news.label')}
            </motion.div>
            <motion.h2
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="font-heading italic text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px] text-white max-w-3xl"
            >
              {t('news.title')}
            </motion.h2>
            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
              className="mt-6 text-sm md:text-base text-white/85 font-body font-light max-w-2xl leading-snug"
            >
              {t('news.description')}
            </motion.p>
          </div>

          {/* Tab toggle */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.4 }}
            className="liquid-glass rounded-full p-1.5 flex items-center gap-1 self-start md:self-end"
          >
            {(['company', 'industry'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-5 py-2 rounded-full text-sm font-body font-medium transition-colors ${
                  tab === key
                    ? 'bg-white text-black'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {t(key === 'company' ? 'news.companyTab' : 'news.industryTab')}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Featured (first item) + List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex-1 flex flex-col gap-5"
          >
            {/* Featured */}
            <motion.div
              {...fadeUp}
              className="liquid-glass rounded-[1.5rem] p-6 md:p-10 flex flex-col md:flex-row gap-8"
            >
              <div className="md:w-48 shrink-0">
                <div className="text-[10px] text-white/60 font-body tracking-widest uppercase">
                  {items[0]?.date}
                </div>
                <div className="mt-4 text-xs text-white/70 font-body">
                  // Featured
                </div>
              </div>
              <div className="flex-1">
                <QuoteIcon size={28} className="text-white/40 mb-4" />
                <h3 className="font-heading italic text-3xl md:text-4xl lg:text-5xl tracking-[-1px] leading-[0.95] text-white max-w-3xl">
                  {items[0]?.title}
                </h3>
                <p className="mt-5 text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-2xl">
                  {items[0]?.excerpt}
                </p>
                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-white font-body font-medium hover:gap-3 transition-all"
                >
                  {t('news.readMore')}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {items.slice(1).map((n, i) => (
                <motion.article
                  key={`${tab}-${i}`}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.1 + i * 0.06 }}
                  className="liquid-glass rounded-[1.25rem] p-5 md:p-6 group hover:bg-white/[0.06] transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] text-white/60 font-body tracking-widest uppercase">
                      {n.date}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-white/40 group-hover:text-white transition-colors"
                    />
                  </div>
                  <h4 className="font-heading italic text-xl md:text-2xl tracking-[-0.5px] leading-tight text-white">
                    {n.title}
                  </h4>
                  <p className="text-xs md:text-sm text-white/75 font-body font-light leading-snug mt-2 line-clamp-3">
                    {n.excerpt}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default News;