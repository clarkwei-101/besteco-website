import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './index.css';
import './i18n';
import { useLenis } from './hooks';
import { ThemeProvider } from './context/ThemeContext';

const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useLenis();
  return <>{children}</>;
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <ThemeProvider>
        <LenisProvider>
          <App />
        </LenisProvider>
      </ThemeProvider>
    </HelmetProvider>
  </React.StrictMode>,
);
