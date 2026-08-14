import React from 'react';
import { TrendingUp } from 'lucide-react';
import { getTrendingProducts } from '@/data/products';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const Trending: React.FC = () => {
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Trending' }]} />
      <PageHeader title="Trending Now" subtitle="What everyone is loving right now" icon={<TrendingUp className="h-6 w-6" />} gradient="from-accent to-indigo-700" />
      <ProductGrid products={getTrendingProducts()} emptyTitle="No trending products right now" />
    </div>
  );
};

export default Trending;
