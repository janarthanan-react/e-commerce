import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Store, ArrowRight } from 'lucide-react';
import { brands, featuredBrands } from '@/data/brands';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Rating from '@/components/ui/Rating';

export const Brands: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Brands' }]} />
      <PageHeader title="Shop by Brand" subtitle="Explore official brand stores" icon={<Store className="h-6 w-6" />} gradient="from-accent to-indigo-700" />

      <h3 className="section-title mb-4">Featured Brands</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {featuredBrands.map((b, i) => (
          <motion.button
            key={b.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 4) * 0.06 }}
            whileHover={{ y: -6, rotate: -0.5 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/brand/${b.slug}`)}
            className="card card-hover p-5 text-center"
          >
            <img src={b.logo} alt={b.name} className="w-20 h-20 object-contain mx-auto mb-3 rounded-2xl bg-gray-50 p-2" />
            <p className="font-bold text-ink">{b.name}</p>
            <Rating value={b.rating} size="xs" className="justify-center mt-1" />
            <p className="text-xs text-ink-light mt-1">{b.tagline}</p>
          </motion.button>
        ))}
      </div>

      <h3 className="section-title mb-4">All Brands</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {brands.map((b, i) => (
          <motion.button
            key={b.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 5) * 0.04 }}
            whileHover={{ y: -5 }}
            onClick={() => navigate(`/brand/${b.slug}`)}
            className="card p-4 flex items-center gap-3 card-hover text-left"
          >
            <img src={b.logo} alt={b.name} className="w-12 h-12 object-contain rounded-xl bg-gray-50 p-1.5" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-ink truncate">{b.name}</p>
              <p className="text-[10px] text-ink-light">{b.productCount} products</p>
            </div>
            <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Brands;
