import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from './Icons';
import FadingImage from './FadingImage';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject } from '@/hooks';
import { SITE } from '@/content';

interface CertItem { code: string; name: string; img: string }
interface Category { key: string; label: string }

const Certificates: React.FC = () => {
  const { t } = useTranslation();
  const categories = useTranslationObject<Category[]>('certificates.categories') ?? [];
  const allItems = useTranslationObject<Record<string, CertItem[]>>('certificates.items') ?? {};
  const [active, setActive] = useState<string>(categories[0]?.key ?? 'patent');

  const items = allItems[active] ?? [];

  const categoryDescriptions: Record<string, { desc: string }> = {
    patent: { desc: '覆盖材料、工艺、设备全链条的自主创新成果' },
    honor: { desc: '国家及行业权威机构授予的资质认可' },
    product: { desc: '产品符合国际食品安全与环保标准' },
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
          <motion.h2
            {...fadeUp}
            className="display-xl text-white max-w-4xl"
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
          <div className="flex-1">
            <div className="text-xs text-white/60 font-body tracking-widest uppercase mb-1">
              {categories.find((c) => c.key === active)?.label}
            </div>
            <div className="text-base text-white font-body font-medium leading-snug">
              {categoryDescriptions[active]?.desc}
            </div>
          </div>
          <div className="text-right">
            <div className="display-num text-white tracking-[-2px]">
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
                  <span className="text-white/40 font-display text-base">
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