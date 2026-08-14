import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { getFlashSaleProducts } from '@/data/products';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Countdown from '@/components/ui/Countdown';

export const FlashSale: React.FC = () => {
  const products = getFlashSaleProducts();
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Flash Sale' }]} />
      <PageHeader
        title="Flash Sale"
        subtitle="Limited-time deals that vanish fast!"
        icon={<Zap className="h-6 w-6" />}
        gradient="from-danger to-rose-700"
right={<Countdown targetTime={Date.now() + 1000 * 60 * 60 * 5} />}
      />
      <ProductGrid products={products} emptyTitle="No flash sale items right now — check back soon!" />
    </div>
  );
};

export default FlashSale;
