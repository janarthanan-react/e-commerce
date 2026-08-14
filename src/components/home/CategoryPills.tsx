import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '@/data/categories';
import { DEDICATED_CATEGORY_SLUGS } from '@/utils/images';

export const CategoryPills: React.FC = () => {
  const navigate = useNavigate();
  // Only show categories with a distinct local image to avoid duplicate thumbnails.
  const visible = categories.filter((c) => DEDICATED_CATEGORY_SLUGS.includes(c.slug));
  return (
    <section className="container-x py-4">
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
        {visible.slice(0, 16).map((cat, i) => (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
transition={{ delay: i * 0.03 }}
            whileHover={{ y: -6, scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => navigate(`/category/${cat.slug}`)}
            className="flex flex-col items-center gap-2 min-w-[80px] group"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white border border-line shadow-soft overflow-hidden group-hover:border-primary group-hover:shadow-lift group-hover:rotate-2 group-hover:scale-105 transition-all duration-300 ease-out-expo flex items-center justify-center">
              <img src={cat.image} alt={cat.name} className="h-full w-full object-cover group-hover:scale-125 transition-transform duration-500 ease-out-expo" loading="lazy" />
            </div>
            <span className="text-xs font-medium text-ink-light group-hover:text-primary group-hover:font-semibold truncate w-full text-center transition-all duration-300">{cat.name}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
};

export default CategoryPills;
