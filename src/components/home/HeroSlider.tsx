import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { banners } from '@/data/content';

export const HeroSlider: React.FC = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);

  const next = useCallback(() => {
    setDir(1);
    setCurrent((c) => (c + 1) % banners.length);
  }, []);
  const prev = useCallback(() => {
    setDir(-1);
    setCurrent((c) => (c - 1 + banners.length) % banners.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  const b = banners[current];

  return (
    <section className="container-x pt-3 md:pt-6">
      <div className="relative rounded-2xl md:rounded-3xl overflow-hidden h-[260px] sm:h-[300px] md:h-[420px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute inset-0 bg-gradient-to-r ${b.gradient}`}
          >
            <div className="absolute inset-0 bg-ink/20" />
            <img src={b.image} alt={b.title} className="absolute inset-0 h-full w-full object-cover mixed-blend-overlay" />
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative flex flex-col justify-center h-full p-4 sm:p-6 md:p-12 max-w-[86%] sm:max-w-lg"
            >
              <span className="inline-flex self-start text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-white/20 text-white rounded-full px-2.5 py-1 sm:px-3 sm:py-1 mb-2 sm:mb-3 backdrop-blur">
                {b.badge}
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white font-display leading-tight mb-2 break-words">
                {b.title}
              </h1>
              <p className="text-white/90 text-xs sm:text-sm md:text-lg mb-4 sm:mb-6 max-w-[24rem]">{b.subtitle}</p>
              <motion.button
                whileHover={{ scale: 1.05, x: 4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(b.link)}
                className="self-start flex items-center gap-2 bg-white text-ink font-bold rounded-xl sm:rounded-2xl px-4 py-2.5 sm:px-6 sm:py-3 shadow-lift text-sm sm:text-base"
              >
                {b.cta} <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </motion.button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center hover:bg-white/40 transition-colors">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center hover:bg-white/40 transition-colors">
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
              className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
