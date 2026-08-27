import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import FadingImage from './FadingImage';
import { ClockIcon, LightbulbIcon, MovieIcon, ImageIcon } from './Icons';
import { SITE } from '@/content';

const PILLAR_ICONS = [ImageIcon, MovieIcon, LightbulbIcon];
const FEATURE_ICONS = [ClockIcon, LightbulbIcon, MovieIcon, ImageIcon];

const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

interface Pillar { label: string; title: string }
interface FeatureItem { value: string; label: string; desc: string }

const About: React.FC = () => {
  const { t } = useTranslation();
  const pillars = t('about.pillars', { returnObjects: true }) as Pillar[];
  const featuresData = t('about.features.items', { returnObjects: true }) as FeatureItem[];

  return (
    <section
      id="about"
      className="min-h-screen overflow-hidden bg-black relative scroll-mt-20"
    >
      {/* Background image — banner1, no blur, darken only via overlay */}
      <FadingImage
        src={SITE.about.bgImage}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-0" />

      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col min-h-screen">
        {/* Split: text + factory image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp}
              className="text-sm font-body text-white/80 mb-6"
            >
              {t('about.label')}
            </motion.div>
            <motion.h2
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="font-heading italic text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px] text-white whitespace-pre-line"
            >
              {t('about.title')}
            </motion.h2>
            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
              className="mt-6 text-sm md:text-base text-white/85 font-body font-light max-w-2xl leading-relaxed"
            >
              {t('about.description')}
            </motion.p>
          </div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="liquid-glass-strong rounded-[1.5rem] p-2 overflow-hidden">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                <img
                  src={SITE.about.factoryImage}
                  alt={t('about.factory.title')}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] text-white/70 font-body tracking-widest uppercase">
                      {t('about.factory.badge')}
                    </div>
                    <div className="font-heading italic text-2xl text-white tracking-[-1px] mt-1">
                      {t('about.factory.title')}
                    </div>
                  </div>
                  <div className="liquid-glass rounded-full px-3 py-1 text-[10px] text-white font-body">
                    {t('about.factory.tag')}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {pillars.map((p, i) => {
            const Icon = PILLAR_ICONS[i] ?? ImageIcon;
            return (
              <motion.div
                key={p.label}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.45 + i * 0.1 }}
                className="liquid-glass rounded-[1.25rem] p-6 min-h-[180px] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/70 font-body tracking-wide">
                    {p.label}
                  </span>
                  <div className="liquid-glass h-9 w-9 rounded-[0.65rem] flex items-center justify-center">
                    <Icon size={16} />
                  </div>
                </div>
                <h3 className="font-heading italic text-2xl md:text-[1.75rem] tracking-[-1px] leading-tight text-white mt-6">
                  {p.title}
                </h3>
              </motion.div>
            );
          })}
        </div>

        {/* Features */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.8 }}
          className="liquid-glass rounded-[1.25rem] p-6 md:p-8 mt-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-body text-white/80">
              // {t('about.features.title')}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuresData.map((f, i) => {
              const Icon = FEATURE_ICONS[i] ?? ImageIcon;
              return (
                <div key={f.label} className="text-left">
                  <Icon size={20} className="text-white/80 mb-3" />
                  <div className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                    {f.value}
                  </div>
                  <div className="text-sm text-white font-body font-medium mt-2">
                    {f.label}
                  </div>
                  <div className="text-xs text-white/70 font-body font-light mt-1">
                    {f.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;