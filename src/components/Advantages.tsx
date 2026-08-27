import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ImageIcon, MovieIcon, LightbulbIcon, GlobeIcon, ArrowUpRight } from './Icons';

const ICONS = [ImageIcon, MovieIcon, LightbulbIcon, GlobeIcon];

const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

interface AdvantageItem { title: string; desc: string; tags: string[] }

const Advantages: React.FC = () => {
  const { t } = useTranslation();
  const items = t('advantages.items', { returnObjects: true }) as AdvantageItem[];

  return (
    <section
      id="advantages"
      className="min-h-screen overflow-hidden bg-black relative scroll-mt-20"
    >
      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col min-h-screen">
        <div className="mb-12">
          <motion.div
            {...fadeUp}
            className="text-sm font-body text-white/80 mb-6"
          >
            {t('advantages.label')}
          </motion.div>
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="font-heading italic text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px] text-white whitespace-pre-line max-w-4xl"
          >
            {t('advantages.title')}
          </motion.h2>
          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="mt-6 text-sm md:text-base text-white/85 font-body font-light max-w-2xl leading-snug"
          >
            {t('advantages.description')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item, i) => {
            const Icon = ICONS[i] ?? ImageIcon;
            return (
              <motion.div
                key={item.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.4 + i * 0.1 }}
                className="liquid-glass rounded-[1.5rem] p-6 md:p-8 min-h-[260px] flex flex-col group"
              >
                <div className="flex items-start justify-between">
                  <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center text-white">
                    <Icon size={20} />
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-white/60 group-hover:text-white transition-colors"
                  />
                </div>

                <div className="flex-1 mt-6" />

                <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-white/85 font-body font-light leading-snug mt-3 max-w-[40ch]">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/85 font-body"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Advantages;