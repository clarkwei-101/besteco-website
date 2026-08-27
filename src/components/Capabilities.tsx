import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from './Icons';
import { SITE } from '@/content';

const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

interface ProductItem { title: string; spec: string; desc: string; tags: string[] }
interface MaterialItem { title: string; desc: string }

interface ProductCardProps {
  index: number;
  image: string;
  title: string;
  spec: string;
  desc: string;
  tags: string[];
  delay: number;
}

const ProductCard: React.FC<ProductCardProps> = ({
  index,
  image,
  title,
  spec,
  desc,
  tags,
  delay,
}) => (
  <motion.div
    {...fadeUp}
    transition={{ ...fadeUp.transition, delay }}
    className="liquid-glass rounded-[1.5rem] overflow-hidden flex flex-col group"
  >
    <div className="relative aspect-[4/3] overflow-hidden bg-white">
      <motion.img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      <div className="absolute top-3 left-3 liquid-glass rounded-full px-3 py-1 text-[10px] text-white font-body tracking-widest">
        {String(index + 1).padStart(2, '0')}
      </div>
    </div>

    <div className="p-5 flex-1 flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="text-[10px] text-white/60 font-body tracking-widest uppercase">
          {spec}
        </div>
        <ArrowUpRight size={16} className="text-white/60 group-hover:text-white transition-colors" />
      </div>

      <h3 className="font-heading italic text-2xl md:text-[1.75rem] tracking-[-1px] leading-tight text-white">
        {title}
      </h3>

      <p className="text-xs md:text-sm text-white/85 font-body font-light leading-snug mt-2">
        {desc}
      </p>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/85 font-body"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Capabilities: React.FC = () => {
  const { t } = useTranslation();
  const items = t('products.items', { returnObjects: true }) as ProductItem[];
  const materials = t('products.materials', { returnObjects: true }) as MaterialItem[];

  return (
    <section
      id="products"
      className="min-h-screen overflow-hidden bg-black relative scroll-mt-20"
    >
      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col min-h-screen">
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <motion.div
              {...fadeUp}
              className="text-sm font-body text-white/80 mb-6"
            >
              {t('products.label')}
            </motion.div>
            <motion.h2
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="font-heading italic text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px] text-white whitespace-pre-line max-w-3xl"
            >
              {t('products.title')}
            </motion.h2>
            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
              className="mt-6 text-sm md:text-base text-white/85 font-body font-light max-w-2xl leading-snug"
            >
              {t('products.description')}
            </motion.p>
          </div>
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.45 }}
            className="text-xs font-body text-white/60 max-w-xs md:text-right tracking-widest uppercase"
          >
            {t('products.footerTag')}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <ProductCard
              key={item.title}
              index={i}
              image={SITE.products.images[i]}
              title={item.title}
              spec={item.spec}
              desc={item.desc}
              tags={item.tags}
              delay={0.35 + i * 0.1}
            />
          ))}
        </div>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.85 }}
          className="mt-10 liquid-glass rounded-[1.25rem] p-6 flex flex-col md:flex-row gap-6"
        >
          <div className="text-sm font-body text-white/80 md:w-32 shrink-0">
            // Materials
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
            {materials.map((m) => (
              <div key={m.title} className="text-left">
                <div className="font-heading italic text-2xl tracking-[-1px] text-white">
                  {m.title}
                </div>
                <div className="text-xs text-white/80 font-body font-light mt-1.5 leading-snug">
                  {m.desc}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Capabilities;