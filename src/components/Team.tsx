import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { fadeUp } from '@/lib/motion';
import { SITE } from '@/content';
import { useTranslationObject, useOrdinalLabel } from '@/hooks';

interface TeamMember {
  tag: string;
  name: string;
  role: string;
}
interface BrandEntry { name: string }

/**
 * Team — core team grid using real executive photos from besteco.com.hk
 * Member names, roles and credentials are pulled from i18n so every locale
 * renders the correct language; image src stays in content.ts and is matched
 * by member tag.
 */
const Team: React.FC = () => {
  const { t } = useTranslation();
  const members = useTranslationObject<TeamMember[]>('team.members') ?? [];
  const certNames = useTranslationObject<BrandEntry[]>('partners.brands.certLogos') ?? [];
  const photoByTag = new Map(SITE.team.photos.map((p) => [p.tag, p.src]));
  const certLogos = SITE.partners.certLogos.map((brand, i) => ({
    file: brand.file,
    name: certNames[i]?.name ?? '',
  }));
  // Per-member ordinal tag rendered in the current locale's format.
  const memberTags = members.map((_, i) => useOrdinalLabel('product', i));

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-forest-950 scroll-mt-20"
    >
      <div className="absolute inset-0 eco-veins opacity-30 pointer-events-none" />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 py-20 md:py-28">
        {/* Section meta — sits above the grid, no overlap */}
        <motion.div
          {...fadeUp}
          className="flex flex-wrap items-center gap-3 mb-8 md:mb-10"
        >
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('team.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-sage-500/25" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
            {t('team.subtitle')}
          </span>
        </motion.div>

        {/* Title + description — clean 7+5 grid, no overlap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-start mb-12 md:mb-16">
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="lg:col-span-7 text-[clamp(2rem,5vw,4rem)] font-display text-white tracking-[-0.04em] leading-[1.0] headline-safe whitespace-pre-line max-w-[18ch]"
          >
            {t('team.title')}
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.2 }}
            className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-sage-500/20 text-sm md:text-base text-sage-100/80 font-body font-light leading-relaxed max-w-[44ch]"
          >
            {t('team.description')}
          </motion.p>
        </div>

        {/* Team grid — 5 leadership positions */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {members.map((m, i) => (
            <motion.figure
              key={m.tag}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.3 + i * 0.07 }}
              className="group relative overflow-hidden bg-forest-900 border border-sage-500/15 hover:border-sage-500/40 transition-colors"
            >
              {/* Real photo */}
              <div className="relative aspect-[4/5] overflow-hidden bg-sage-700/10">
                {/* Solid sage-green backdrop (matches real portrait backdrop) */}
                <div className="absolute inset-0 bg-gradient-to-br from-sage-600 via-sage-500 to-sage-700" />
                <img
                  src={photoByTag.get(m.tag) ?? ''}
                  alt={m.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                {/* Bottom eco gradient */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest-950/80 via-forest-950/30 to-transparent" />
              </div>

              {/* Meta panel */}
              <figcaption className="border-t border-sage-500/20 p-4 md:p-5 bg-forest-900">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
                    {memberTags[i] ?? m.tag}
                  </span>
                  <span className="eco-leaf-icon text-sage-500 text-[0.7em]" />
                </div>
                <h3 className="text-sm md:text-base font-display text-white tracking-[-0.02em] leading-tight">
                  {m.name}
                </h3>
                <p className="text-xs md:text-sm text-sage-100/65 font-body font-light leading-snug mt-1.5 whitespace-pre-line">
                  {m.role}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Below: 21 partner brands strip + 21 real certifications */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.55 }}
          className="mt-14 md:mt-20 border-t border-sage-500/25 pt-8 md:pt-10"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('team.worldBrands')}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
              {certLogos.length} {t('team.trustedBy')}
            </div>
          </div>

          {/* Brand logos — 4-col grid showing all 16 brand logos from besteco */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-px bg-sage-500/10">
            {certLogos.map((brand, i) => (
              <motion.div
                key={`${brand.name}-${brand.file}`}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.6 + i * 0.04 }}
                className="group bg-forest-950 aspect-[4/3] flex flex-col items-center justify-center p-3 hover:bg-forest-800 transition-colors"
                title={brand.name}
              >
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-white">
                  <img
                    src={`/media/partners-real/${brand.file}`}
                    alt={brand.name}
                    loading="lazy"
                    className="max-w-[80%] max-h-[70%] w-auto h-auto object-contain"
                    style={{ filter: 'brightness(1.02)' }}
                  />
                </div>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-eyebrow text-sage-400/65 text-center line-clamp-1">
                  {brand.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;