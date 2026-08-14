import React from 'react';
import { Sun, Flame } from 'lucide-react';
import { products } from '@/data/products';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const TodaysDeals: React.FC = () => {
  const deals = products.filter((p) => p.discount >= 20 || p.isFlashSale).sort((a, b) => b.discount - a.discount);
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Today\'s Deals' }]} />
      <PageHeader title="Today's Deals" subtitle="Fresh discounts updated daily" icon={<Flame className="h-6 w-6" />} gradient="from-orange-500 to-red-600" />
      <ProductGrid products={deals} emptyTitle="No deals available right now" />
    </div>
  );
};

export default TodaysDeals;
