import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode, CreditCard, Landmark, Banknote, Wallet, Gift, Lock, ShieldCheck, ArrowLeft, Check,
} from 'lucide-react';
import { useStore } from '@/contexts';
import { PAYMENT_METHODS } from '@/constants';
import { formatINR } from '@/utils/formatters';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import ProductImage from '@/components/products/ProductImage';

type LucideIcon = React.ComponentType<{ className?: string }>;

const paymentIcons: Record<string, LucideIcon> = {
  QrCode,
  CreditCard,
  Landmark,
  Banknote,
  Wallet,
  Gift,
};

const upiApps = ['Google Pay', 'PhonePe', 'Paytm', 'Amazon Pay'];

export const Payment: React.FC = () => {
  const navigate = useNavigate();
  const {
    checkoutTotal, cartSubtotal, deliveryFee, appliedCoupon, cart, rewardCoins,
    user, showToast, placeOrder, clearCart, addCoins, walletBalance, cartCount,
  } = useStore();
  const [method, setMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [useCoins, setUseCoins] = useState(false);

  const coinsValue = useCoins ? Math.min(rewardCoins, checkoutTotal) : 0;
  const finalTotal = checkoutTotal - coinsValue;

  const savings = appliedCoupon
    ? appliedCoupon.discountType === 'flat' ? appliedCoupon.discountValue : Math.min((cartSubtotal * appliedCoupon.discountValue) / 100, appliedCoupon.maxDiscount ?? cartSubtotal)
    : 0;

  const handlePay = () => {
    if (method === 'cod') {
      placeOrder({
        items: cart.map(({ product, quantity }) => ({ productId: product.id, name: product.name, image: product.imageUrl || product.images[0], price: product.price, quantity })),
        status: 'Confirmed',
        total: finalTotal,
        discount: savings + coinsValue,
        deliveryFee,
        paymentMethod: 'Cash on Delivery',
        address: { id: 'addr', name: user?.name || 'Customer', phone: user?.phone || '', line1: 'Palanganatham', city: 'Madurai', state: 'Tamil Nadu', pincode: '625003', type: 'Home' },
        estimatedDelivery: 'Today, within 40 minutes',
        trackingSteps: [{ label: 'Order Confirmed', done: true }],
      });
      clearCart();
      navigate('/order-success');
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      const order = placeOrder({
        items: cart.map(({ product, quantity }) => ({ productId: product.id, name: product.name, image: product.imageUrl || product.images[0], price: product.price, quantity })),
        status: 'Confirmed',
        total: finalTotal,
        discount: savings + coinsValue,
        deliveryFee,
        paymentMethod: upiApps[0],
        address: { id: 'addr', name: user?.name || 'Customer', phone: user?.phone || '', line1: 'Palanganatham', city: 'Madurai', state: 'Tamil Nadu', pincode: '625003', type: 'Home' },
        estimatedDelivery: 'Today, within 40 minutes',
        trackingSteps: [{ label: 'Order Confirmed', done: true }],
      });
      addCoins(Math.round(finalTotal / 10), 'Cashback on purchase');
      clearCart();
      setProcessing(false);
      const success = Math.random() > 0.15;
      navigate(success ? `/order-success?id=${order.id}` : '/order-failed');
    }, 2500);
  };

  return (
    <div className="container-x py-6 max-w-5xl">
      <Breadcrumb items={[{ label: 'Payment' }]} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-extrabold text-ink font-display mb-6">Payment Method</h1>

          <div className="space-y-3">
            {PAYMENT_METHODS.map((m) => {
              const active = method === m.id;
const Icon = paymentIcons[m.icon] ?? Landmark;
              return (
                <motion.div
                  key={m.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${active ? 'border-primary bg-primary/5 shadow-glow' : 'border-line hover:border-gray-300'}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${active ? 'bg-primary text-white' : 'bg-gray-100 text-ink-light'}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-ink">{m.name}</p>
                    <p className="text-xs text-ink-light">{m.description}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${active ? 'border-primary' : 'border-gray-300'}`}>
                    {active && <div className="w-3 h-3 rounded-full bg-primary" />}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Method-specific forms */}
          <AnimatePresence mode="wait">
            {method === 'upi' && (
              <motion.div key="upi" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-5 mt-4">
                <div className="flex gap-3 mb-4">
                  {upiApps.map((a) => (
                    <button key={a} className="flex-1 p-3 rounded-xl bg-gray-50 hover:bg-primary/10 hover:text-primary transition-colors text-sm font-semibold">{a}</button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="yourname@upi" className="input flex-1" />
                  <Button onClick={handlePay} disabled={!upiId}>Pay {formatINR(finalTotal)}</Button>
                </div>
                <div className="mt-4 flex items-center justify-center">
                  <div className="w-44 h-44 bg-gray-50 rounded-2xl flex items-center justify-center border border-line">
                    <QrCode className="h-32 w-32 text-ink" />
                  </div>
                </div>
                <p className="text-center text-xs text-ink-light mt-2">Scan with any UPI app</p>
              </motion.div>
            )}
            {method === 'card' && (
              <motion.div key="card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-5 mt-4 space-y-3">
                <input className="input" placeholder="Card Number" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} />
                <input className="input" placeholder="Name on Card" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
                <div className="flex gap-3">
                  <input className="input" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} />
                  <input className="input" placeholder="CVV" type="password" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value })} />
                </div>
                <div className="flex items-center gap-2 text-xs text-ink-light">
                  <Lock className="h-4 w-4 text-success" /> Payments are encrypted & secure
                </div>
                <Button fullWidth onClick={handlePay} disabled={!card.number || !card.name || !card.cvv}>Pay {formatINR(finalTotal)}</Button>
              </motion.div>
            )}
            {(method === 'netbanking' || method === 'wallet' || method === 'giftcard') && (
              <motion.div key="other" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-5 mt-4 text-center">
                <p className="text-sm text-ink-light mb-4">
                  {method === 'wallet' ? `Balance: ${formatINR(walletBalance)}` : method === 'giftcard' ? 'Enter your gift card code below' : 'Select your bank'}
                </p>
                {method === 'netbanking' && (
                  <select className="input mb-4"><option>HDFC Bank</option><option>ICICI Bank</option><option>SBI</option><option>Axis Bank</option></select>
                )}
                {method === 'giftcard' && <input className="input mb-4" placeholder="Gift card code" />}
                <Button fullWidth onClick={handlePay}>Pay {formatINR(finalTotal)}</Button>
              </motion.div>
            )}
            {method === 'cod' && (
              <motion.div key="cod" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-5 mt-4 text-center">
                <Banknote className="h-12 w-12 text-primary mx-auto mb-3" />
                <p className="text-sm text-ink-light mb-4">Pay with cash when your order arrives. No advance payment needed.</p>
                <Button fullWidth onClick={handlePay}>Place COD Order · {formatINR(finalTotal)}</Button>
              </motion.div>
            )}
          </AnimatePresence>

          <button onClick={() => navigate('/checkout')} className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline mt-4">
            <ArrowLeft className="h-4 w-4" /> Back to Checkout
          </button>
        </div>

        {/* Summary */}
        <div>
          <div className="card p-5 sticky top-24">
            <h3 className="font-bold text-ink mb-4">Payment Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-ink-light">{cartCount} items</span><span className="font-semibold">{formatINR(cartSubtotal)}</span></div>
              <div className="flex justify-between"><span className="text-ink-light">Delivery</span><span className={`font-semibold ${deliveryFee === 0 ? 'text-success' : ''}`}>{deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}</span></div>
              {appliedCoupon && <div className="flex justify-between text-success"><span>Coupon</span><span>-{formatINR(savings)}</span></div>}
              {useCoins && <div className="flex justify-between text-accent"><span>Reward coins</span><span>-{coinsValue}</span></div>}
              <div className="flex justify-between font-bold text-ink text-lg border-t border-line/60 pt-2 mt-2"><span>Total</span><span>{formatINR(finalTotal)}</span></div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-accent/5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-accent">Use Reward Coins</p>
                <p className="text-[10px] text-ink-light">{rewardCoins} coins available</p>
              </div>
              <button
                onClick={() => setUseCoins(!useCoins)}
                className={`w-12 h-7 rounded-full transition-colors relative ${useCoins ? 'bg-primary' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-all ${useCoins ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-ink-light">
              <ShieldCheck className="h-4 w-4 text-success" /> 100% secure & encrypted payments
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-ink-light">
              <Check className="h-4 w-4 text-success" /> Easy 7-day returns & refunds
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
