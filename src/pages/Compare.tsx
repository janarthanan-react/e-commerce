import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GitCompare, ShoppingCart, X } from 'lucide-react';
import { useStore } from '@/contexts';
import { getProductById } from '@/data/products';
import { formatINR } from '@/utils/formatters';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui';
import ProductImage from '@/components/products/ProductImage';

export const Compare: React.FC = () => {
  const { compare, toggleCompare, clearCompare, addToCart } = useStore();
  const navigate = useNavigate();
  const items = compare.map(getProductById).filter(Boolean) as NonNullable<ReturnType<typeof getProductById>>[];

  if (items.length === 0) {
    return (
      <div className="container-x py-6">
        <EmptyState
          icon={<GitCompare className="h-12 w-12" />}
          title="Nothing to compare"
          description="Select up to 4 products using the compare button on product cards."
          actionLabel="Browse Products"
          onAction={() => navigate('/products')}
        />
      </div>
    );
  }

  const allSpecs = Array.from(new Set(items.flatMap((p) => p.specifications.map((s) => s.label))));

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Compare' }]} />
      <PageHeader
        title="Compare Products"
        subtitle={`Comparing ${items.length} products`}
        icon={<GitCompare className="h-6 w-6" />}
        gradient="from-accent to-indigo-700"
        right={<Button variant="white" size="sm" onClick={clearCompare}><X className="h-4 w-4" /> Clear All</Button>}
      />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] card">
          <thead>
            <tr>
              <th className="p-4 text-left text-sm text-ink-light w-40">Product</th>
              {items.map((p) => (
                <th key={p.id} className="p-4 text-center">
                  <div className="flex justify-end mb-2">
                    <button onClick={() => toggleCompare(p.id)} className="text-ink-light hover:text-danger"><X className="h-4 w-4" /></button>
                  </div>
<ProductImage src={p.imageUrl} alt={p.name} className="w-24 h-24 rounded-2xl mx-auto mb-2" />
                  <p className="text-sm font-semibold text-ink">{p.name}</p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 text-sm font-semibold text-ink bg-gray-50">Price</td>
              {items.map((p) => (
                <td key={p.id} className="p-3 text-center">
                  <span className="font-bold text-ink">{formatINR(p.price)}</span>
                  {p.discount > 0 && <span className="block text-xs text-success">{p.discount}% off</span>}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3 text-sm font-semibold text-ink bg-gray-50">Brand</td>
              {items.map((p) => <td key={p.id} className="p-3 text-center text-sm text-ink">{p.brand}</td>)}
            </tr>
            <tr>
              <td className="p-3 text-sm font-semibold text-ink bg-gray-50">Rating</td>
              {items.map((p) => <td key={p.id} className="p-3 text-center text-sm text-ink">★ {p.rating} ({p.reviewCount})</td>)}
            </tr>
            <tr>
              <td className="p-3 text-sm font-semibold text-ink bg-gray-50">Delivery</td>
              {items.map((p) => <td key={p.id} className="p-3 text-center text-sm text-success">{p.deliveryTime}</td>)}
            </tr>
            {allSpecs.slice(0, 6).map((spec) => (
              <tr key={spec}>
                <td className="p-3 text-sm font-semibold text-ink bg-gray-50">{spec}</td>
                {items.map((p) => {
                  const s = p.specifications.find((x) => x.label === spec);
                  return <td key={p.id} className="p-3 text-center text-sm text-ink">{s ? s.value : '- -'}</td>;
                })}
              </tr>
            ))}
            <tr>
              <td className="p-3 bg-gray-50" />
              {items.map((p) => (
                <td key={p.id} className="p-4 text-center">
                  <Button size="sm" onClick={() => addToCart(p)}>
                    <ShoppingCart className="h-4 w-4" /> Add to Cart
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Compare;
