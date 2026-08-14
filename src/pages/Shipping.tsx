import React from 'react';
import { Truck } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

const zones = [
  { zone: 'Express (Palanganatham, Anna Nagar, K.K. Nagar)', time: '15–30 minutes', fee: '₹49 (Free above ₹499)' },
  { zone: 'Standard (Central Madurai)', time: '30–60 minutes', fee: '₹39 (Free above ₹499)' },
  { zone: 'Extended (Outer Madurai & suburbs)', time: '1–2 hours', fee: '₹59 (Free above ₹799)' },
];

export const Shipping: React.FC = () => {
  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'Shipping Policy' }]} />
      <PageHeader title="Shipping Policy" subtitle="Fast delivery across Madurai" icon={<Truck className="h-6 w-6" />} gradient="from-warning to-amber-700" />
      <div className="card p-6">
        <p className="text-sm text-ink-light leading-relaxed mb-5">JANZO is committed to delivering your orders as fast as possible. Delivery times vary based on your location and the time of order placement.</p>
        <div className="space-y-3 mb-5">
          {zones.map((z) => (
            <div key={z.zone} className="p-4 rounded-2xl bg-gray-50">
              <p className="font-bold text-ink text-sm">{z.zone}</p>
              <div className="flex justify-between text-xs text-ink-light mt-1">
                <span>ETA: {z.time}</span><span>{z.fee}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-accent/5 rounded-2xl p-4 text-sm text-ink-light">
          <strong className="text-ink">Order Cut-off:</strong> Orders placed before 11:00 PM are delivered the same day in express zones. Orders after cut-off are delivered the next morning.
        </div>
      </div>
    </div>
  );
};

export default Shipping;
