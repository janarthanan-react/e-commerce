import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FolderOpen } from 'lucide-react';
import { getCategory } from '@/data/categories';
import { getProductsByCategory, products } from '@/data/products';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Chip from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui';

export const CategoryDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const cat = getCategory(slug || '');
  const categoryProducts = useMemo(() => (slug ? getProductsByCategory(slug) : []), [slug]);
  const [sub, setSub] = useState<string | null>(null);
  const [sort, setSort] = useState('popularity');

  const filtered = useMemo(() => {
    let list = sub ? categoryProducts.filter((p) => (p.tags?.[0] || '').toLowerCase().includes(sub.toLowerCase())) : categoryProducts;
    switch (sort) {
      case 'price-low': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-high': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'discount': list = [...list].sort((a, b) => b.discount - a.discount); break;
      default: list = list;
    }
    return list;
  }, [categoryProducts, sub, sort]);

  if (!cat) return <div className="container-x py-20"><EmptyState title="Category not found" /></div>;

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Categories', path: '/categories' }, { label: cat.name }]} />
      <PageHeader
        title={cat.name}
        subtitle={cat.description}
        icon={<FolderOpen className="h-6 w-6" />}
        gradient="from-accent to-indigo-700"
        right={
          <div className="flex items-center gap-2">
            <span className="text-white/80 text-sm">{categoryProducts.length} products</span>
          </div>
        }
      />

      {/* Subcategory chips */}
      <div className="flex gap-2 flex-wrap mb-6">
        <Chip active={!sub} onClick={() => setSub(null)}>All</Chip>
        {cat.subCategories.map((s) => (
          <Chip key={s} active={sub === s} onClick={() => setSub(sub === s ? null : s)}>
            {s}
          </Chip>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-ink-light">Showing {filtered.length} products</p>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="input !w-auto !py-2 text-sm">
          <option value="popularity">Popularity</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="discount">Biggest Discount</option>
        </select>
      </div>

      <ProductGrid products={filtered} emptyTitle="No products in this category" />

      {/* Related */}
      <div className="mt-12">
        <h2 className="section-title mb-4">You may also like</h2>
        <ProductGrid products={products.filter((p) => p.category !== slug && p.isTrending).slice(0, 4)} />
      </div>
    </div>
  );
};

export default CategoryDetails;
