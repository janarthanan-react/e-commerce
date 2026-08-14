import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TicketPercent, Copy, Check, Tag } from 'lucide-react';
import { coupons } from '@/data/coupons';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';

export const Coupons: React.FC = () => {
  const { applyCoupon } = useStore();
  const [copied, setCopied] = useState('');

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Coupons' }]} />
      <PageHeader title="My Coupons" subtitle="Your exclusive discounts & offers" icon={<TicketPercent className="h-6 w-6" />} gradient="from-warning to-amber-700" />

      <div className="space-y-4">
        {coupons.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="card overflow-hidden flex"
          >
            <div className={`w-28 md:w-36 bg-gradient-to-br ${c.color} text-white flex flex-col items-center justify-center p-4 relative shrink-0`}>
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-surface" />
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-surface" />
              <Tag className="h-5 w-5 mb-2" />
              <span className="text-xl font-extrabold">{c.code}</span>
              <span className="text-[10px] text-white/80">UPTO {c.discountType === 'flat' ? `₹${c.discountValue}` : `${c.discountValue}%`}</span>
            </div>
            <div className="flex-1 p-4">
              <p className="font-bold text-ink">{c.title}</p>
              <p className="text-sm text-ink-light mt-1">{c.description}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-ink-light">Min order: ₹{c.minOrder} · Till {c.validTill}</span>
                <button onClick={() => copy(c.code)} className="flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                  {copied === c.code ? <><Check className="h-4 w-4" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy</>}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Coupons;
