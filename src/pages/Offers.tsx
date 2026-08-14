import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgePercent, Copy, Check, Tag, Zap, ShoppingBag, Gift, Sun, Truck } from 'lucide-react';
import { offers } from '@/data/content';
import { coupons } from '@/data/coupons';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

const offerIcons = [Tag, Zap, ShoppingBag, Truck, Sun, Gift];

export const Offers: React.FC = () => {
  const { applyCoupon, showToast } = useStore();
  const [copied, setCopied] = useState('');

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Offers' }]} />
      <PageHeader title="Offers & Deals" subtitle="Grab the best discounts before they expire" icon={<BadgePercent className="h-6 w-6" />} gradient="from-danger to-rose-700" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {offers.map((o, i) => {
          const Icon = offerIcons[i % offerIcons.length];
          return (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              whileHover={{ y: -8, rotate: -0.5 }}
              className={`card overflow-hidden bg-gradient-to-br ${o.gradient} text-white relative`}
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
              <div className="p-5 relative">
                {o.tag && <span className="badge bg-white/20 text-white mb-3">{o.tag}</span>}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center"><Icon className="h-6 w-6" /></div>
                  <div>
                    <h3 className="font-bold leading-tight">{o.title}</h3>
                    <p className="text-xs text-white/80">Valid till: {o.validTill}</p>
                  </div>
                </div>
                <p className="text-sm text-white/90 mb-4">{o.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold">{o.discount}</span>
                  <button onClick={() => copy(o.code)} className="flex items-center gap-1.5 bg-white/20 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-white/30 transition-colors">
                    {copied === o.code ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied === o.code ? 'Copied!' : o.code}
                  </button>
                </div>
                <Button variant="white" size="sm" fullWidth className="mt-4 !text-ink" onClick={() => { const r = applyCoupon(o.code); showToast(r.message, r.success ? 'success' : 'error'); }}>
                  Apply {o.code}
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <h2 className="section-title mt-12 mb-4">All Coupons</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="card p-5 flex gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center shrink-0`}><Tag className="h-6 w-6" /></div>
            <div className="flex-1">
              <p className="font-extrabold text-ink">{c.code}</p>
              <p className="font-semibold text-sm text-ink">{c.title}</p>
              <p className="text-xs text-ink-light mt-1">{c.description}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] text-ink-light">Min order ₹{c.minOrder}</span>
                <button onClick={() => { copy(c.code); applyCoupon(c.code); }} className="text-xs font-bold text-primary hover:underline">
                  {copied === c.code ? <Check className="h-4 w-4" /> : 'Apply'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
