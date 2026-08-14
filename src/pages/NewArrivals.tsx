import React from 'react';
import { Sparkles } from 'lucide-react';
import { getNewArrivals } from '@/data/products';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const NewArrivals: React.FC = () => {
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'New Arrivals' }]} />
      <PageHeader title="New Arrivals" subtitle="Fresh stock just landed" icon={<Sparkles className="h-6 w-6" />} gradient="from-accent to-blue-700" />
      <ProductGrid products={getNewArrivals()} emptyTitle="No new arrivals yet" />
    </div>
  );
};

export default NewArrivals;
