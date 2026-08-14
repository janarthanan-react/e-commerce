import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, Truck, MapPin, ShoppingBag, ArrowRight } from 'lucide-react';
import Confetti from '@/components/ui/Confetti';
import Button from '@/components/ui/Button';

export const OrderSuccess: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id');
  const [confetti, setConfetti] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setConfetti(true);
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="container-x py-16 max-w-xl mx-auto">
      <Confetti trigger={confetti} />
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 15 }}
        className="card p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 className="h-14 w-14 text-success" />
        </motion.div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-ink font-display mb-2">Order Placed Successfully!</h1>
        <p className="text-ink-light mb-6">Thank you for shopping with JANZO. Your order has been confirmed.</p>

        <div className="bg-gray-50 rounded-2xl p-4 mb-6 space-y-3 text-left">
          <div className="flex justify-between text-sm">
            <span className="text-ink-light">Order ID</span>
            <span className="font-bold text-ink">{orderId || 'ZYN12345'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-light">Estimated Delivery</span>
            <span className="font-semibold text-success">Today · Within 40 min</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-light">Delivery to</span>
            <span className="font-semibold text-ink">Palanganatham, Madurai</span>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-2">
            <Truck className="h-5 w-5 text-primary animate-pulse" />
            <span className="text-sm text-ink-light">Preparing your order...</span>
          </div>
        ) : (
          <div className="space-y-3">
            <Button variant="gradient" fullWidth size="lg" onClick={() => navigate('/track-order')}>
              <MapPin className="h-5 w-5" /> Track Order
            </Button>
            <Button variant="outline" fullWidth onClick={() => navigate('/orders')}>
              <Package className="h-5 w-5" /> View My Orders
            </Button>
            <button onClick={() => navigate('/')} className="w-full text-sm font-semibold text-primary hover:underline flex items-center justify-center gap-1">
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
