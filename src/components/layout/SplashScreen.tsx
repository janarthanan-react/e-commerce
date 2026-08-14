import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SplashScreenProps {
  duration?: number; // ms to show the splash before fading out
  onDone?: () => void;
}

/**
 * SplashScreen
 * ------------
 * A branded JANZO boot screen shown on app startup.
 * Displays an animated logo + progress bar for `duration` ms (default 2000),
 * then fades out and calls onDone.
 */
export const SplashScreen: React.FC<SplashScreenProps> = ({ duration = 2000, onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, [duration]);

  useEffect(() => {
    if (!visible) {
      const doneTimer = window.setTimeout(() => onDone?.(), 400);
      return () => window.clearTimeout(doneTimer);
    }
    return undefined;
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-primary via-primary-700 to-accent overflow-hidden"
        >
      {/* Decorative blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-accent/40 blur-2xl" />
      <div className="absolute top-1/3 right-8 w-40 h-40 rounded-full bg-white/10 blur-xl" />

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16 }}
        className="relative flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-24 h-24 rounded-3xl bg-white shadow-glow flex items-center justify-center mb-6"
        >
          <span className="font-display text-4xl font-extrabold text-primary">J</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          animate={{ opacity: 1, letterSpacing: '0.08em' }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl font-extrabold text-white tracking-widest"
        >
          JANZO
        </motion.h1>

        <p className="mt-2 text-white/80 text-sm font-medium tracking-wide">
          Everything you need, delivered faster
        </p>
      </motion.div>

      {/* Progress bar */}
      <div className="mt-10 w-56 h-1.5 rounded-full bg-white/20 overflow-hidden">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: duration / 1000, ease: 'easeInOut' }}
          className="h-full rounded-full bg-white"
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 text-white/70 text-xs font-medium tracking-widest uppercase"
      >
        Loading…
      </motion.p>
    </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
