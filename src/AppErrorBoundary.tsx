import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class AppErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    console.error('App Error:', error);
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('App crashed:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{padding: 40, color: '#fff', background: '#0f172a', minHeight: '100vh', fontFamily: 'sans-serif'}}>
          <h1 style={{color: '#ef4444'}}>Page failed to load</h1>
          <p>{this.state.error?.message || 'Unknown error'}</p>
          <pre style={{background: '#1e293b', padding: 16, borderRadius: 8, overflow: 'auto', fontSize: 12}}>
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default AppErrorBoundary;