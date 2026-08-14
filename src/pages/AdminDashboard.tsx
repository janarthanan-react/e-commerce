import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Package, IndianRupee, TrendingDown, ShoppingCart, FileText, Megaphone, Tags, Settings } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

export const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Users', value: '24,580', icon: Users, color: 'text-accent bg-accent/10' },
    { label: 'Total Orders', value: '8,129', icon: ShoppingCart, color: 'text-primary bg-primary/10' },
    { label: 'Revenue', value: '₹52.4L', icon: IndianRupee, color: 'text-success bg-success/10' },
    { label: 'Active Listings', value: '3,842', icon: Package, color: 'text-warning bg-warning/10' },
  ];
  const menu = [
    { label: 'Products', icon: Package, count: '3,842' },
    { label: 'Orders', icon: ShoppingCart, count: '8,129' },
    { label: 'Customers', icon: Users, count: '24,580' },
    { label: 'Coupons', icon: Tags, count: '104' },
    { label: 'Banner Management', icon: Megaphone, count: '36' },
    { label: 'Analytics', icon: TrendingDown, count: 'Live' },
  ];
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Admin' }]} />
      <PageHeader title="JANZO Admin" subtitle="Platform overview & control" icon={<Shield className="h-6 w-6" />} gradient="from-ink to-gray-800" right={<Button variant="outline"><Settings className="h-4 w-4" /> Settings</Button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card p-5">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="h-5 w-5" /></div>
            <p className="text-2xl font-extrabold text-ink">{s.value}</p>
            <p className="text-xs text-ink-light">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {menu.map((m, i) => (
          <motion.button key={m.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} whileHover={{ y: -4 }} className="card card-hover p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-2"><m.icon className="h-5 w-5" /></div>
            <p className="font-semibold text-sm text-ink">{m.label}</p>
            <p className="text-[10px] text-ink-light">{m.count}</p>
          </motion.button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-bold text-ink mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              'New seller registered: Trends Fashion',
              'Order #ZYN-5123 marked as delivered',
              'Coupon MEGA500 claimed 1,203 times',
              'New product added: iPhone 15 Pro',
              'User reported an issue with refund',
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-ink-light">{a}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-ink mb-4">Quick Overview</h3>
          <div className="space-y-4">
            {[
              { label: 'Daily Sales', value: '₹1,84,320', pct: '72' },
              { label: 'Active Sellers', value: '1,204', pct: '85' },
              { label: 'Pending Orders', value: '342', pct: '48' },
              { label: 'Return Rate', value: '2.4%', pct: '12' },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-sm mb-1"><span className="text-ink-light">{row.label}</span><span className="font-bold text-ink">{row.value}</span></div>
                <div className="h-2 rounded-full bg-gray-200 overflow-hidden"><motion.div initial={{ width: 0 }} whileInView={{ width: `${row.pct}%` }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-primary to-accent" /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
