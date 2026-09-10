import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from './Icons';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject, useOrdinalLabel } from '@/hooks';
import { SITE } from '@/content';

interface ProductItem { title: string; spec: string; desc: string; tags: string[] }
interface MaterialItem { title: string; desc: string }
interface ExtendedProduct { label: string; spec: string }

/**
 * Capabilities — eco bento grid showcasing 16 real besteco products + materials
 *
 * Layout:
 *   Hero tile (1 large, takes 1 row of 2 in bento grid)
 *   Supporting tiles (varying sizes — true bento variety)
 *   Extended catalogue (16-cell grid of every product)
 *
 * Theme: deep forest surface, sage accents, real product photography
 */
const Capabilities: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const items = useTranslationObject<ProductItem[]>('products.items') ?? [];
  const materials = useTranslationObject<MaterialItem[]>('products.materials') ?? [];
  // Catalog labels + specs are localized; image paths stay in content.ts.
  const extendedI18n = useTranslationObject<Record<string, ExtendedProduct>>('products.extended') ?? {};
  const extended = SITE.products.extended.map((p, i) => ({
    src: p.src,
    i18nKey: p.i18nKey,
    label: extendedI18n[p.i18nKey]?.label ?? extendedI18n[String(i)]?.label ?? '',
    spec: extendedI18n[p.i18nKey]?.spec ?? extendedI18n[String(i)]?.spec ?? '',
  }));
  // Per-item ordinal tag rendered in the current locale.
  const itemTags = items.map((_, i) => useOrdinalLabel('product', i));
  const materialTags = materials.map((_, i) => useOrdinalLabel('product', i));
  void extended; // (used below via extended i18n)

  // Bento: 12-col grid with mixed cell sizes for visual variety
  const cellClasses = [
    'md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto',
    'md:col-span-5 md:row-span-1 aspect-[4/3] md:aspect-auto',
    'md:col-span-5 md:row-span-1 aspect-[4/3] md:aspect-auto',
  ];

  return (
    <section
      id="products"
      className="relative min-h-screen overflow-hidden bg-forest-950 scroll-mt-20"
    >
      <div className="absolute inset-0 eco-veins opacity-30 pointer-events-none" />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-end mb-10 md:mb-14">
          <div className="lg:col-span-8">
            <motion.div
              {...fadeUp}
              className="flex items-center gap-3 mb-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
                <span className="eco-leaf-icon" />
                {t('products.sectionLabel')}
              </span>
              <span className="h-px flex-1 max-w-[80px] bg-sage-500/25" />
              <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
                {t('products.materialsLabel')}
              </span>
            </motion.div>

            <motion.h2
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="text-[clamp(2.25rem,5.5vw,4.75rem)] font-display text-white tracking-[-0.04em] leading-[0.95] headline-safe whitespace-pre-line max-w-[18ch]"
            >
              {t('products.title')}
            </motion.h2>
          </div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-sage-500/20"
          >
            <p className="text-sm md:text-base text-sage-100/80 font-body font-light leading-snug max-w-[40ch]">
              {t('products.description')}
            </p>
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mt-4 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('products.footerTag')}
            </div>
          </motion.div>
        </div>

        {/* Bento grid — 4 hero product cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 md:auto-rows-[minmax(200px,1fr)]">
          {items.map((item, i) => {
            const isHero = i === 0;
            const isBoard = i === 3; // Full-width editorial tile for the eco board
            if (isBoard) {
              return (
                <motion.a
                  key={item.title}
                  href="/contact"
                  onClick={(e) => { e.preventDefault(); navigate('/contact'); }}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.4 + i * 0.08 }}
                  className="group md:col-span-12 md:row-span-1 relative overflow-hidden bg-forest-900 border border-sage-500/15 hover:border-sage-500/40 transition-colors"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                    <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto overflow-hidden">
                      <img
                        src={SITE.products.images[i]}
                        alt={item.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/70 via-forest-950/20 to-transparent md:bg-gradient-to-r" />
                      <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
                        {itemTags[i] ?? `0${i + 1}`}
                      </div>
                    </div>
                    <div className="md:col-span-7 p-5 md:p-8 flex flex-col justify-center bg-gradient-to-br from-forest-900 via-forest-900 to-forest-950">
                      <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-3 flex items-center gap-2">
                        <span className="eco-leaf-icon" />
                        {item.spec}
                      </div>
                      <h3 className="text-2xl md:text-[2.25rem] font-display text-white tracking-[-0.025em] leading-[1.05] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-sage-100/85 font-body font-light max-w-[52ch] leading-snug mb-4">
                        {item.desc}
                      </p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 mb-5">
                        {item.tags.map((tag, idx) => (
                          <span key={tag} className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/85 flex items-center">
                            {tag}
                            {idx < item.tags.length - 1 && <span className="ml-3 text-sage-500/40">/</span>}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-sage-300 group-hover:text-sage-200 transition-colors">
                        <span className="font-mono text-[10px] uppercase tracking-eyebrow">
                          {t('contact.formTitle')}
                        </span>
                        <span className="w-8 h-8 rounded-full border border-sage-500/40 flex items-center justify-center group-hover:bg-sage-500 group-hover:text-forest-950 group-hover:border-sage-500 transition-colors">
                          <ArrowUpRight size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.a>
              );
            }
            return (
              <motion.a
                key={item.title}
                href="/contact"
                onClick={(e) => { e.preventDefault(); navigate('/contact'); }}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.4 + i * 0.08 }}
                className={`group relative overflow-hidden bg-forest-900 border border-sage-500/15 hover:border-sage-500/40 ${cellClasses[i]} transition-colors`}
              >
                <img
                  src={SITE.products.images[i]}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />

                {/* Eco gradient overlay */}
                <div className={`absolute inset-0 ${isHero ? 'bg-gradient-to-t from-forest-950/95 via-forest-950/30 to-forest-950/0' : 'bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-forest-950/10'}`} />

                {/* Top-left number tag */}
                <div className="absolute top-4 left-4 md:top-5 md:left-5 font-mono text-[10px] uppercase tracking-eyebrow text-sage-400">
                  {itemTags[i] ?? `0${i + 1}`}
                </div>

                {/* Top-right arrow */}
                <div className="absolute top-4 right-4 md:top-5 md:right-5 w-9 h-9 rounded-full border border-sage-500/40 flex items-center justify-center text-white group-hover:bg-sage-500 group-hover:text-forest-950 group-hover:border-sage-500 transition-colors">
                  <ArrowUpRight size={14} />
                </div>

                {/* Bottom content */}
                <div className={`absolute left-0 right-0 bottom-0 p-4 md:p-6 ${isHero ? 'md:p-8' : ''}`}>
                  {isHero ? (
                    <>
                      <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-3 flex items-center gap-2">
                        <span className="eco-leaf-icon" />
                        {item.spec}
                      </div>
                      <h3 className="text-3xl md:text-5xl font-display text-white tracking-[-0.03em] leading-[1.0] headline-safe mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-sage-100/85 font-body font-light max-w-[36ch] leading-snug">
                        {item.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {item.tags.map((tag) => (
                          <span key={tag} className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/85">
                            {tag} /
                          </span>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-2">
                        {item.spec}
                      </div>
                      <h3 className="text-xl md:text-2xl font-display text-white tracking-[-0.025em] leading-tight mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-sage-100/70 font-body font-light leading-snug max-w-[28ch]">
                        {item.desc}
                      </p>
                    </>
                  )}
                </div>
              </motion.a>
            );
          })}

          {/* Fourth tile — full-bleed editorial card showing product line overview */}
          <motion.a
            href="/contact"
            onClick={(e) => { e.preventDefault(); navigate('/contact'); }}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.7 }}
            className="group md:col-span-12 md:row-span-1 relative aspect-[16/5] overflow-hidden bg-forest-900 border border-sage-500/15 hover:border-sage-500/40 transition-colors"
          >
            <img
              src={SITE.about.productsLineImage}
              alt="Product line overview"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/60 to-transparent" />
            <div className="absolute inset-0 flex items-center px-5 md:px-8">
              <div className="flex-1">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-2 flex items-center gap-2">
                  <span className="eco-leaf-icon" />
                  {t('products.productLibrary')}
                </div>
                <h3 className="text-xl md:text-3xl font-display text-white tracking-[-0.025em] leading-tight headline-safe">
                  {t('products.lids')}
                </h3>
              </div>
              <div className="hidden md:flex items-center gap-4 shrink-0">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/70 text-right">
                  {t('products.browse')}<br/>{t('products.lids')}
                </div>
                <span className="w-10 h-10 rounded-full border border-sage-500/40 flex items-center justify-center text-white group-hover:bg-sage-500 group-hover:text-forest-950 group-hover:border-sage-500 transition-colors">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </motion.a>
        </div>

        {/* Materials Index */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.85 }}
          className="mt-12 md:mt-16 border-t border-sage-500/20 pt-8 md:pt-10"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('products.materialsIndex')}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
              {materials.length} {t('products.fiberStreams')}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 md:gap-x-10">
            {materials.map((m, i) => (
              <div key={m.title} className="border-t border-sage-500/20 pt-4">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 mb-2 flex items-center gap-2">
                  <span className="eco-leaf-icon" />
                  M.{materialTags[i] ?? `0${i + 1}`}
                </div>
                <div className="text-xl md:text-2xl font-display text-white tracking-[-0.025em] leading-tight mb-2">
                  {m.title}
                </div>
                <p className="text-xs md:text-sm text-sage-100/70 font-body font-light leading-snug">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Real product gallery — 16 products from besteco.com.hk */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.95 }}
          className="mt-12 md:mt-16 border-t border-sage-500/20 pt-8 md:pt-10"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('products.catalogueTitle')}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-400/65">
              {t('products.catalogueSubtitle', { n: SITE.products.extended.length })}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {extended.map((p, i) => (
              <motion.div
                key={`${p.src}-${i}`}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 1.0 + i * 0.04 }}
                className="group relative aspect-square overflow-hidden bg-forest-900 border border-sage-500/15 hover:border-sage-500/40 transition-colors"
              >
                <img
                  src={p.src}
                  alt={p.label}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-2.5">
                  <div className="font-mono text-[9px] uppercase tracking-eyebrow text-sage-400 mb-0.5">
                    {p.spec}
                  </div>
                  <div className="text-[11px] md:text-xs font-body text-white leading-tight line-clamp-2">
                    {p.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Capabilities;