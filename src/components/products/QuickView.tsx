import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Zap, Heart } from 'lucide-react';
import { Product } from '@/types';
import { useStore } from '@/contexts';
import { formatINR } from '@/utils/formatters';
import Modal from '@/components/ui/Modal';
import Rating from '@/components/ui/Rating';
import Button from '@/components/ui/Button';
import ProductImage from './ProductImage';

interface QuickViewProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export const QuickView: React.FC<QuickViewProps> = ({ product, open, onClose }) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const wishlisted = isWishlisted(product.id);

  return (
    <Modal open={open} onClose={onClose} size="lg" showClose={false}>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="rounded-2xl overflow-hidden bg-gray-50 aspect-square mb-3">
            <ProductImage
              src={activeImg === 0 ? product.imageUrl : product.images[activeImg]}
              alt={product.name}
              className="h-full w-full"
            />
          </div>
          <div className="flex gap-2">
            {[product.imageUrl, ...product.images.slice(1)].map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-primary' : 'border-transparent'}`}
              >
                <ProductImage src={img} alt="" className="h-full w-full" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-primary">{product.brand}</p>
          <h3 className="text-xl font-bold text-ink mt-1">{product.name}</h3>
          <div className="mt-2 flex items-center gap-2">
            <Rating value={product.rating} showCount count={product.reviewCount} />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-extrabold text-ink">{formatINR(product.price)}</span>
            <span className="text-lg line-through text-ink-light">{formatINR(product.mrp)}</span>
            <span className="text-sm font-bold text-success">{product.discount}% OFF</span>
          </div>
          <p className="mt-3 text-sm text-ink-light line-clamp-3">{product.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.highlights.map((h) => (
              <span key={h} className="bg-primary/10 text-primary text-xs font-semibold rounded-full px-3 py-1">
                ✓ {h}
              </span>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <Button onClick={() => addToCart(product)}>
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </Button>
            <Button variant="gradient" onClick={() => { addToCart(product); navigate('/checkout'); }}>
              <Zap className="h-4 w-4" /> Buy Now
            </Button>
            <Button variant="outline" onClick={() => toggleWishlist(product.id)}>
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-danger text-danger' : ''}`} />
            </Button>
          </div>
          <button
            onClick={() => { onClose(); navigate(`/product/${product.id}`); }}
            className="mt-4 text-sm font-semibold text-accent hover:underline"
          >
            View Full Details →
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default QuickView;
