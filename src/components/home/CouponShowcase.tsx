import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TicketPercent, Copy, Check } from 'lucide-react';
import { coupons } from '@/data/coupons';
import { useStore } from '@/contexts';
import SectionHeading from '@/components/ui/SectionHeading';

export const CouponShowcase: React.FC = () => {
  const navigate = useNavigate();
  const { applyCoupon, showToast } = useStore();
  const [copied, setCopied] = React.useState<string | null>(null);

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    applyCoupon(code);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <section className="container-x section !pt-6">
      <SectionHeading title="Coupons & Offers" subtitle="Save more on every order" link="/coupons" icon={<TicketPercent className="h-6 w-6 text-danger" />} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {coupons.slice(0, 8).map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${c.color} p-4 text-white shadow-card cursor-pointer group`}
            onClick={() => copyCode(c.code)}
          >
            {/* perforation */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-surface" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-surface" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold bg-white/20 rounded-full px-2 py-0.5">{c.title}</span>
{React.createElement(c.icon as any, { className: 'h-5 w-5 opacity-80' })}
              </div>
              <p className="mt-3 text-2xl font-extrabold">{c.discountType === 'percent' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}</p>
              <p className="text-xs text-white/90 line-clamp-1 mt-1">{c.description}</p>
              <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3">
                <code className="font-bold tracking-widest">{c.code}</code>
                <span className="flex items-center gap-1 text-xs font-bold">
                  {copied === c.code ? <><Check className="h-3 w-3" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CouponShowcase;
