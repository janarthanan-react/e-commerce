import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useStore } from '@/contexts';
import { getProductById } from '@/data/products';
import { formatUSD } from '@/data/demo';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';
import { EmptyState } from '@/components/ui';
import { DEMO_WISHLIST_PRODUCTS } from '@/data/demo';
import ProductImage from '@/components/products/ProductImage';

export const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart, showToast } = useStore();
  const navigate = useNavigate();
  const realItems = wishlist.map(getProductById).filter(Boolean);
  const [demoItems, setDemoItems] = useState(DEMO_WISHLIST_PRODUCTS);

  const isDemo = realItems.length === 0;
  const items = isDemo ? demoItems : (realItems as NonNullable<typeof realItems[number]>[]);

  const removeDemo = (id: string) => {
    setDemoItems((prev) => prev.filter((p) => p.id !== id));
    showToast('Removed from wishlist');
  };

  const moveDemoToCart = (p: (typeof DEMO_WISHLIST_PRODUCTS)[number]) => {
    addToCart(p);
    removeDemo(p.id);
    showToast('Added to cart');
  };

  if (items.length === 0) {
    return (
      <div className="container-x py-6">
        <EmptyState
          icon={<Heart className="h-12 w-12" />}
          title="Your wishlist is empty"
          description="Save your favourite products here and buy them later."
          actionLabel="Explore Products"
          onAction={() => navigate('/products')}
        />
      </div>
    );
  }

  return (
    <div className="container-x py-6 md:py-10">
      <Breadcrumb items={[{ label: 'Wishlist' }]} />
      <PageHeader
        title="My Wishlist"
        subtitle={`${items.length} saved items`}
        icon={<Heart className="h-6 w-6" />}
        gradient="from-pink-500 to-rose-600"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {items.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="card card-hover overflow-hidden"
          >
            <div className="relative aspect-square bg-gray-50" onClick={() => navigate(`/product/${p.id}`)}>
<ProductImage src={p.imageUrl} alt={p.name} className="h-full w-full cursor-pointer" />
              {p.discount > 0 && <div className="absolute top-3 left-3"><Badge color="danger">{p.discount}% OFF</Badge></div>}
              <button
                onClick={() => (isDemo ? removeDemo(p.id) : toggleWishlist(p.id))}
                className="absolute top-3 right-3 p-2 rounded-lg bg-white/90 shadow text-danger hover:scale-110 transition-transform"
              >
                <Heart className="h-4 w-4 fill-current" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-ink line-clamp-1">{p.name}</h3>
              <Rating value={p.rating} size="xs" count={p.reviewCount} className="mt-1" />
              <div className="mt-2 flex items-center gap-2">
                <span className="font-extrabold text-ink">{formatUSD(p.price)}</span>
                <span className="text-xs line-through text-ink-light">{formatUSD(p.mrp)}</span>
              </div>
              <div className="flex gap-2 mt-3">
                <Button size="sm" className="flex-1 !py-2" onClick={() => (isDemo ? moveDemoToCart(p) : (addToCart(p), toggleWishlist(p.id)))}>
                  <ShoppingCart className="h-4 w-4" /> Add to Cart
                </Button>
                <Button size="sm" variant="ghost" onClick={() => (isDemo ? removeDemo(p.id) : toggleWishlist(p.id))}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
