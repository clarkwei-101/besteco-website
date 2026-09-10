import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { LeafIcon, XIcon } from './Icons';
import { useBodyScrollLock, useFocusTrap } from '@/hooks';

interface MaterialOption {
  key: 'bagasse' | 'bamboo' | 'straw' | 'recycled';
  factor: number;
}

interface ScenarioOption {
  key: 'cup' | 'container' | 'industrial';
  plastic: number;
  unit: string;
}

const MATERIALS: MaterialOption[] = [
  { key: 'bagasse', factor: 0.38 },
  { key: 'bamboo', factor: 0.52 },
  { key: 'straw', factor: 0.44 },
  { key: 'recycled', factor: 0.31 },
];

const SCENARIOS: ScenarioOption[] = [
  { key: 'cup', plastic: 2, unit: 'pcs/day' },
  { key: 'container', plastic: 25, unit: 'pcs/day' },
  { key: 'industrial', plastic: 50, unit: 'kg/day' },
];

const CarbonCalculator: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useTranslation();
  const [material, setMaterial] = useState(0);
  const [scenario, setScenario] = useState(0);
  const [days, setDays] = useState(30);
  const [quantity, setQuantity] = useState(SCENARIOS[0].plastic);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  // Only lock the body scroll while the modal is actually open. The
  // previous version locked unconditionally, which is a footgun if
  // the modal is ever conditionally mounted.
  useBodyScrollLock(true);
  useFocusTrap(dialogRef, true);

  const factor = MATERIALS[material].factor;
  const co2 = factor * quantity * days;

  const formatKg = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(2)} t` : `${v.toFixed(1)} kg`);
  const trees = (co2 / 21).toFixed(1);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="carbon-calc-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
      className="fixed inset-0 z-[var(--z-toast)] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <motion.div
        ref={dialogRef}
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
        tabIndex={-1}
        className="relative z-10 w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="bg-black/40 border-b border-white/[0.06] px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-white/50 font-body tracking-widest uppercase">
              {t('carbon.subtitle')}
            </div>
            <h2 id="carbon-calc-title" className="font-display text-2xl text-white tracking-[-0.025em]">
              {t('carbon.title')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('carbon.subtitle')}
            className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <XIcon size={16} />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div>
            <label className="text-xs text-white/60 font-body tracking-widest uppercase block mb-2">
              {t('carbon.material')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {MATERIALS.map((m, i) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMaterial(i)}
                  aria-pressed={material === i}
                  className={`px-3 py-2.5 rounded-xl text-xs font-body font-medium text-left transition-all ${
                    material === i
                      ? 'bg-white text-black'
                      : 'liquid-glass text-white/80 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {t(`carbon.mat_${m.key}`)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-white/60 font-body tracking-widest uppercase block mb-2">
              {t('carbon.scenario')}
            </label>
            <div className="flex flex-col gap-1.5">
              {SCENARIOS.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => { setScenario(i); setQuantity(s.plastic); }}
                  aria-pressed={scenario === i}
                  className={`px-4 py-2.5 rounded-xl text-xs font-body text-left transition-all flex items-center gap-3 ${
                    scenario === i
                      ? 'bg-white text-black'
                      : 'liquid-glass text-white/80 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${scenario === i ? 'bg-black/40' : 'bg-white/20'}`}
                  />
                  <span>{t(`carbon.${s.key}`)}</span>
                  <span className={`ml-auto text-[10px] ${scenario === i ? 'text-black/50' : 'text-white/40'}`}>
                    {s.plastic} {s.unit}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-white/60 font-body tracking-widest uppercase block mb-2">
              {t('carbon.quantity')} / {SCENARIOS[scenario].unit}
            </label>
            <input
              type="range"
              min={1}
              max={scenario === 2 ? 500 : 200}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              aria-label={t('carbon.quantity')}
              className="w-full accent-white"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-body mt-1">
              <span aria-hidden="true">1</span>
              <span className="text-white font-medium text-xs" aria-live="polite">
                {quantity} {SCENARIOS[scenario].unit}
              </span>
              <span aria-hidden="true">{scenario === 2 ? 500 : 200}</span>
            </div>
          </div>

          <div>
            <label className="text-xs text-white/60 font-body tracking-widest uppercase block mb-2">
              {t('carbon.period')}
            </label>
            <div className="flex gap-2" role="radiogroup" aria-label={t('carbon.period')}>
              {[7, 30, 90, 365].map((d) => (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={days === d}
                  onClick={() => setDays(d)}
                  className={`flex-1 py-2 rounded-xl text-xs font-body font-medium transition-all ${
                    days === d
                      ? 'bg-white text-black'
                      : 'liquid-glass text-white/80 hover:text-white'
                  }`}
                >
                  {t(`carbon.period_${d}`)}
                </button>
              ))}
            </div>
          </div>

          <div
            className="bg-[#1a2a1a] border border-[#2d5a2d]/50 rounded-2xl p-5 mt-2"
            aria-live="polite"
          >
            <div className="text-[10px] text-[#6dbd6d] font-body tracking-widest uppercase text-center mb-3">
              {t('carbon.result')}
            </div>
            <div className="text-center">
              <div className="display-num text-white tracking-[-2px]">
                {formatKg(co2)}
              </div>
              <div className="text-xs text-white/50 font-body mt-1">
                {t('carbon.savedIn')} {days === 365 ? t('carbon.year') : `${days}${t('carbon.days')}`}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 bg-black/20 rounded-xl py-2.5">
              <span className="text-lg" aria-hidden="true"><LeafIcon size={18} /></span>
              <span className="text-sm text-[#6dbd6d] font-body font-medium">
                {t('carbon.trees', { trees })}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 bg-white text-black rounded-xl font-body font-medium text-sm hover:bg-white/90 transition-colors"
          >
            {t('carbon.learnMore')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CarbonCalculator;
