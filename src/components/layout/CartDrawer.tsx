import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Gift } from 'lucide-react';
import { useStore } from '@/contexts';
import { formatINR } from '@/utils/formatters';
import Drawer from '@/components/ui/Drawer';
import Button from '@/components/ui/Button';
import ProductImage from '@/components/products/ProductImage';

export const CartDrawer: React.FC = () => {
  const { cartOpen, setCartOpen, cart, updateQuantity, removeFromCart, cartSubtotal, deliveryFee, cartCount } = useStore();
  const navigate = useNavigate();

  return (
    <Drawer open={cartOpen} onClose={() => setCartOpen(false)} title={`My Cart (${cartCount})`} size="lg">
      <div className="flex flex-col h-full">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-4">
              <ShoppingBag className="h-10 w-10 text-primary" />
            </div>
            <h3 className="font-bold text-ink">Your cart is empty</h3>
            <p className="text-sm text-ink-light mt-1 mb-6">Add some products to get started</p>
            <Button onClick={() => { setCartOpen(false); navigate('/products'); }}>Start Shopping</Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              <AnimatePresence>
                {cart.map(({ product, quantity }) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="flex gap-3 p-3 bg-gray-50 rounded-2xl"
                  >
                    <div className="w-20 h-20 rounded-xl bg-white overflow-hidden shrink-0">
                      <ProductImage src={product.imageUrl} alt={product.name} className="h-full w-full" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between gap-2">
                        <h4 className="text-sm font-semibold text-ink line-clamp-2">{product.name}</h4>
                        <button onClick={() => removeFromCart(product.id)} className="text-ink-light hover:text-danger transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-ink-light mt-0.5">{product.weight}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-white rounded-xl p-1">
                          <button onClick={() => updateQuantity(product.id, quantity - 1)} className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm font-bold w-5 text-center">{quantity}</span>
                          <button onClick={() => updateQuantity(product.id, quantity + 1)} className="w-7 h-7 rounded-lg bg-primary text-white hover:bg-primary-600 flex items-center justify-center">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-ink">{formatINR(product.price * quantity)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Gift wrap hint */}
              <div className="flex items-center gap-2 p-3 bg-secondary/10 rounded-2xl text-xs font-medium text-amber-800">
                <Gift className="h-4 w-4" /> Add gift wrap at checkout to surprise someone special!
              </div>
            </div>

            {/* Summary */}
            <div className="border-t border-line/60 p-5 bg-white">
              <div className="flex justify-between mb-1.5 text-sm">
                <span className="text-ink-light">Subtotal</span>
                <span className="font-semibold text-ink">{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between mb-3 text-sm">
                <span className="text-ink-light">Delivery</span>
                <span className={`font-semibold ${deliveryFee === 0 ? 'text-success' : 'text-ink'}`}>
                  {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between mb-4 text-base font-bold text-ink">
                <span>Total</span>
                <span>{formatINR(cartSubtotal + deliveryFee)}</span>
              </div>
              <Button fullWidth size="lg" onClick={() => { setCartOpen(false); navigate('/checkout'); }}>
                Proceed to Checkout <ArrowRight className="h-5 w-5" />
              </Button>
              <button
                onClick={() => { setCartOpen(false); navigate('/cart'); }}
                className="w-full mt-2 text-center text-sm font-semibold text-primary hover:underline"
              >
                View Full Cart
              </button>
            </div>
          </>
        )}
      </div>
    </Drawer>
  );
};

export default CartDrawer;
