import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTranslationObject } from '@/hooks';

interface BadgeItem {
  code: string;
  desc: string;
}

/**
 * TrustBadges — animated row of certifications (FSC, BRCGS, FDA, ISO…)
 * Labels come from i18n so every locale renders in its own language.
 */
const TrustBadges: React.FC = () => {
  const { t } = useTranslation();
  const badges = useTranslationObject<BadgeItem[]>('trustBadges.items') ?? [];
  if (badges.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="py-10 px-4 md:px-8 lg:px-16 bg-forest-950"
      aria-label={t('trustBadges.sectionLabel', { defaultValue: 'Certifications' })}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('trustBadges.sectionLabel', { defaultValue: 'Certifications' })}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-sage-500/25" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
            {t('trustBadges.subtitle', { defaultValue: 'Globally certified' })}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-x-3 gap-y-3">
          {badges.map((b, i) => (
            <motion.div
              key={b.code}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="liquid-glass rounded-full px-4 py-2 flex items-center gap-2"
              title={b.desc}
            >
              <span className="font-mono text-xs font-semibold text-white/95">
                {b.code}
              </span>
              <span className="hidden md:inline text-[10px] text-white/55 font-body">
                {b.desc}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default TrustBadges;
