import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, SlidersHorizontal, X } from 'lucide-react';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import ProductGrid from '@/components/products/ProductGrid';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Chip from '@/components/ui/Chip';
import { SORT_OPTIONS, PRICE_RANGES, DISCOUNT_OPTIONS } from '@/constants';
import { SortOption } from '@/types';
import Button from '@/components/ui/Button';

export const AllProducts: React.FC = () => {
  const [sort, setSort] = useState<SortOption>('popularity');
  const [catFilter, setCatFilter] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 99999]);
  const [selectedDiscount, setSelectedDiscount] = useState<number | null>(null);
  const [inStock, setInStock] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (catFilter.length > 0) list = list.filter((p) => catFilter.includes(p.category));
    if (selectedDiscount) list = list.filter((p) => p.discount >= selectedDiscount);
    if (inStock) list = list.filter((p) => p.stock > 0);
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sort) {
      case 'price-low': list.sort((a, b) => a.price - b.price); break;
      case 'price-high': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'discount': list.sort((a, b) => b.discount - a.discount); break;
      case 'newest': list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); break;
      default: list;
    }
    return list;
  }, [sort, catFilter, priceRange, selectedDiscount, inStock]);

  const toggleCat = (slug: string) => {
    setCatFilter((c) => c.includes(slug) ? c.filter((x) => x !== slug) : [...c, slug]);
  };

  const Filters = () => (
    <div className="space-y-5">
      <div>
        <h4 className="font-bold text-ink text-sm mb-3">Category</h4>
        <div className="flex flex-wrap gap-2">
          {categories.slice(0, 12).map((c) => (
            <Chip key={c.id} active={catFilter.includes(c.slug)} onClick={() => toggleCat(c.slug)}>
              {c.name}
            </Chip>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-ink text-sm mb-3">Price Range</h4>
        <div className="grid grid-cols-2 gap-2">
          {PRICE_RANGES.map((r) => (
            <Chip key={r.label} active={priceRange[0] === r.min && priceRange[1] === r.max} onClick={() => setPriceRange([r.min, r.max])}>
              {r.label}
            </Chip>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-ink text-sm mb-3">Discount</h4>
        <div className="flex flex-wrap gap-2">
          {DISCOUNT_OPTIONS.map((d) => (
            <Chip key={d} active={selectedDiscount === d} onClick={() => setSelectedDiscount(d === selectedDiscount ? null : d)}>
              {d}% or more
            </Chip>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-ink text-sm mb-3">Availability</h4>
        <Chip active={inStock} onClick={() => setInStock(!inStock)}>In Stock Only</Chip>
      </div>
      {(catFilter.length > 0 || selectedDiscount || priceRange[0] > 0 || inStock) && (
        <Button variant="ghost" onClick={() => { setCatFilter([]); setSelectedDiscount(null); setPriceRange([0, 99999]); setInStock(false); }}>
          <X className="h-4 w-4" /> Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Products' }]} />
      <PageHeader
        title="All Products"
        subtitle={`${filtered.length} products available`}
        icon={<Package className="h-6 w-6" />}
        right={
          <div className="flex items-center gap-3">
            <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)} className="input !w-auto !py-2 text-sm bg-white/20 text-white border-white/30 [&>option]:text-ink">
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button onClick={() => setFiltersOpen(!filtersOpen)} className="md:hidden p-2 rounded-xl bg-white/15 text-white">
              <SlidersHorizontal className="h-5 w-5" />
            </button>
          </div>
        }
      />

      <div className="flex gap-6">
        {/* Filter sidebar - desktop */}
        <div className="hidden md:block w-64 shrink-0">
          <div className="sticky top-24 card p-5">
            <h3 className="font-bold text-ink mb-4 flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" /> Filters</h3>
            <Filters />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <ProductGrid products={filtered} emptyTitle="No products match your filters" />
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
