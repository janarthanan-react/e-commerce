import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, FileQuestion, Truck, Package, Wallet, RefreshCcw, ChevronRight, Mail } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';

export const Help: React.FC = () => {
  const navigate = useNavigate();
  const topics = [
    { label: 'Track My Order', icon: Package, desc: 'Live status of deliveries', path: '/track-order' },
    { label: 'Returns & Refunds', icon: RefreshCcw, desc: 'Easy 7-day returns', path: '/refund' },
    { label: 'Delivery Options', icon: Truck, desc: 'Slots & charges', path: '/shipping' },
    { label: 'Payments & Wallet', icon: Wallet, desc: 'All payment methods', path: '/payment-methods' },
    { label: 'Coupons & Offers', icon: MessageCircle, desc: 'Save more today', path: '/coupons' },
  ];
  const actions = [
    { label: 'Live Chat', icon: MessageCircle, desc: 'Chat with us instantly', path: '/live-chat' },
    { label: 'Call Us', icon: Phone, desc: '1800-207-9696 (free)', path: '/contact' },
    { label: 'Email Support', icon: Mail, desc: 'support@janzo.in', path: '/contact' },
    { label: 'FAQs', icon: FileQuestion, desc: 'Quick answers', path: '/faq' },
  ];

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Help Center' }]} />
      <PageHeader title="Help Center" subtitle="We're here to assist you 24/7" icon={<MessageCircle className="h-6 w-6" />} gradient="from-accent to-indigo-700" />

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {topics.map((t, i) => (
          <motion.button key={t.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
            onClick={() => navigate(t.path)} className="card card-hover p-5 flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><t.icon className="h-6 w-6" /></div>
            <div className="flex-1">
              <p className="font-bold text-ink">{t.label}</p>
              <p className="text-xs text-ink-light">{t.desc}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-ink-light" />
          </motion.button>
        ))}
      </div>

      <h3 className="section-title mb-4">Contact Options</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((a, i) => (
          <motion.button key={a.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
            onClick={() => navigate(a.path)} className="card card-hover p-5 text-center">
            <div className="w-11 h-11 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-2"><a.icon className="h-5 w-5" /></div>
            <p className="font-semibold text-ink text-sm">{a.label}</p>
            <p className="text-[10px] text-ink-light mt-1">{a.desc}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Help;
