import React from 'react';
import { Award } from 'lucide-react';
import { getBestSellers } from '@/data/products';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const BestSellers: React.FC = () => {
  return (
    <div className="container-x py-6 md:py-10 lg:py-12">
      <Breadcrumb items={[{ label: 'Best Sellers' }]} />
      <PageHeader title="Best Sellers" subtitle="Most loved products by our customers" icon={<Award className="h-6 w-6" />} gradient="from-secondary to-amber-600" />
      <ProductGrid products={getBestSellers()} emptyTitle="No best sellers right now" />
    </div>
  );
};

export default BestSellers;
