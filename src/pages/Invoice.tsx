import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Download, Printer, ArrowLeft } from 'lucide-react';
import { useStore } from '@/contexts';
import { formatINR, formatDate } from '@/utils/formatters';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui';

export const Invoice: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders, location } = useStore();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId);

  if (!order) return <div className="container-x py-20"><EmptyState title="Invoice not found" actionLabel="My Orders" onAction={() => navigate('/orders')} /></div>;

  const subtotal = order.items.reduce((a, i) => a + i.price * i.quantity, 0);

  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'My Orders', path: '/orders' }, { label: 'Invoice' }]} />
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-extrabold text-ink font-display">Tax Invoice</h1>
        <div className="flex gap-2">
          <Button size="sm" variant="outline"><Printer className="h-4 w-4" /> Print</Button>
          <Button size="sm"><Download className="h-4 w-4" /> Download</Button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line/60">
          <div className="flex items-center gap-2">
<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center"><Zap className="h-6 w-6 text-white fill-white" /></div>
            <div>
              <p className="font-display text-xl font-extrabold text-gradient">JANZO</p>
              <p className="text-xs text-ink-light">{location.label}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-ink">Invoice #{order.id}</p>
            <p className="text-xs text-ink-light">Date: {formatDate(order.placedAt)}</p>
            <p className="text-xs text-ink-light">Status: <span className="text-success font-semibold">{order.status}</span></p>
          </div>
        </div>

        {/* Bill to */}
        <div className="py-6 border-b border-line/60">
          <p className="text-xs font-semibold text-ink-light mb-2">BILL TO</p>
          <p className="font-semibold text-ink">{order.address.name}</p>
          <p className="text-sm text-ink-light">{order.address.line1}, {order.address.city}, {order.address.state} - {order.address.pincode}</p>
          <p className="text-sm text-ink-light">Phone: {order.address.phone}</p>
        </div>

        {/* Items */}
        <div className="py-6 border-b border-line/60">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-light border-b border-line/60">
                <th className="py-2">Item</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-center">Price</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.productId} className="border-b border-line/40">
                  <td className="py-3 font-medium text-ink">{item.name}</td>
                  <td className="py-3 text-center text-ink-light">{item.quantity}</td>
                  <td className="py-3 text-center text-ink-light">{formatINR(item.price)}</td>
                  <td className="py-3 text-right font-semibold text-ink">{formatINR(item.price * item.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="py-6 space-y-2 max-w-xs ml-auto">
          <div className="flex justify-between text-sm"><span className="text-ink-light">Subtotal</span><span className="font-semibold">{formatINR(subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-ink-light">Delivery</span><span className="font-semibold">{formatINR(order.deliveryFee)}</span></div>
          <div className="flex justify-between text-sm text-success"><span>Discount</span><span>-{formatINR(order.discount)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-ink-light">CGST (2.5%)</span><span className="font-semibold">{formatINR(Math.round(subtotal * 0.025))}</span></div>
          <div className="flex justify-between text-sm"><span className="text-ink-light">SGST (2.5%)</span><span className="font-semibold">{formatINR(Math.round(subtotal * 0.025))}</span></div>
          <div className="flex justify-between font-bold text-ink text-lg border-t border-line/60 pt-2"><span>Total</span><span>{formatINR(order.total)}</span></div>
        </div>

        <div className="text-center text-xs text-ink-light pt-4 border-t border-line/60">
          <p>Thank you for shopping with JANZO! For any queries, contact support@janzo.in</p>
          <p className="mt-1">This is a computer-generated invoice and doesn't require a signature.</p>
        </div>
      </motion.div>

      <button onClick={() => navigate('/orders')} className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline mt-4">
        <ArrowLeft className="h-4 w-4" /> Back to Orders
      </button>
    </div>
  );
};

export default Invoice;
