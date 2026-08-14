import React from 'react';
import { motion } from 'framer-motion';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  fullScreen?: boolean;
}

export const LogoBall: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <div className="relative" style={{ width: size, height: size }}>
    <motion.div
      className="absolute inset-0 rounded-full bg-primary"
      animate={{ scale: [1, 1.15, 1], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.4, repeat: Infinity }}
    />
    <motion.div
      className="absolute inset-2 rounded-full bg-white"
      animate={{ scale: [1, 0.85, 1] }}
      transition={{ duration: 1.4, repeat: Infinity }}
    />
    <motion.div
      className="absolute inset-0 rounded-full border-2 border-secondary"
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

export const Loader: React.FC<LoaderProps> = ({ size = 'md', label, fullScreen }) => {
  const s = { sm: 24, md: 40, lg: 60 }[size];
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface/80 backdrop-blur-sm">
        <LogoBall size={s} />
        {label && <p className="mt-4 text-sm font-medium text-ink-light animate-pulse">{label}</p>}
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <LogoBall size={s} />
      {label && <p className="mt-4 text-sm font-medium text-ink-light animate-pulse">{label}</p>}
    </div>
  );
};

export default Loader;
