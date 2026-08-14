import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Plus, Minus, Trash2, ArrowRight, Tag, PersonStanding,
} from 'lucide-react';
import { useStore } from '@/contexts';
import { FREE_DELIVERY_THRESHOLD } from '@/constants';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { EmptyState } from '@/components/ui';
import { coupons } from '@/data/coupons';
import { DEMO_CART_PRODUCTS, formatUSD } from '@/data/demo';
import ProductImage from '@/components/products/ProductImage';

interface DemoItem {
  product: (typeof DEMO_CART_PRODUCTS)[number];
  quantity: number;
}

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart, updateQuantity, removeFromCart, cartSubtotal, deliveryFee,
    appliedCoupon, applyCoupon, removeCoupon, cartCount, clearCart, showToast,
  } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [demoCart, setDemoCart] = useState<DemoItem[]>(
    DEMO_CART_PRODUCTS.map((p) => ({ product: p, quantity: 1 })),
  );

  const isEmpty = cart.length === 0;
  const isDemo = isEmpty && demoCart.length > 0;
  const displayCart = isEmpty ? demoCart : cart;

  const subtotal = isDemo
    ? demoCart.reduce((a, i) => a + i.product.price * i.quantity, 0)
    : cartSubtotal;
  const tax = isDemo ? subtotal * 0.08 : 0;
  const savings = appliedCoupon
    ? appliedCoupon.discountType === 'flat'
      ? appliedCoupon.discountValue
      : Math.min((subtotal * appliedCoupon.discountValue) / 100, appliedCoupon.maxDiscount ?? subtotal)
    : 0;
  const ship = isDemo ? 0 : deliveryFee;
  const total = isDemo ? subtotal + tax : subtotal + ship - savings + (giftWrap ? 29 : 0);

  const changeDemoQty = (id: string, delta: number) => {
    setDemoCart((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i))
        .filter((i) => i.quantity > 0),
    );
  };

  if (isEmpty && !isDemo) {
    return (
      <div className="container-x py-6">
        <EmptyState
          icon={<ShoppingCart className="h-12 w-12" />}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Let's fix that!"
          actionLabel="Start Shopping"
          onAction={() => navigate('/products')}
        />
      </div>
    );
  }

  return (
    <div className="container-x py-6 md:py-10">
      <Breadcrumb items={[{ label: 'Cart' }]} />
      <h1 className="text-2xl md:text-3xl font-extrabold text-ink mb-6 font-display">
        My Cart ({isEmpty ? demoCart.length : cartCount})
      </h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {displayCart.map((item) =>
              isDemo ? (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="card p-3 sm:p-4 flex gap-3 sm:gap-4"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gray-50 overflow-hidden shrink-0">
                    <ProductImage src={item.product.imageUrl} alt={item.product.name} className="h-full w-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-ink text-sm sm:text-base break-words">{item.product.name}</h3>
                        <p className="text-[11px] sm:text-xs text-ink-light">{item.product.brand} · {item.product.weight}</p>
                      </div>
                      <button onClick={() => changeDemoQty(item.product.id, -1)} className="text-ink-light hover:text-danger transition-colors shrink-0">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1 w-fit">
                        <button onClick={() => changeDemoQty(item.product.id, -1)} className="w-8 h-8 rounded-lg bg-white hover:bg-gray-50 flex items-center justify-center">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                        <button onClick={() => changeDemoQty(item.product.id, 1)} className="w-8 h-8 rounded-lg bg-primary text-white hover:bg-primary-600 flex items-center justify-center">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="font-bold text-ink">{formatUSD(item.product.price * item.quantity)}</span>
                        <span className="block text-xs text-success">Free shipping</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="card p-3 sm:p-4 flex gap-3 sm:gap-4"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gray-50 overflow-hidden shrink-0">
                    <ProductImage src={item.product.imageUrl} alt={item.product.name} className="h-full w-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-ink text-sm sm:text-base break-words">{item.product.name}</h3>
                        <p className="text-[11px] sm:text-xs text-ink-light">{item.product.brand} · {item.product.weight}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-ink-light hover:text-danger transition-colors shrink-0">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1 w-fit">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-8 h-8 rounded-lg bg-white hover:bg-gray-50 flex items-center justify-center">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-8 h-8 rounded-lg bg-primary text-white hover:bg-primary-600 flex items-center justify-center">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="font-bold text-ink">{formatUSD(item.product.price * item.quantity)}</span>
                        {item.product.discount > 0 && (
                          <span className="block text-xs text-success">Saved {formatUSD(item.product.mrp * item.quantity - item.product.price * item.quantity)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ),
            )}
          </AnimatePresence>

          {/* Gift wrap (real cart only) */}
          {!isDemo && (
            <div className="card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 text-amber-700 flex items-center justify-center">
                  <PersonStanding className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-ink">Add Gift Wrap</p>
                  <p className="text-xs text-ink-light">₹29 · Surprise someone special</p>
                </div>
              </div>
              <button
                onClick={() => setGiftWrap(!giftWrap)}
                className={`w-12 h-7 rounded-full transition-colors relative ${giftWrap ? 'bg-primary' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-all ${giftWrap ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>
          )}
        </div>

        {/* Summary */}
        <div>
          <div className="card p-5 sticky top-24">
            <h3 className="font-bold text-ink mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-light">Subtotal ({isEmpty ? demoCart.length : cartCount} items)</span>
                <span className="font-semibold text-ink">{isDemo ? formatUSD(subtotal) : formatUSD(subtotal)}</span>
              </div>
              {isDemo ? (
                <div className="flex justify-between">
                  <span className="text-ink-light">Estimated Tax (8%)</span>
                  <span className="font-semibold text-ink">{formatUSD(tax)}</span>
                </div>
              ) : (
                <div className="flex justify-between">
                  <span className="text-ink-light">Delivery</span>
                  <span className={`font-semibold ${ship === 0 ? 'text-success' : ''}`}>{ship === 0 ? 'FREE' : formatUSD(ship)}</span>
                </div>
              )}
              {!isDemo && giftWrap && (
                <div className="flex justify-between">
                  <span className="text-ink-light">Gift Wrap</span>
                  <span className="font-semibold text-ink">₹29</span>
                </div>
              )}
              {!isDemo && appliedCoupon && (
                <div className="flex justify-between text-success">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span>-{formatUSD(savings)}</span>
                </div>
              )}
              <div className="border-t border-line/60 pt-2 flex justify-between font-bold text-ink text-lg">
                <span>Total</span>
                <span>{formatUSD(total)}</span>
              </div>
            </div>

            {/* Coupon (real cart only) */}
            {!isDemo && (
              <>
                <div className="mt-4">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-success/10 rounded-lg p-3">
                      <span className="text-sm font-semibold text-success flex items-center gap-1"><Tag className="h-4 w-4" /> {appliedCoupon.code} applied</span>
                      <button onClick={removeCoupon} className="text-xs text-danger hover:underline">Remove</button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Enter coupon code"
                        className="input !py-2.5 !text-xs uppercase"
                      />
                      <Button size="sm" onClick={() => { const r = applyCoupon(couponInput); if (!r.success) showToast(r.message, 'error'); }}>
                        Apply
                      </Button>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {coupons.slice(0, 3).map((c) => (
                    <button key={c.id} onClick={() => applyCoupon(c.code)} className="chip !text-[10px]">
                      {c.code}
                    </button>
                  ))}
                </div>
              </>
            )}

            <Button fullWidth size="lg" className="mt-4" onClick={() => navigate('/checkout')}>
              Proceed to Checkout <ArrowRight className="h-5 w-5" />
            </Button>
            <button onClick={() => navigate('/products')} className="w-full mt-2 text-center text-sm font-semibold text-primary hover:underline">
              Continue Shopping
            </button>
            {!isDemo && (
              <button onClick={clearCart} className="w-full mt-1 text-center text-xs text-ink-light hover:text-danger">
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
