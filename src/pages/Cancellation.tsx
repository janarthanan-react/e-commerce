import React from 'react';
import { XCircle } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const Cancellation: React.FC = () => {
  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'Cancellation Policy' }]} />
      <PageHeader title="Cancellation Policy" subtitle="Flexible cancellation options" icon={<XCircle className="h-6 w-6" />} gradient="from-danger to-rose-700" />
      <div className="card p-6 space-y-4">
        {[
          { title: 'Before Packing', body: 'You can cancel any order for a full refund instantly, free of charge, before the items are packed.' },
          { title: 'After Packing / Before Dispatch', body: 'Cancellation is free and a full refund is processed. Some items may not be cancellable once packed.' },
          { title: 'After Dispatch', body: 'Once the order is dispatched, you can decline delivery at your doorstep, and a full refund will be initiated after the item returns to our facility.' },
          { title: 'Partial Cancellation', body: 'You can cancel individual items from a multi-item order. The delivery fee and coupon discounts will be recalculated accordingly.' },
        ].map((s) => (
          <div key={s.title}>
            <h3 className="font-bold text-ink">{s.title}</h3>
            <p className="text-sm text-ink-light mt-1">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cancellation;
