import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PackageIcon, BuildingIcon, UtensilsIcon } from './Icons';
import { SITE } from '@/content';
import { useTranslationObject } from '@/hooks';

interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  material: string;
  volume: string;
  co2: string;
  quote: string;
}

/**
 * CaseStudies — three industry case studies with real product photos.
 * All customer-facing copy is now sourced from i18n so each locale renders
 * in its own language. Product photo paths and accent colours stay in
 * content.ts because they are presentational assets, not text.
 */
const CaseStudies: React.FC = () => {
  const { t } = useTranslation();
  const cases = useTranslationObject<CaseStudy[]>('caseStudies.cases') ?? [];
  const photoByIndex = [
    SITE.products.extended[0].src,   // starbucks lid
    SITE.products.extended[8].src,   // 8oz cup
    SITE.products.extended[12].src,  // 10in plate
  ];
  const colourByIndex = ['#7da87d', '#6ea55e', '#92c084'];
  const CASE_ICONS = [BuildingIcon, UtensilsIcon, PackageIcon];

  const [active, setActive] = useState(0);
  const activeCase = cases[active] ?? { id: '', company: '', industry: '', material: '', volume: '', co2: '', quote: '' };
  const ActiveIcon = CASE_ICONS[active] ?? PackageIcon;

  return (
    <section
      id="cases"
      className="py-24 px-8 md:px-16 lg:px-20 bg-forest-950 relative scroll-mt-20"
    >
      <div className="absolute inset-0 eco-veins opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('caseStudies.sectionLabel')}
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-sage-500/25" />
            <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
              {t('caseStudies.realLabel')}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-[4rem] leading-[1] tracking-[-0.035em] text-white pb-1 whitespace-pre-line">
            {t('caseStudies.title')}
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Case selector — eco green tabs */}
          <div className="flex lg:flex-col gap-3 lg:w-64 shrink-0">
            {cases.map((c, i) => {
              const Icon = CASE_ICONS[i] ?? PackageIcon;
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(i)}
                  className={`text-left p-4 rounded-2xl transition-all flex items-start gap-3 border ${
                    active === i
                      ? 'bg-sage-500 text-forest-950 border-sage-500'
                      : 'bg-forest-900 text-sage-100/70 hover:text-white border-sage-500/15 hover:border-sage-500/40'
                  }`}
                >
                  <Icon
                    size={20}
                    className={active === i ? 'text-forest-950 shrink-0 mt-0.5' : 'text-sage-400 shrink-0 mt-0.5'}
                  />
                  <div>
                    <div className={`font-body text-sm font-medium ${active === i ? 'text-forest-950' : ''}`}>
                      {c.company}
                    </div>
                    <div className={`text-[10px] font-body mt-1 ${active === i ? 'text-forest-950/65' : 'text-sage-100/40'}`}>
                      {c.industry}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Case detail with real product photo */}
          <motion.div
            key={activeCase.id || active}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 bg-forest-900 rounded-3xl overflow-hidden border border-sage-500/15"
          >
            {/* Real product photo header */}
            <div className="relative aspect-[16/7] overflow-hidden">
              <img
                src={photoByIndex[active] ?? photoByIndex[0]}
                alt={activeCase.company}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-forest-950/10" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20"
                  style={{ backgroundColor: `${colourByIndex[active] ?? '#7da87d'}40`, color: colourByIndex[active] ?? '#7da87d' }}
                >
                  <ActiveIcon size={22} />
                </div>
                <div className="flex-1">
                  <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-1 flex items-center gap-2">
                    <span className="eco-leaf-icon" />
                    {t('caseStudies.realApplication')}
                  </div>
                  <h3 className="font-body text-xl md:text-2xl text-white font-medium tracking-[-0.02em]">
                    {activeCase.company}
                  </h3>
                </div>
              </div>
            </div>

            {/* Quote + stats */}
            <div className="p-6 md:p-8">
              <blockquote className="border-l-2 border-sage-500/40 pl-5 mb-6">
                <p className="font-body text-sm md:text-base text-sage-100/85 leading-relaxed">
                  {activeCase.quote}
                </p>
              </blockquote>

              <div className="grid grid-cols-3 gap-3 md:gap-4">
                {[
                  { labelKey: 'caseStudies.stats.material', value: activeCase.material },
                  { labelKey: 'caseStudies.stats.volume', value: activeCase.volume },
                  { labelKey: 'caseStudies.stats.co2', value: activeCase.co2 },
                ].map((stat) => (
                  <div
                    key={stat.labelKey}
                    className="bg-forest-950/60 rounded-xl p-3 text-center border border-sage-500/10"
                  >
                    <div className="font-body text-[10px] text-sage-400/65 uppercase tracking-widest mb-1">{t(stat.labelKey)}</div>
                    <div className="font-display text-sm md:text-base text-white tracking-[-0.025em]">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
