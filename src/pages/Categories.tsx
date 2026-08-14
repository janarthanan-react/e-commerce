import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutGrid, ArrowRight } from 'lucide-react';
import { categories } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { DEDICATED_CATEGORY_SLUGS } from '@/utils/images';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const Categories: React.FC = () => {
  const navigate = useNavigate();

  // Only show categories that have their own distinct local image so the
  // grid never shows duplicate-looking tiles on mobile.
  const visible = categories.filter((c) => DEDICATED_CATEGORY_SLUGS.includes(c.slug));

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Categories' }]} />
      <PageHeader
        title="Shop by Category"
        subtitle="Browse hundreds of products across categories"
        icon={<LayoutGrid className="h-6 w-6" />}
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visible.map((cat, i) => {
          const count = getProductsByCategory(cat.slug).length;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.06 }}
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(`/category/${cat.slug}`)}
              className="card card-hover overflow-hidden group text-left relative"
            >
              <div className="h-40 overflow-hidden relative">
                <img
                  src={cat.banner || cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-bold text-lg leading-tight">{cat.name}</h3>
                  <span className="text-xs text-white/80">{count} products</span>
                </div>
              </div>
              <div className="p-3 flex items-center justify-between">
                <p className="text-xs text-ink-light line-clamp-1">{cat.description}</p>
                <ArrowRight className="h-4 w-4 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
