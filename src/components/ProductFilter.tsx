import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Category = 'all' | 'cup' | 'plate' | 'board' | 'industrial';
type Material = 'all' | 'bagasse' | 'bamboo' | 'recycled';
type Application = 'all' | 'food' | 'industrial' | 'agricultural';

const PRODUCTS = [
  { id: 1, title: '三角甘蔗渣杯盖', spec: '80 / 90 mm', tags: ['100% 可降解', '可堆肥', '防水防油', '耐高温'], category: 'cup' as Category, material: 'bagasse' as Material, application: 'food' as Application },
  { id: 2, title: '甘蔗渣杯子', spec: '8 oz 可堆肥', tags: ['可堆肥', '防渗漏', '保温性好', '可微波'], category: 'cup' as Category, material: 'bagasse' as Material, application: 'food' as Application },
  { id: 3, title: '3 格餐盘', spec: '8.86 寸 · 白/原色', tags: ['三格分区', '可堆肥', '坚固耐用', '微波适用'], category: 'plate' as Category, material: 'bagasse' as Material, application: 'food' as Application },
  { id: 4, title: '环保板材', spec: '多厚度定制', tags: ['强度高', '防水防潮', '可回收', '支持定制'], category: 'board' as Category, material: 'bamboo' as Material, application: 'industrial' as Application },
  { id: 5, title: '竹纤维工业托盘', spec: '1200×800 mm 标准', tags: ['高强度', '可堆肥', '出口免检', '耐腐蚀'], category: 'industrial' as Category, material: 'bamboo' as Material, application: 'industrial' as Application },
  { id: 6, title: '再生纸浆包装盒', spec: '定制尺寸', tags: ['100% 再生', '可印刷', '抗震', '环保'], category: 'board' as Category, material: 'recycled' as Material, application: 'industrial' as Application },
];

const FILTER_COLORS: Record<string, string> = {
  cup: '#6dbd6d',
  plate: '#6d9dbd',
  board: '#bd9d6d',
  industrial: '#9d6dbd',
  bagasse: '#c8a96e',
  bamboo: '#6dbd6d',
  recycled: '#6d9dbd',
  food: '#bd6d6d',
  agricultural: '#9dbd6d',
};

const ProductFilter: React.FC = () => {
  const [cat, setCat] = useState<Category>('all');
  const [mat, setMat] = useState<Material>('all');
  const [app, setApp] = useState<Application>('all');

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (mat !== 'all' && p.material !== mat) return false;
      if (app !== 'all' && p.application !== app) return false;
      return true;
    });
  }, [cat, mat, app]);

  const clearFilters = () => { setCat('all'); setMat('all'); setApp('all'); };

  return (
    <div className="w-full">
      {/* Filter row */}
      <div className="flex flex-wrap gap-3 mb-6">
        {/* Category */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-white/40 font-body tracking-widest uppercase">Category</span>
          <div className="liquid-glass rounded-full p-1 flex gap-0.5">
            {(['all', 'cup', 'plate', 'board', 'industrial'] as Category[]).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-colors ${
                  cat === c ? 'bg-white text-black' : 'text-white/80 hover:text-white'
                }`}
              >
                {c === 'all' ? '全部' : c === 'cup' ? '杯盖/杯' : c === 'plate' ? '餐盘' : c === 'board' ? '板材' : '工业'}
              </button>
            ))}
          </div>
        </div>

        {/* Material */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-white/40 font-body tracking-widest uppercase">Material</span>
          <div className="liquid-glass rounded-full p-1 flex gap-0.5">
            {(['all', 'bagasse', 'bamboo', 'recycled'] as Material[]).map((m) => (
              <button
                key={m}
                onClick={() => setMat(m)}
                className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-colors ${
                  mat === m ? 'bg-white text-black' : 'text-white/80 hover:text-white'
                }`}
              >
                {m === 'all' ? '全部' : m === 'bagasse' ? '甘蔗渣' : m === 'bamboo' ? '竹纤维' : '再生纸'}
              </button>
            ))}
          </div>
        </div>

        {/* Application */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-white/40 font-body tracking-widest uppercase">Application</span>
          <div className="liquid-glass rounded-full p-1 flex gap-0.5">
            {(['all', 'food', 'industrial', 'agricultural'] as Application[]).map((a) => (
              <button
                key={a}
                onClick={() => setApp(a)}
                className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-colors ${
                  app === a ? 'bg-white text-black' : 'text-white/80 hover:text-white'
                }`}
              >
                {a === 'all' ? '全部' : a === 'food' ? '餐饮' : a === 'industrial' ? '工业' : '农业'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count + clear */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-white/50 font-body">
          {filtered.length} products found
        </span>
        {(cat !== 'all' || mat !== 'all' || app !== 'all') && (
          <button onClick={clearFilters} className="text-xs text-white/40 hover:text-white transition-colors font-body underline">
            Clear filters
          </button>
        )}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="liquid-glass rounded-2xl p-5 flex flex-col gap-3"
            >
              {/* Category badge */}
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] font-body font-medium px-2 py-0.5 rounded-full border"
                  style={{ color: FILTER_COLORS[product.category], borderColor: FILTER_COLORS[product.category] + '60' }}
                >
                  {product.category === 'cup' ? '杯/盖' : product.category === 'plate' ? '餐盘' : product.category === 'board' ? '板材' : '工业'}
                </span>
                <span className="text-xs text-white/30 font-body">{product.spec}</span>
              </div>
              <h3 className="font-body text-base text-white font-medium leading-snug">{product.title}</h3>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {product.tags.map(tag => (
                  <span key={tag} className="text-[10px] text-white/50 font-body px-2 py-0.5 rounded-full bg-white/[0.04]">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-white/40 font-body text-sm">
          No products match your filters. Try adjusting your selection.
        </div>
      )}
    </div>
  );
};

export default ProductFilter;
