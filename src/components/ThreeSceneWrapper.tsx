import { Suspense, lazy, ReactNode } from 'react';

// Three.js 组件懒加载，单独处理
const ThreeScene = lazy(() => import('./ThreeScene'));

const ThreeFallback: React.FC = () => (
  <div 
    className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900"
    style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #064e3b 100%)' }}
  />
);

export const ThreeSceneWithBoundary: React.FC<{ children?: ReactNode }> = ({ children }) => {
  return (
    <Suspense fallback={<ThreeFallback />}>
      <ThreeScene />
      {children}
    </Suspense>
  );
};

export default ThreeSceneWithBoundary;
