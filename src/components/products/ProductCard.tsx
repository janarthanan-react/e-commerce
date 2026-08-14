import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, GitCompare, Eye, ShoppingCart, Zap, Truck, Share2, CheckCircle2, Star } from 'lucide-react';
import { Product } from '@/types';
import { useStore } from '@/contexts';
import { formatINR } from '@/utils/formatters';
import Rating from '@/components/ui/Rating';
import Badge from '@/components/ui/Badge';
import QuickView from './QuickView';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCardBase: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, compare } = useStore();
  const [quickView, setQuickView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const comparing = compare.includes(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickView(true);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.share({ title: product.name, url: window.location.href });
    } catch {
      /* ignore */
    }
  };

  return (
    <>
<motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate(`/product/${product.id}`)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative w-full cursor-pointer bg-white rounded-3xl border border-line/70 shadow-soft overflow-hidden transition-all duration-300 ease-out-expo hover:shadow-lift hover:border-primary/40 hover:shadow-glow flex flex-col h-full will-change-transform"
      >
        {/* Shine sweep overlay */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl">
          <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%] skew-x-[-20deg] transition-transform duration-700 ease-out group-hover:translate-x-[400%]" />
        </div>
{/* Offer badges above image */}
        {(product.discount > 0 || product.isFlashSale) && (
          <div className="flex items-center gap-2 px-3 pt-3 md:px-4 md:pt-4">
            {product.discount > 0 && (
              <Badge color="danger">{product.discount}% OFF</Badge>
            )}
            {product.isFlashSale && (
              <Badge color="warning" pulse>
                <Zap className="h-3 w-3" /> Flash
              </Badge>
            )}
          </div>
        )}

{/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
          <ProductImage
            src={product.imageUrl}
            alt={product.name}
            fit="cover"
            className="h-full w-full transition-transform duration-500 group-hover:scale-110"
          />
{/* Image swap on hover (lazy-mounted only when hovered to save memory/bandwidth) */}
          {hovered && product.images[1] && (
            <ProductImage
              src={product.images[1]}
              alt=""
              fit="cover"
              className="absolute inset-0 h-full w-full"
            />
          )}

          {/* Action buttons on hover */}
          <div className={`absolute right-3 top-12 flex flex-col gap-2 transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'} sm:opacity-0 sm:translate-x-4 opacity-100 translate-x-0`}>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
              className={`p-2.5 rounded-xl shadow-soft transition-colors ${wishlisted ? 'bg-danger text-white' : 'bg-white/90 text-ink hover:text-danger'}`}
            >
              <Heart className={`h-4 w-4 ${wishlisted && 'fill-current'}`} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleQuickView}
              className="p-2.5 rounded-xl bg-white/90 shadow-soft text-ink hover:text-accent transition-colors"
            >
              <Eye className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={(e) => { e.stopPropagation(); toggleCompare(product.id); }}
              className={`p-2.5 rounded-xl shadow-soft transition-colors ${comparing ? 'bg-accent text-white' : 'bg-white/90 text-ink hover:text-accent'}`}
            >
              <GitCompare className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-white/90 shadow-soft text-ink hover:text-primary transition-colors"
            >
              <Share2 className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Delivery badge */}
          {product.fastDelivery && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/90 backdrop-blur rounded-full px-2 py-1 text-[10px] font-semibold text-success">
              <Truck className="h-3 w-3" /> {product.deliveryTime}
            </div>
          )}
        </div>

{/* Content */}
        <div className="p-3 md:p-4 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-light">{product.brand}</p>
          <h3 className="mt-1 text-sm font-semibold text-ink line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-center gap-2">
            <Rating value={product.rating} size="xs" />
            <span className="text-[11px] text-ink-light">({product.reviewCount})</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-base font-extrabold text-ink">{formatINR(product.price)}</span>
            <span className="text-xs line-through text-ink-light">{formatINR(product.mrp)}</span>
          </div>
          <div className="mt-1 text-[11px] text-ink-light">{product.weight}</div>
        </div>

{/* Add to cart bar */}
        <div className="px-3 md:px-4 pb-3 md:pb-4 mt-auto">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all duration-300 ${added ? 'bg-success text-white' : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'}`}
          >
            {added ? (
              <>
                <span>✓</span> Added
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" /> Add to Cart
              </>
            )}
</motion.button>
        </div>

        {/* Added-to-cart popup animation */}
        <AnimatePresence>
          {added && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 bg-white/70 backdrop-blur-sm flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.3, y: 24, rotate: -8, opacity: 0 }}
                animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
                exit={{ scale: 0.5, y: 20, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="flex flex-col items-center gap-2 text-center px-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  transition={{ delay: 0.1, duration: 0.45 }}
                  className="w-16 h-16 rounded-full bg-success/15 flex items-center justify-center"
                >
                  <motion.div
                    animate={{ rotate: [0, -12, 12, 0] }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                  >
                    <CheckCircle2 className="h-9 w-9 text-success" />
                  </motion.div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm font-extrabold text-ink"
                >
                  Added to Cart!
                </motion.p>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-1 text-[11px] text-ink-light"
                >
                  <Star className="h-3 w-3 fill-warning text-warning" />
                  Keep shopping or view your cart
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

<QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </>
  );
};

export const ProductCard = React.memo(ProductCardBase);

export default ProductCard;
