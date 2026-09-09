import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTranslationObject } from '@/hooks';

interface FAQItem { q: string; a: string; category?: string }

const FAQ: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');
  const items = useTranslationObject<FAQItem[]>('faq.items') ?? [];
  const [open, setOpen] = useState<number | null>(0);

  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category).filter((c): c is string => Boolean(c)))),
    [items]
  );

  return (
    <section id="faq" className="py-24 px-8 md:px-16 lg:px-20 bg-black relative scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="text-sm font-body text-white/60 mb-4">// FAQ</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-[4rem] leading-[1] tracking-[-0.035em] text-white pb-1">
            {isEn ? 'Common Questions\nAnswered' : '常见问题\n一一解答'}
          </h2>
          <p className="mt-4 text-sm md:text-base text-white/70 max-w-2xl font-body font-light leading-snug">
            {isEn
              ? 'Everything you need to know about our materials, certifications, manufacturing and sustainability practices.'
              : '关于材料、认证、生产工艺和可持续实践的所有信息。'}
          </p>
        </motion.div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <span key={cat} className="liquid-glass rounded-full px-3 py-1 text-xs font-body text-white/70">
              {cat}
            </span>
          ))}
        </div>

        {/* FAQ list */}
        <div className="flex flex-col gap-3">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="liquid-glass rounded-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
                aria-expanded={open === i}
              >
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-[10px] text-white/40 font-body tracking-widest uppercase shrink-0">
                    {item.category}
                  </span>
                  <span className="text-base text-white font-body font-medium">
                    {item.q}
                  </span>
                </div>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xl text-white/60 shrink-0"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-0 text-sm text-white/70 font-body font-light leading-relaxed border-t border-white/[0.06]">
                      <div className="pt-4">{item.a}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 liquid-glass rounded-2xl p-8 text-center"
        >
          <p className="text-sm text-white/70 font-body mb-4">
            {isEn ? 'Still have questions? Our team responds within 24 hours.' : '还有问题？我们的团队 24 小时内回复。'}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-black rounded-full px-6 py-3 text-sm font-body font-medium hover:bg-white/90 transition-colors"
          >
            {t('hero.ctaPrimary')} →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
