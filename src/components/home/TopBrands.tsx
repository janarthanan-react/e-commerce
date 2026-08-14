import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { featuredBrands } from '@/data/brands';
import SectionHeading from '@/components/ui/SectionHeading';

export const TopBrands: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="container-x section !pt-6">
      <SectionHeading title="Top Brands" subtitle="Shop from the world's most loved brands" link="/brands" icon={<Award className="h-6 w-6 text-secondary" />} />
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
        {featuredBrands.map((brand, i) => (
          <motion.button
            key={brand.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/brand/${brand.slug}`)}
            className="card p-4 flex flex-col items-center gap-2 group"
          >
<div className="w-16 h-16 rounded-full bg-gray-50 overflow-hidden border-2 border-gray-100 group-hover:border-primary transition-colors flex items-center justify-center">
              <img src={brand.logo} alt={brand.name} className="h-full w-full object-contain p-2" loading="lazy" />
            </div>
            <span className="text-xs font-semibold text-ink group-hover:text-primary truncate w-full text-center">{brand.name}</span>
            <span className="text-[10px] text-success font-bold">★ {brand.rating}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
};

export default TopBrands;
