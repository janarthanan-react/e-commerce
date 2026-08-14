import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, MapPin, FileText, RotateCcw } from 'lucide-react';
import { useStore } from '@/contexts';
import { formatINR, formatDate } from '@/utils/formatters';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui';

const statusColor: Record<string, 'primary' | 'success' | 'warning' | 'accent' | 'danger'> = {
  Confirmed: 'accent',
  Packed: 'warning',
  Shipped: 'primary',
  'Out for Delivery': 'warning',
  Delivered: 'success',
  Cancelled: 'danger',
};

export const Orders: React.FC = () => {
  const { orders } = useStore();
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <div className="container-x py-6">
        <EmptyState
          icon={<Package className="h-12 w-12" />}
          title="No orders yet"
          description="When you place an order, it will appear here."
          actionLabel="Start Shopping"
          onAction={() => navigate('/products')}
        />
      </div>
    );
  }

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'My Orders' }]} />
      <PageHeader title="My Orders" subtitle="Track, manage & reorder" icon={<Package className="h-6 w-6" />} />
      <div className="space-y-4">
        {orders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="card p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-line/60">
              <div>
                <p className="font-bold text-ink">{order.id}</p>
                <p className="text-xs text-ink-light">{formatDate(order.placedAt)} · {order.paymentMethod}</p>
              </div>
              <Badge color={statusColor[order.status]}>{order.status}</Badge>
            </div>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-center gap-3">
<div className="w-14 h-14 rounded-xl bg-gray-50 overflow-hidden flex items-center justify-center"><img src={item.image} alt={item.name} className="h-full w-full object-contain p-1" /></div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink">{item.name}</p>
                    <p className="text-xs text-ink-light">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold">{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-line/60">
              <div>
                <p className="text-xs text-ink-light">Total paid</p>
                <p className="font-bold text-ink">{formatINR(order.total)}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => navigate(`/invoice/${order.id}`)}>
                  <FileText className="h-4 w-4" /> Invoice
                </Button>
                <Button size="sm" variant="outline" onClick={() => navigate('/track-order')}>
                  <MapPin className="h-4 w-4" /> Track
                </Button>
                <Button size="sm" variant="ghost" onClick={() => navigate('/help')}>
                  <RotateCcw className="h-4 w-4" /> Return
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
