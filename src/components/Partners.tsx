import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

interface PartnerItem { name: string; logo: string; desc: string }
interface PartnerCategory { key: string; label: string }

// Logo URLs for international certification bodies (Wikimedia Commons CDN)
const CERT_LOGOS: Record<string, string> = {
  'FSC 森林管理委员会': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/FSC_logo.svg/320px-FSC_logo.svg.png',
  'BRC 全球食品安全标准': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/BRCGS_Logo.svg/240px-BRCGS_Logo.svg.png',
  'FDA 美国食品药品管理局': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Seal_of_the_United_States_Food_and_Drug_Administration.svg/240px-Seal_of_the_United_States_Food_and_Drug_Administration.svg.png',
  'SGS 瑞士通用公证行': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/SGS_Logo.svg/320px-SGS_Logo.svg.png',
  'CNAS 中国合格评定国家认可委员会': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/CNAS_logo.svg/320px-CNAS_logo.svg.png',
  'ISO 9001': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/ISO_9001_2015_%E2%80%93_Logo.svg/240px-ISO_9001_2015_%E2%80%93_Logo.svg.png',
  'ISO 14001': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/ISO_14001_2015_%E2%80%93_Logo.svg/240px-ISO_14001_2015_%E2%80%93_Logo.svg.png',
  'LFGB': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/BfR-Logo.svg/240px-BfR-Logo.svg.png',
  'OK Compost': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/TUV_Austria_OK_Compost_logo.svg/320px-TUV_Austria_OK_Compost_logo.svg.png',
  'BPI': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/BPI_Logo.svg/320px-BPI_Logo.svg.png',
};

// Color palette for Chinese-entity text badges
const BADGE_COLORS = [
  { bg: '#1a3a1a', border: '#2d6a2d', text: '#6dbd6d', abbr: '中' },
  { bg: '#1a1a3a', border: '#2d2d6a', text: '#6d6dbd', abbr: '供' },
  { bg: '#3a1a1a', border: '#6a2d2d', text: '#bd6d6d', abbr: '业' },
  { bg: '#1a2a3a', border: '#2d4a6a', text: '#6d9dbd', abbr: '学' },
  { bg: '#2a1a3a', border: '#4a2d6a', text: '#9d6dbd', abbr: '研' },
  { bg: '#1a3a2a', border: '#2d6a4a', text: '#6dbd9d', abbr: '协' },
  { bg: '#3a2a1a', border: '#6a4a2d', text: '#bd9d6d', abbr: '联' },
  { bg: '#2a3a1a', border: '#4a6a2d', text: '#9dbd6d', abbr: '会' },
];

const getBadgeStyle = (index: number) => BADGE_COLORS[index % BADGE_COLORS.length];

interface LogoDisplayProps { partner: PartnerItem; index: number }
const LogoDisplay: React.FC<LogoDisplayProps> = ({ partner, index }) => {
  const certLogo = CERT_LOGOS[partner.name];
  const badge = getBadgeStyle(index);

  if (certLogo) {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <img
          src={certLogo}
          alt={partner.name}
          loading="lazy"
          className="max-w-[70%] max-h-[70%] object-contain"
        />
      </div>
    );
  }

  // Chinese-entity text badge
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-2 p-4"
      style={{ background: badge.bg }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold border-2"
        style={{ background: badge.bg, borderColor: badge.border, color: badge.text }}
      >
        {badge.abbr}
      </div>
    </div>
  );
};

const Partners: React.FC = () => {
  const { t } = useTranslation();
  const categories = t('partners.categories', { returnObjects: true }) as PartnerCategory[];
  const [active, setActive] = useState<string>(categories[0]?.key ?? 'certification');

  const allItems = (t('partners.items', { returnObjects: true }) as Record<string, PartnerItem[]>);
  const items = allItems[active] ?? [];

  const categoryDescriptions: Record<string, { icon: string; desc: string }> = {
    certification: { icon: '✦', desc: '国际权威认证机构，确保产品符合全球最高安全与环保标准' },
    supplier: { icon: '◈', desc: '优质原料供应商，保障原材料的稳定性、可追溯性与可持续性' },
    association: { icon: '◆', desc: '行业协会与学术机构，推动技术创新与产业协同发展' },
  };

  const categoryCounts: Record<string, number> = {
    certification: allItems.certification?.length ?? 0,
    supplier: allItems.supplier?.length ?? 0,
    association: allItems.association?.length ?? 0,
  };

  return (
    <section
      id="partners"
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
              {t('partners.label')}
            </motion.div>
            <motion.h2
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="font-heading italic text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px] text-white whitespace-pre-line"
            >
              {t('partners.title')}
            </motion.h2>
            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
              className="mt-6 text-sm md:text-base text-white/85 font-body font-light max-w-2xl leading-snug"
            >
              {t('partners.description')}
            </motion.p>
          </div>

          {/* Tab toggle */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.4 }}
            className="liquid-glass rounded-full p-1.5 flex items-center gap-1 self-start md:self-end"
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
        </div>

        {/* Active category description */}
        <motion.div
          {...fadeUp}
          key={`desc-${active}`}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="liquid-glass rounded-[1.25rem] p-5 mb-6 flex items-center gap-4"
        >
          <div className="liquid-glass rounded-full w-11 h-11 flex items-center justify-center text-xl text-white shrink-0">
            {categoryDescriptions[active]?.icon}
          </div>
          <div className="flex-1">
            <div className="text-xs text-white/60 font-body tracking-widest uppercase mb-1">
              {categories.find((c) => c.key === active)?.label}
            </div>
            <div className="text-sm text-white/90 font-body leading-snug">
              {categoryDescriptions[active]?.desc}
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="font-heading italic text-3xl text-white tracking-[-1px] leading-none">
              {categoryCounts[active]}
            </div>
            <div className="text-[10px] text-white/60 font-body tracking-widest uppercase mt-0.5">
              Partners
            </div>
          </div>
        </motion.div>

        {/* Partners grid — 2 cols mobile, 3 tablet, 4 desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((partner, i) => (
            <motion.div
              key={`${active}-${partner.name}-${i}`}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.08 + i * 0.06 }}
              className="liquid-glass rounded-[1.25rem] overflow-hidden group flex flex-col"
            >
              {/* Logo area — square aspect ratio */}
              <div
                className="relative aspect-square overflow-hidden bg-black/30 flex items-center justify-center"
                style={{ minHeight: 120 }}
              >
                <LogoDisplay partner={partner} index={i} />
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col gap-1 flex-1 border-t border-white/[0.06]">
                <h3 className="font-body text-sm text-white font-medium leading-snug">
                  {partner.name}
                </h3>
                <p className="text-xs text-white/65 font-body font-light leading-snug flex-1">
                  {partner.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
