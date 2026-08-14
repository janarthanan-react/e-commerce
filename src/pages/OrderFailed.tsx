import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle, AlertTriangle, RefreshCcw, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';

export const OrderFailed: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="container-x py-16 max-w-xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="w-24 h-24 rounded-full bg-danger/10 flex items-center justify-center mx-auto mb-6"
        >
          <XCircle className="h-14 w-14 text-danger" />
        </motion.div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-ink font-display mb-2">Payment Failed</h1>
        <p className="text-ink-light mb-6">We couldn't process your payment. Please try again or use a different method.</p>

        <div className="bg-warning/10 rounded-2xl p-4 mb-6 flex items-start gap-3 text-left">
          <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
          <p className="text-sm text-ink-light">Your money hasn't been debited. If an amount was deducted, it will be refunded automatically within 3-5 business days.</p>
        </div>

        <div className="space-y-3">
          <Button fullWidth size="lg" onClick={() => navigate('/payment')}>
            <RefreshCcw className="h-5 w-5" /> Retry Payment
          </Button>
          <Button variant="outline" fullWidth onClick={() => navigate('/cart')}>
            <ArrowLeft className="h-5 w-5" /> Back to Cart
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderFailed;
