import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PackageIcon, BuildingIcon, UtensilsIcon } from './Icons';

const CASES = [
  {
    id: 'eu-brand',
    company: '欧洲快餐连锁品牌',
    companyEn: 'European Fast-Food Chain',
    industry: '餐饮 / Food Service',
    material: '甘蔗渣杯盖 + 餐盘',
    volume: '50 万件/月',
    co2: '120 t/月',
    quote: '从塑料杯盖切换到百市生态的甘蔗渣杯盖后，我们在欧盟市场的合规成本降低了 35%。产品品质稳定，交期准时。',
    quoteEn: 'Switching to BestEco\'s bagasse lids cut our EU compliance costs by 35%. Quality is consistent, delivery is always on time.',
    color: '#6dbd6d',
  },
  {
    id: 'us-brand',
    company: '北美电商包装商',
    companyEn: 'North American E-commerce Packaging',
    industry: '电商 / E-commerce',
    material: '竹纤维缓冲托盘',
    volume: '200 万件/月',
    co2: '380 t/月',
    quote: '竹纤维托盘的可堆肥特性让我们得以实现 100% 包装可回收承诺，消费者满意度显著提升。',
    quoteEn: 'The compostable bamboo trays helped us achieve our 100% recyclable packaging pledge. Customer satisfaction scores improved significantly.',
    color: '#6d9dbd',
  },
  {
    id: 'apac-brand',
    company: '亚太区酒店集团',
    companyEn: 'Asia-Pacific Hotel Group',
    industry: '酒店 / Hospitality',
    material: '全品类纸塑餐具',
    volume: '80 万件/月',
    co2: '95 t/月',
    quote: '我们的 ESG 报告连续两年获得高分评价，百市生态的专利技术和稳定供应是我们选择的关键原因。',
    quoteEn: 'Our ESG report scored top marks for two consecutive years. BestEco\'s patented technology and reliable supply were key to our decision.',
    color: '#9dbd6d',
  },
];

const CASE_ICONS = [BuildingIcon, UtensilsIcon, PackageIcon];

const CaseStudies: React.FC = () => {
  const { i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');
  const [active, setActive] = useState(0);
  const activeCase = CASES[active];
  const ActiveIcon = CASE_ICONS[active];

  return (
    <section id="cases" className="py-24 px-8 md:px-16 lg:px-20 bg-black relative scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-[4rem] leading-[1] tracking-[-0.035em] text-white pb-1">
            {isEn ? 'Trusted by\nLeading Brands' : '全球品牌\n的共同选择'}
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Case selector */}
          <div className="flex lg:flex-col gap-3 lg:w-64 shrink-0">
            {CASES.map((c, i) => {
              const Icon = CASE_ICONS[i];
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(i)}
                  className={`text-left p-4 rounded-2xl transition-all flex items-start gap-3 ${
                    active === i
                      ? 'bg-white text-black'
                      : 'liquid-glass text-white/70 hover:text-white'
                  }`}
                >
                  <Icon
                    size={20}
                    className={active === i ? 'text-black shrink-0 mt-0.5' : 'text-white/60 shrink-0 mt-0.5'}
                  />
                  <div>
                    <div className={`font-body text-sm font-medium ${active === i ? 'text-black' : ''}`}>
                      {isEn ? c.companyEn : c.company}
                    </div>
                    <div className={`text-[10px] font-body mt-1 ${active === i ? 'text-black/50' : 'text-white/40'}`}>
                      {c.industry}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Case detail */}
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 liquid-glass rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `${activeCase.color}20`, color: activeCase.color }}
              >
                <ActiveIcon size={22} />
              </div>
              <div>
                <h3 className="font-body text-lg text-white font-medium">
                  {isEn ? activeCase.companyEn : activeCase.company}
                </h3>
                <div className="text-xs text-white/50 font-body">{activeCase.industry}</div>
              </div>
            </div>

            <blockquote className="border-l-2 border-white/20 pl-5 mb-8">
              <p className="font-body text-sm text-white/80 leading-relaxed">
                {isEn ? activeCase.quoteEn : activeCase.quote}
              </p>
            </blockquote>

            <div className="grid grid-cols-3 gap-4">
              {[
                { label: isEn ? 'Material' : '使用材料', value: activeCase.material },
                { label: isEn ? 'Volume/Month' : '月供货量', value: activeCase.volume },
                { label: isEn ? 'CO₂ Saved' : '月减碳量', value: activeCase.co2 },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <div className="font-body text-[10px] text-white/40 uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="font-display text-base text-white tracking-[-0.025em]">{stat.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
