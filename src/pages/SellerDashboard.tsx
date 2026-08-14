import React from 'react';
import { motion } from 'framer-motion';
import { Store, TrendingUp, Package, IndianRupee, Star, Users, PlusCircle, BarChart3, Settings, MessageCircle } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

export const SellerDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Revenue', value: '₹4,82,500', change: '+18%', icon: IndianRupee, color: 'text-success bg-success/10' },
    { label: 'Products Listed', value: '128', change: '+6', icon: Package, color: 'text-accent bg-accent/10' },
    { label: 'Orders', value: '1,204', change: '+12%', icon: TrendingUp, color: 'text-warning bg-warning/10' },
    { label: 'Avg Rating', value: '4.6 ★', change: '+0.2', icon: Star, color: 'text-danger bg-danger/10' },
  ];
  const orders = [
    { id: '#ZYN-2041', product: 'Wireless Earbuds Pro', qty: 2, amount: '₹2,399', status: 'Delivered' },
    { id: '#ZYN-2040', product: 'Smart Watch Series 5', qty: 1, amount: '₹3,499', status: 'Packed' },
    { id: '#ZYN-2039', product: 'Cotton T-Shirt (L)', qty: 3, amount: '₹1,197', status: 'Processing' },
    { id: '#ZYN-2038', product: 'Bluetooth Speaker', qty: 1, amount: '₹1,299', status: 'Delivered' },
  ];
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Seller Dashboard' }]} />
      <PageHeader title="Seller Dashboard" subtitle="Manage your storefront & sales" icon={<Store className="h-6 w-6" />} gradient="from-accent to-indigo-700" right={<Button><PlusCircle className="h-4 w-4" /> Add Product</Button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card p-5">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="h-5 w-5" /></div>
            <p className="text-2xl font-extrabold text-ink">{s.value}</p>
            <p className="text-xs text-ink-light">{s.label}</p>
            <span className="text-[10px] font-semibold text-success">{s.change} this month</span>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-bold text-ink mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50">
                <div>
                  <p className="font-semibold text-sm text-ink">{o.product}</p>
                  <p className="text-xs text-ink-light">{o.id} · Qty {o.qty}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-ink">{o.amount}</p>
                  <p className={`text-xs font-semibold ${o.status === 'Delivered' ? 'text-success' : o.status === 'Packed' ? 'text-accent' : 'text-warning'}`}>{o.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-ink mb-4">Quick Actions</h3>
          <div className="space-y-2">
            {[
              { label: 'Analytics', icon: BarChart3, path: '/analytics' },
              { label: 'Manage Products', icon: Package },
              { label: 'Customer Messages', icon: MessageCircle },
              { label: 'Store Settings', icon: Settings },
            ].map((a) => (
              <button key={a.label} className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gray-50 hover:bg-primary/10 text-left transition-colors">
                <a.icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-ink">{a.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 p-4 rounded-2xl bg-warning/10">
            <div className="flex items-center gap-2"><Users className="h-5 w-5 text-warning" /><p className="font-semibold text-ink text-sm">Buyer Messages</p></div>
            <p className="text-xs text-ink-light mt-1">3 unanswered queries</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
