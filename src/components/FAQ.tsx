import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface FAQItem { q: string; a: string; category?: string }

const FAQS_EN: FAQItem[] = [
  { category: 'Materials', q: 'What materials do you use?', a: 'We use sugarcane bagasse, bamboo fiber, recycled pulp, and agricultural straw fiber. All are 100% biodegradable and compostable within 90-180 days in industrial composting facilities.' },
  { category: 'Materials', q: 'Are your products food-safe?', a: 'Yes. Our products are certified by FDA, LFGB, BRCGS, OK Compost, and BPI. They are microwave-safe up to 100°C and freezer-safe down to -25°C.' },
  { category: 'Certifications', q: 'Which certifications do you hold?', a: 'We hold 283 IP rights including FSC, BRCGS, FDA, ISO 9001, ISO 14001, CNAS, SGS, LFGB, OK Compost, and BPI. We are a National High-Tech Enterprise of China.' },
  { category: 'Manufacturing', q: 'What is your minimum order quantity (MOQ)?', a: 'Standard products MOQ is 10,000 pieces. Custom OEM/ODM orders start at 50,000 pieces. Sample orders can be as low as 100 pieces for evaluation.' },
  { category: 'Manufacturing', q: 'What is your typical lead time?', a: '6 weeks on average for standard orders, 8-10 weeks for custom tooling. Rush orders are available for an additional fee.' },
  { category: 'Shipping', q: 'Do you ship internationally?', a: 'Yes, we ship to 40+ countries worldwide. We have production bases in Panyu (Guangzhou) and Longyan (Fujian) to serve both domestic and overseas markets with optimized logistics.' },
  { category: 'Sustainability', q: 'How do you measure carbon reduction?', a: 'We use third-party verified Life Cycle Assessment (LCA) reports. Switching from plastic to bagasse typically saves 1.8-2.4 kg CO₂ equivalent per kg of packaging.' },
  { category: 'Customization', q: 'Can you customize products with my logo?', a: 'Absolutely. We offer full OEM/ODM services including custom tooling, embossed logos, custom colors, and bespoke packaging design. Our engineering team can develop prototypes in 7-10 days.' },
];

const FAQS_ZH: FAQItem[] = [
  { category: '材料', q: '你们使用什么材料？', a: '我们使用甘蔗渣、竹纤维、再生纸浆和秸秆纤维。所有材料在工业堆肥设施中 90-180 天内可 100% 生物降解和堆肥。' },
  { category: '材料', q: '产品是否食品级安全？', a: '是的。我们的产品通过 FDA、LFGB、BRCGS、OK Compost、BPI 等认证。可微波加热至 100°C，冷冻至 -25°C。' },
  { category: '认证', q: '你们拥有哪些认证？', a: '我们持有 283 项自主知识产权，包括 FSC、BRCGS、FDA、ISO 9001、ISO 14001、CNAS、SGS、LFGB、OK Compost、BPI。是国家高新技术企业。' },
  { category: '生产', q: '最小起订量是多少？', a: '标准产品 MOQ 为 10,000 件。定制 OEM/ODM 订单从 50,000 件起。评估样品订单可低至 100 件。' },
  { category: '生产', q: '典型交期是多久？', a: '标准订单平均 6 周，定制模具 8-10 周。可提供加急订单，附加费用另计。' },
  { category: '运输', q: '你们提供国际运输吗？', a: '是的，我们出口到 40 多个国家。在广州番禹和福建龙岩设有生产基地，可优化国内外物流。' },
  { category: '可持续', q: '如何测量碳减排？', a: '我们使用第三方认证的 LCA 生命周期评估报告。从塑料切换到甘蔗渣，每公斤包装可减少 1.8-2.4 kg CO₂ 当量。' },
  { category: '定制', q: '可以定制带有我们 Logo 的产品吗？', a: '完全可以。我们提供完整的 OEM/ODM 服务，包括定制模具、压印 Logo、定制颜色和专属包装设计。工程团队可在 7-10 天内开发原型。' },
];

const FAQ: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');
  const items = isEn ? FAQS_EN : FAQS_ZH;
  const [open, setOpen] = useState<number | null>(0);

  const categories = Array.from(new Set(items.map(i => i.category)));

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
          <h2 className="font-heading italic text-4xl md:text-5xl lg:text-[4rem] leading-[0.9] tracking-[-2px] text-white">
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
