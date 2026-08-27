import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from './Icons';
import FadingImage from './FadingImage';
import { SITE } from '@/content';

const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

interface CertItem { code: string; name: string; img: string }
interface Category { key: string; label: string }

const Certificates: React.FC = () => {
  const { t } = useTranslation();
  const categories = t('certificates.categories', { returnObjects: true }) as Category[];
  const [active, setActive] = useState<string>(categories[0]?.key ?? 'patent');

  const items = (t('certificates.items', { returnObjects: true }) as Record<string, CertItem[]>)[active] ?? [];

  // Get totals across all categories
  const allItems = (t('certificates.items', { returnObjects: true }) as Record<string, CertItem[]>);
  const totalCount = Object.values(allItems).reduce((sum, arr) => sum + (arr?.length ?? 0), 0);

  const categoryDescriptions: Record<string, { icon: string; desc: string }> = {
    patent: { icon: '✦', desc: '覆盖材料、工艺、设备全链条的自主创新成果' },
    honor: { icon: '◈', desc: '国家及行业权威机构授予的资质认可' },
    product: { icon: '◆', desc: '产品符合国际食品安全与环保标准' },
  };

  return (
    <section
      id="certificates"
      className="min-h-screen overflow-hidden bg-black relative scroll-mt-20"
    >
      {/* Background image — banner4, static */}
      <FadingImage
        src={SITE.certificates.bgImage}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/70 z-0" />

      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col min-h-screen">
        {/* Header */}
        <div className="mb-12">
          <motion.div
            {...fadeUp}
            className="text-sm font-body text-white/80 mb-6 flex items-center gap-3"
          >
            <span>{t('certificates.label')}</span>
            <span className="text-white/40">/</span>
            <span className="text-white/60">
              {t('lang.current')} · {totalCount} {t('certificates.total')}
            </span>
          </motion.div>
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="font-heading italic text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px] text-white max-w-4xl"
          >
            {t('certificates.title')}
          </motion.h2>
          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="mt-6 text-sm md:text-base text-white/85 font-body font-light max-w-3xl leading-relaxed"
          >
            {t('certificates.description')}
          </motion.p>
        </div>

        {/* Tab toggle */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.4 }}
          className="liquid-glass rounded-full p-1.5 flex items-center gap-1 self-start mb-8"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActive(cat.key)}
              className={`px-5 py-2 rounded-full text-sm font-body font-medium transition-colors ${
                active === cat.key
                  ? 'bg-white text-black'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Active category description */}
        <motion.div
          {...fadeUp}
          key={`desc-${active}`}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="liquid-glass rounded-[1.25rem] p-6 mb-8 flex items-center gap-4"
        >
          <div className="liquid-glass rounded-full w-12 h-12 flex items-center justify-center text-2xl text-white shrink-0">
            {categoryDescriptions[active]?.icon}
          </div>
          <div className="flex-1">
            <div className="text-xs text-white/60 font-body tracking-widest uppercase mb-1">
              {categories.find((c) => c.key === active)?.label}
            </div>
            <div className="text-base text-white font-body font-medium leading-snug">
              {categoryDescriptions[active]?.desc}
            </div>
          </div>
          <div className="text-right">
            <div className="font-heading italic text-4xl md:text-5xl text-white tracking-[-2px] leading-none">
              {items.length}
            </div>
            <div className="text-[10px] text-white/60 font-body tracking-widest uppercase mt-1">
              Total
            </div>
          </div>
        </motion.div>

        {/* Two-column grouped text list */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {items.map((cert, i) => (
            <motion.div
              key={`${active}-${cert.name}-${i}`}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.1 + i * 0.05 }}
              className="liquid-glass rounded-[1.25rem] p-5 flex items-start justify-between gap-4 group hover:bg-white/[0.03] transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-white/40 font-heading italic text-base">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-white/70 font-body tracking-widest uppercase px-2 py-0.5 rounded-full border border-white/20">
                    {cert.code}
                  </span>
                </div>
                <h3 className="font-body text-sm md:text-base text-white font-medium leading-snug">
                  {cert.name}
                </h3>
              </div>
              <ArrowUpRight
                size={16}
                className="text-white/40 group-hover:text-white transition-colors shrink-0 mt-1"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;