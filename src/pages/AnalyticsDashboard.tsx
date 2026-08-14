import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, ShoppingCart, Eye, MousePointerClick } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';

export const AnalyticsDashboard: React.FC = () => {
  const metrics = [
    { label: 'Visitors', value: '1,84,320', change: '+14%', icon: Eye, color: 'text-accent bg-accent/10' },
    { label: 'Conversion Rate', value: '3.8%', change: '+0.6%', icon: MousePointerClick, color: 'text-primary bg-primary/10' },
    { label: 'Orders', value: '7,024', change: '+9%', icon: ShoppingCart, color: 'text-success bg-success/10' },
    { label: 'Avg Order Value', value: '₹748', change: '+5%', icon: TrendingUp, color: 'text-warning bg-warning/10' },
  ];
  const bars = [42, 58, 50, 72, 65, 88, 80, 95, 70, 84, 60, 92];
  const topProducts = [
    { name: 'Wireless Earbuds Pro', sales: '1,204 units', revenue: '₹14.4L' },
    { name: 'Smart Watch Series 5', sales: '986 units', revenue: '₹34.5L' },
    { name: 'Organic Mango Box', sales: '2,110 units', revenue: '₹4.2L' },
    { name: 'Premium Cotton Shirt', sales: '1,342 units', revenue: '₹5.3L' },
  ];
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Analytics' }]} />
      <PageHeader title="Analytics Dashboard" subtitle="Performance insights in real-time" icon={<BarChart3 className="h-6 w-6" />} gradient="from-accent to-indigo-800" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card p-5">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-3 ${m.color}`}><m.icon className="h-5 w-5" /></div>
            <p className="text-2xl font-extrabold text-ink">{m.value}</p>
            <p className="text-xs text-ink-light">{m.label}</p>
            <span className="text-[10px] font-semibold text-success">{m.change}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-bold text-ink mb-4">Sales Overview (Last 12 months)</h3>
          <div className="flex items-end gap-2 h-48">
            {bars.map((h, i) => <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} transition={{ delay: i * 0.05, duration: 0.6 }} className="flex-1 rounded-t-xl bg-gradient-to-t from-primary to-accent opacity-80 hover:opacity-100 transition-opacity" />)}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-ink-light"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span><span>Dec</span></div>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-ink mb-4">Top Products</h3>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <div><p className="text-sm font-semibold text-ink">{p.name}</p><p className="text-[10px] text-ink-light">{p.sales}</p></div>
                </div>
                <span className="text-sm font-bold text-ink">{p.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
