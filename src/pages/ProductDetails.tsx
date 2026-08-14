import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Zap, Heart, Share2, GitCompare,
  Truck, ShieldCheck, RotateCcw, Package, ChevronDown, ChevronUp,
  Minus, Plus, Star,
} from 'lucide-react';
import { getProductById, getProductsByCategory, getRecommended } from '@/data/products';
import { useStore } from '@/contexts';
import { formatINR, formatDate } from '@/utils/formatters';
import ProductGrid from '@/components/products/ProductGrid';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { EmptyState } from '@/components/ui';
import ProductImage from '@/components/products/ProductImage';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProductById(id) : undefined;
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, compare, addRecentlyViewed } = useStore();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [showAllRev, setShowAllRev] = useState(false);

  React.useEffect(() => { if (id) addRecentlyViewed(id); }, [id]);

  const related = useMemo(() => product ? getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4) : [], [product]);
  const recommended = useMemo(() => getRecommended().slice(0, 4), []);

  if (!product) return <div className="container-x py-20"><EmptyState title="Product not found" description="The product you're looking for doesn't exist or has been removed." actionLabel="Browse Products" onAction={() => navigate('/products')} /></div>;

  const wishlisted = isWishlisted(product.id);
  const comparing = compare.includes(product.id);

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[
        { label: 'Home', path: '/' },
        { label: 'Categories', path: '/categories' },
        { label: product.category.replace(/-/g, ' '), path: `/category/${product.category}` },
        { label: product.name },
      ]} />

      <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
        {/* Gallery */}
        <div>
          <div className="relative rounded-3xl overflow-hidden bg-gray-50 aspect-square mb-3 group">
