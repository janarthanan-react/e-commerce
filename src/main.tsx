import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import { StoreProvider } from './contexts';
import SplashScreen from './components/layout/SplashScreen';
import './styles/index.css';

const Root: React.FC = () => {
  const [splashDone, setSplashDone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem('splashShown') === 'true';
  });

  const handleSplashDone = () => {
    window.sessionStorage.setItem('splashShown', 'true');
    setSplashDone(true);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!splashDone && <SplashScreen duration={2000} onDone={handleSplashDone} />}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: splashDone ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="min-h-screen"
        style={{ visibility: splashDone ? 'visible' : 'hidden' }}
      >
        <BrowserRouter>
          <StoreProvider>
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
          </StoreProvider>
        </BrowserRouter>
      </motion.div>
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
