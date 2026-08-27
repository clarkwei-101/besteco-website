import { Suspense, lazy, Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

const ThreeScene = lazy(() => import('./ThreeScene'));

const ThreeFallback: React.FC = () => (
  <div 
    className="fixed inset-0 -z-10"
    style={{ 
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #064e3b 100%)',
      position: 'fixed',
      inset: 0
    }}
  />
);

const ThreeSceneWithErrorBoundary: React.FC = () => {
  return (
    <ThreeErrorBoundary fallback={<ThreeFallback />}>
      <div className="fixed inset-0 -z-10">
        <Suspense fallback={<ThreeFallback />}>
          <ThreeScene />
        </Suspense>
      </div>
    </ThreeErrorBoundary>
  );
};

export default ThreeSceneWithErrorBoundary;
