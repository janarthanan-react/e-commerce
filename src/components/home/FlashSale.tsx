import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, ArrowRight, Flame } from 'lucide-react';
import { getFlashSaleProducts } from '@/data/products';
import ProductCard from '@/components/products/ProductCard';
import Countdown from '@/components/ui/Countdown';
import SectionHeading from '@/components/ui/SectionHeading';

const saleEnds = Date.now() + 6 * 3600 * 1000;

export const FlashSale: React.FC = () => {
  const navigate = useNavigate();
  const products = getFlashSaleProducts();

  return (
    <section className="container-x section">
      <div className="rounded-3xl bg-gradient-to-r from-danger via-red-500 to-rose-600 p-5 md:p-8 overflow-hidden relative">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-10 w-64 h-64 rounded-full bg-white/5" />

        <div className="relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
<div className="flex items-center gap-2 mb-2">
                <Zap className="h-6 w-6 text-white fill-white animate-glow-pulse" />
                <h2 className="text-2xl md:text-3xl font-extrabold text-white font-display flex items-center gap-2">
                  FLASH SALE <Flame className="h-6 w-6 animate-tilt" />
                </h2>
              </div>
              <p className="text-white/80 text-sm">Hurry! Prices drop & rise as the clock ticks.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-white/80 text-sm font-semibold">Ends in</span>
              <Countdown targetTime={saleEnds} variant="solid" showLabels />
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate('/flash-sale')}
                className="flex items-center gap-1 text-white font-bold hover:underline ml-2"
              >
                View All <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
            {products.slice(0, 10).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlashSale;
