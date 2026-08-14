import React from 'react';
import { RotateCcw } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

const steps = [
  { title: 'Request a Return', body: 'Go to My Orders, select the item you wish to return, and choose a reason within 7 days of delivery.' },
  { title: 'Free Pickup', body: 'Our delivery partner picks up the item from your doorstep at no extra cost, usually within 24-48 hours.' },
  { title: 'Quality Check', body: 'The returned item undergoes a quick quality check at our facility, typically completed within 24 hours.' },
  { title: 'Refund Issued', body: 'Once approved, your refund is processed to the original payment method within 3-5 business days.' },
];

export const Refund: React.FC = () => {
  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'Refund Policy' }]} />
      <PageHeader title="Refund & Return Policy" subtitle="Easy 7-day returns" icon={<RotateCcw className="h-6 w-6" />} gradient="from-accent to-blue-700" />
      <div className="card p-6 space-y-5">
        {steps.map((s, i) => (
          <div key={s.title} className="flex gap-4">
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">{i + 1}</div>
            <div>
              <h3 className="font-bold text-ink">{s.title}</h3>
              <p className="text-sm text-ink-light mt-1">{s.body}</p>
            </div>
          </div>
        ))}
        <div className="bg-warning/10 rounded-2xl p-4 text-sm text-amber-800">
          <strong>Note:</strong> Items that are used, damaged by the customer, or without original packaging may not be eligible for a full refund. Perishable goods (fruits, dairy) are non-returnable unless damaged on delivery.
        </div>
      </div>
    </div>
  );
};

export default Refund;
