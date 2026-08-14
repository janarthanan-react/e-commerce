import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Store } from 'lucide-react';
import { brands } from '@/data/brands';
import { getProductsByBrand } from '@/data/products';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { EmptyState } from '@/components/ui';

export const BrandDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const brand = brands.find((b) => b.slug === slug);
  const products = useMemo(() => (slug ? getProductsByBrand(slug) : []), [slug]);

  if (!brand) return <div className="container-x py-20"><EmptyState title="Brand not found" /></div>;

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Brands', path: '/brands' }, { label: brand.name }]} />
      <div className="flex items-center gap-4 mb-6">
        <img src={brand.logo} alt={brand.name} className="w-20 h-20 object-contain rounded-2xl bg-white p-3 shadow-soft" />
        <div>
          <h1 className="text-2xl font-extrabold text-ink font-display">{brand.name}</h1>
          <p className="text-sm text-ink-light">{brand.tagline}</p>
          <p className="text-xs text-ink-light mt-1">Since {brand.established} · ★ {brand.rating}</p>
        </div>
      </div>
      <PageHeader title={`${brand.name} Store`} subtitle={`${products.length} products from ${brand.name}`} icon={<Store className="h-6 w-6" />} />
      <ProductGrid products={products} emptyTitle="No products from this brand yet" />
    </div>
  );
};

export default BrandDetails;
