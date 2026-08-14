import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin, CreditCard, Package, ChevronRight, Plus, Tag, Gift, ArrowRight, Check,
} from 'lucide-react';
import { useStore } from '@/contexts';
import { formatINR } from '@/utils/formatters';
import { DELIVERY_SLOTS } from '@/constants';
import { coupons } from '@/data/coupons';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui';
import ProductImage from '@/components/products/ProductImage';

const steps = [
  { id: 1, label: 'Address', icon: MapPin },
  { id: 2, label: 'Delivery Slot', icon: Package },
  { id: 3, label: 'Payment', icon: CreditCard },
];

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart, cartSubtotal, deliveryFee, appliedCoupon, applyCoupon, removeCoupon,
    addresses, addAddress, setDefaultAddress, user, showToast, checkoutTotal,
  } = useStore();
  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState(DELIVERY_SLOTS[0]);
  const [selectedAddress, setSelectedAddress] = useState(addresses.find((a) => a.isDefault)?.id || addresses[0]?.id);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [newAddr, setNewAddr] = useState({ name: '', phone: '', line1: '', line2: '', city: 'Madurai', state: 'Tamil Nadu', pincode: '', type: 'Home' as const });

  if (cart.length === 0) {
    return <div className="container-x py-20"><EmptyState title="Your cart is empty" description="Add items before checkout." actionLabel="Browse Products" onAction={() => navigate('/products')} /></div>;
  }

  if (!user) {
    return (
      <div className="container-x py-20 max-w-md mx-auto text-center">
        <EmptyState title="Login to continue" description="Please login to complete your purchase." />
        <div className="flex gap-3 mt-4">
          <Button fullWidth onClick={() => navigate('/login')}>Login</Button>
        </div>
      </div>
    );
  }

  const savings = appliedCoupon
    ? appliedCoupon.discountType === 'flat' ? appliedCoupon.discountValue : Math.min((cartSubtotal * appliedCoupon.discountValue) / 100, appliedCoupon.maxDiscount ?? cartSubtotal)
    : 0;

  const saveAddress = () => {
    if (!newAddr.name || !newAddr.phone || !newAddr.line1 || !newAddr.pincode) {
      showToast('Please fill all address fields', 'error');
      return;
    }
    addAddress(newAddr);
    setTimeout(() => {
      setSelectedAddress(addresses[addresses.length - 1]?.id || '');
    }, 0);
    setShowAddAddress(false);
    showToast('Address added successfully');
  };

  return (
    <div className="container-x py-6 max-w-5xl">
      <Breadcrumb items={[{ label: 'Checkout' }]} />
      <h1 className="text-2xl font-extrabold text-ink font-display mb-6">Checkout</h1>

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className={`flex items-center gap-2 ${i < steps.length ? 'flex-1' : ''}`}>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl ${step >= s.id ? 'bg-primary text-white' : 'bg-gray-100 text-ink-light'}`}>
                <s.icon className="h-4 w-4" />
                <span className="text-sm font-semibold hidden sm:block">{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className={`flex-1 h-1 rounded-full ${step > s.id ? 'bg-primary' : 'bg-gray-200'}`} />}
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Step 1: Address */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card p-5">
              <h3 className="font-bold text-ink mb-4 flex items-center justify-between">
                Delivery Address
                <button onClick={() => setShowAddAddress(!showAddAddress)} className="text-sm font-semibold text-primary flex items-center gap-1">
                  <Plus className="h-4 w-4" /> Add New
                </button>
              </h3>
              <div className="space-y-3">
                {addresses.map((a) => (
                  <div key={a.id} onClick={() => { setSelectedAddress(a.id); setDefaultAddress(a.id); }}
                    className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-colors ${selectedAddress === a.id ? 'border-primary bg-primary/5' : 'border-line hover:border-gray-300'}`}>
                    <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center"><MapPin className="h-5 w-5 text-primary" /></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-ink">{a.name} <span className="text-xs text-ink-light font-normal">· {a.type}</span></p>
                        {a.isDefault && <span className="badge bg-primary/10 text-primary text-[10px]">Default</span>}
                      </div>
                      <p className="text-sm text-ink-light mt-1">{a.line1}{a.line2 ? `, ${a.line2}` : ''}, {a.city}, {a.state} - {a.pincode}</p>
                      <p className="text-xs text-ink-light mt-1">Phone: {a.phone}</p>
                    </div>
                    {selectedAddress === a.id && <Check className="h-5 w-5 text-primary" />}
                  </div>
                ))}
              </div>
              {showAddAddress && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 p-4 rounded-2xl bg-gray-50 space-y-3">
                  <input className="input" placeholder="Full Name" value={newAddr.name} onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })} />
                  <input className="input" placeholder="Phone" value={newAddr.phone} onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })} />
                  <input className="input" placeholder="Address Line 1" value={newAddr.line1} onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })} />
                  <input className="input" placeholder="Line 2 (optional)" value={newAddr.line2} onChange={(e) => setNewAddr({ ...newAddr, line2: e.target.value })} />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input" placeholder="Pincode" value={newAddr.pincode} onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })} />
                    <input className="input" placeholder="City" value={newAddr.city} />
                  </div>
                  <Button onClick={saveAddress} fullWidth>Save Address</Button>
                </motion.div>
              )}
              <Button fullWidth size="lg" className="mt-4" onClick={() => setStep(2)}>Continue <ChevronRight className="h-5 w-5" /></Button>
            </motion.div>
          )}

          {/* Step 2: Delivery slot */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card p-5">
              <h3 className="font-bold text-ink mb-4">Select Delivery Slot</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {DELIVERY_SLOTS.map((slot) => (
                  <div key={slot} onClick={() => setSelectedSlot(slot)}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedSlot === slot ? 'border-primary bg-primary/5 shadow-glow' : 'border-line hover:border-gray-300'}`}>
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-ink text-sm">{slot}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button size="lg" onClick={() => setStep(3)}>Continue to Payment <ChevronRight className="h-5 w-5" /></Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Summary + Coupon */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card p-5">
              <h3 className="font-bold text-ink mb-4">Review Order</h3>
              <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-gray-50 overflow-hidden"><ProductImage src={product.imageUrl} alt={product.name} className="h-full w-full" /></div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink line-clamp-1">{product.name}</p>
                      <p className="text-xs text-ink-light">Qty: {quantity}</p>
                    </div>
                    <span className="text-sm font-bold">{formatINR(product.price * quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2 border-t border-line/60 pt-4">
                <div className="flex justify-between text-sm">{/* <span className="text-ink-light">Subtotal</span><span className="font-semibold">{formatINR(cartSubtotal)}</span> */}</div>
                <div className="flex justify-between text-sm"><span className="text-ink-light">Subtotal</span><span className="font-semibold">{formatINR(cartSubtotal)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-ink-light">Delivery</span><span className={`font-semibold ${deliveryFee === 0 ? 'text-success' : ''}`}>{deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}</span></div>
                {appliedCoupon && <div className="flex justify-between text-sm text-success"><span>Coupon ({appliedCoupon.code})</span><span>-{formatINR(savings)}</span></div>}
                <div className="flex justify-between font-bold text-ink text-lg border-t border-line/40 pt-2"><span>Total</span><span>{formatINR(checkoutTotal)}</span></div>
              </div>
              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button variant="gradient" size="lg" onClick={() => navigate('/payment')}>
                  Proceed to Payment <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Summary sidebar (persistent) */}
        <div className="hidden lg:block">
          <div className="card p-5 sticky top-24">
            <h3 className="font-bold text-ink mb-4">Order Summary</h3>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary"><Gift className="h-4 w-4" /></div>
              <span className="text-xs text-ink-light">Estimated delivery in ~{' '}<span className="font-semibold text-ink">{selectedSlot}</span></span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-ink-light">Items</span><span className="font-semibold">{cart.reduce((a, i) => a + i.quantity, 0)}</span></div>
              <div className="flex justify-between"><span className="text-ink-light">Subtotal</span><span className="font-semibold">{formatINR(cartSubtotal)}</span></div>
              <div className="flex justify-between"><span className="text-ink-light">Delivery</span><span className={`font-semibold ${deliveryFee === 0 ? 'text-success' : ''}`}>{deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}</span></div>
              {appliedCoupon && <div className="flex justify-between text-success"><span>Coupon</span><span>-{formatINR(savings)}</span></div>}
            </div>
            <div className="flex justify-between font-bold text-lg text-ink border-t border-line/60 pt-3 mt-3"><span>Total</span><span>{formatINR(checkoutTotal)}</span></div>

            <div className="mt-4">
              {appliedCoupon ? (
                <div className="bg-success/10 rounded-xl p-3 flex justify-between items-center text-sm">
                  <span className="font-semibold text-success"><Tag className="h-4 w-4 inline mr-1" />{appliedCoupon.code}</span>
                  <button onClick={removeCoupon} className="text-xs text-danger">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input value={couponInput} onChange={(e) => setCouponInput(e.target.value.toUpperCase())} placeholder="Coupon code" className="input !py-2 !text-xs uppercase" />
                  <Button size="sm" onClick={() => { const r = applyCoupon(couponInput); if (!r.success) showToast(r.message, 'error'); }}>Apply</Button>
                </div>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {coupons.slice(0, 3).map((c) => <button key={c.id} onClick={() => applyCoupon(c.code)} className="chip !text-[10px]">{c.code}</button>)}
            </div>

            <button onClick={() => navigate('/cart')} className="w-full mt-3 text-sm font-semibold text-primary text-center hover:underline">Edit Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
