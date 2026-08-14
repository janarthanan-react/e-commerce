import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import ProductCard from './ProductCard';
import { EmptyState, Loader } from '@/components/ui';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  columns?: 2 | 3 | 4 | 5;
  mobileColumns?: 1 | 2;
}

const colMap = {
  2: {
    1: 'grid-cols-1 md:grid-cols-2',
    2: 'grid-cols-2',
  },
  3: {
    1: 'grid-cols-1 md:grid-cols-3',
    2: 'grid-cols-2 md:grid-cols-3',
  },
  4: {
    1: 'grid-cols-1 md:grid-cols-4 lg:grid-cols-5',
    2: 'grid-cols-2 md:grid-cols-4 lg:grid-cols-5',
  },
  5: {
    1: 'grid-cols-1 md:grid-cols-4 lg:grid-cols-5',
    2: 'grid-cols-2 md:grid-cols-4 lg:grid-cols-5',
  },
};

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading,
  emptyTitle = 'No products found',
  emptyDescription = 'Try adjusting your filters or search.',
  columns = 4,
  mobileColumns = 2,
}) => {
  if (loading) return <Loader label="Loading products..." />;
  if (products.length === 0) return <EmptyState title={emptyTitle} description={emptyDescription} />;

  return (
    <div className={`grid ${colMap[columns][mobileColumns]} gap-4 lg:gap-8 items-stretch`}>
      {products.map((p, i) => (
        <div key={p.id} className="content-visibility-auto flex">
          <ProductCard product={p} index={i} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