<ProductImage
              src={activeImg === 0 ? product.imageUrl : product.images[activeImg]}
              alt={product.name}
              className="h-full w-full transition-transform duration-500 group-hover:scale-110"
            />
            {product.discount > 0 && (
              <div className="absolute top-4 left-4">
                <Badge color="danger" pulse>{product.discount}% OFF</Badge>
              </div>
            )}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => toggleWishlist(product.id)}
                className={`p-2.5 rounded-xl shadow-soft backdrop-blur transition-colors ${wishlisted ? 'bg-danger text-white' : 'bg-white/90 text-ink'}`}
              >
                <Heart className={`h-5 w-5 ${wishlisted && 'fill-current'}`} />
              </motion.button>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => toggleCompare(product.id)}
                className={`p-2.5 rounded-xl shadow-soft backdrop-blur transition-colors ${comparing ? 'bg-accent text-white' : 'bg-white/90 text-ink'}`}
              >
                <GitCompare className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-colors ${activeImg === i ? 'border-primary' : 'border-transparent hover:border-gray-200'}`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{product.brand}</p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-ink mt-1 font-display">{product.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Rating value={product.rating} size="md" showCount count={product.reviewCount} />
            <Badge color="success">{product.stock} in stock</Badge>
            {product.freeDelivery && <Badge color="primary">Free Delivery</Badge>}
          </div>
          <div className="mt-5 flex items-center gap-3">
            <span className="text-3xl font-extrabold text-ink">{formatINR(product.price)}</span>
            <span className="text-xl line-through text-ink-light">{formatINR(product.mrp)}</span>
            <Badge color="danger" pulse>{product.discount}% OFF</Badge>
          </div>
          <p className="text-xs text-ink-light mt-1">+ ₹49 delivery fee (free above ₹499)</p>

          {/* Highlights */}
          <div className="mt-5 space-y-2">
            {product.highlights.slice(0, 5).map((h) => (
              <div key={h} className="flex items-center gap-2 text-sm text-ink">
                <Star className="h-3.5 w-3.5 text-primary fill-primary" /> {h}
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mt-5">
            <p className={`text-sm text-ink-light leading-relaxed ${showFullDesc ? '' : 'line-clamp-3'}`}>
              {product.description}
            </p>
            <button onClick={() => setShowFullDesc(!showFullDesc)} className="text-xs font-semibold text-primary hover:underline mt-1">
              {showFullDesc ? 'Show less' : 'Read more'}
            </button>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 bg-gray-100 rounded-2xl p-1 w-fit">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 rounded-xl bg-white hover:bg-gray-50 flex items-center justify-center">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-bold text-ink">{qty}</span>
              <button onClick={() => setQty(Math.min(99, qty + 1))} className="w-10 h-10 rounded-xl bg-primary text-white hover:bg-primary-600 flex items-center justify-center">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button size="lg" fullWidth onClick={() => addToCart(product, qty)}>
              <ShoppingCart className="h-5 w-5" /> Add to Cart
            </Button>
            <Button variant="gradient" size="lg" onClick={() => { addToCart(product, qty); navigate('/checkout'); }}>
              <Zap className="h-5 w-5" /> Buy Now
            </Button>
          </div>

          {/* Delivery info */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              { icon: <Truck className="h-4 w-4" />, label: 'Delivery', value: product.deliveryTime, color: 'text-success' },
              { icon: <RotateCcw className="h-4 w-4" />, label: 'Returns', value: product.returnPolicy, color: 'text-ink' },
              { icon: <ShieldCheck className="h-4 w-4" />, label: 'Warranty', value: product.warranty, color: 'text-accent' },
              { icon: <Package className="h-4 w-4" />, label: 'Weight', value: product.weight, color: 'text-ink' },
            ].map((item) => (
              <div key={item.label} className="bg-gray-50 rounded-2xl p-3 flex items-center gap-3">
                <div className={`${item.color} bg-white rounded-xl p-2`}>{item.icon}</div>
                <div>
                  <p className="text-xs text-ink-light">{item.label}</p>
                  <p className={`text-sm font-semibold ${item.color}`}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Specifications */}
          <div className="mt-6">
            <h3 className="font-bold text-ink mb-3">Specifications</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {product.specifications.map((s) => (
                <div key={s.label} className="flex justify-between py-1.5 border-b border-line/50">
                  <span className="text-sm text-ink-light">{s.label}</span>
                  <span className="text-sm font-semibold text-ink">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Rating distribution */}
      {product.ratingSummary && (
        <div className="mt-10 card p-6">
          <h3 className="font-bold text-ink mb-4">Customer Ratings</h3>
          <div className="flex items-start gap-6 flex-wrap">
            <div className="text-center">
              <div className="text-4xl font-extrabold text-ink">{product.rating}</div>
              <Rating value={product.rating} size="sm" />
              <p className="text-xs text-ink-light mt-1">{product.reviewCount} reviews</p>
            </div>
            <div className="flex-1 max-w-md space-y-1.5">
              {product.ratingSummary.slice().reverse().map((rs) => (
                <div key={rs.star} className="flex items-center gap-2 text-sm">
                  <span className="text-ink-light w-8">{rs.star} ★</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(100, (rs.count / Math.max(...product.ratingSummary!.map((x) => x.count))) * 100)}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-warning"
                    />
                  </div>
                  <span className="text-ink-light w-8 text-right">{rs.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reviews */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="mt-6">
          <h3 className="font-bold text-ink mb-4">Reviews</h3>
          <div className="space-y-3">
            {(showAllRev ? product.reviews : product.reviews.slice(0, 3)).map((r) => (
              <div key={r.id} className="card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <img src={r.userAvatar} alt={r.userName} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-ink">{r.userName}</p>
                    <div className="flex items-center gap-2">
                      <Rating value={r.rating} size="xs" />
                      <span className="text-[10px] text-ink-light">{formatDate(r.date)}</span>
                    </div>
                  </div>
                  {r.verified && <Badge color="primary">Verified</Badge>}
                </div>
                <p className="text-xs text-ink-light mb-1 font-semibold">{r.title}</p>
                <p className="text-sm text-ink">{r.comment}</p>
                <p className="text-xs text-ink-light mt-2">{r.helpful} people found this helpful</p>
              </div>
            ))}
            {product.reviews.length > 3 && (
              <button onClick={() => setShowAllRev(!showAllRev)} className="text-sm font-semibold text-primary hover:underline">
                {showAllRev ? 'Show less' : `View all ${product.reviews.length} reviews`}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Related products */}
      <div className="mt-10">
        <h2 className="section-title mb-4">Related Products</h2>
        <ProductGrid products={related} />
      </div>
      <div className="mt-6">
        <h2 className="section-title mb-4">Recommended For You</h2>
        <ProductGrid products={recommended} />
      </div>
    </div>
  );
};

export default ProductDetails;
