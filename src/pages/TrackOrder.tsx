import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Package, Check, Truck, Home, Search } from 'lucide-react';
import { useStore } from '@/contexts';
import { ORDER_STATUS_STEPS } from '@/constants';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import MapView from '@/components/ui/MapView';
import Button from '@/components/ui/Button';

export const TrackOrder: React.FC = () => {
  const { orders } = useStore();
  const [orderId, setOrderId] = useState('');
  const [activeStep, setActiveStep] = useState(2);

  const statusIcons = [Package, Package, Truck, Truck, Home];

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Track Order' }]} />
      <PageHeader title="Track Your Order" subtitle="Live status of your delivery" icon={<MapPin className="h-6 w-6" />} gradient="from-accent to-blue-700" />

      {/* If no orders, show tracking lookup */}
      {orders.length === 0 ? (
        <div className="max-w-md mx-auto card p-6 text-center mt-6">
          <Search className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-ink mb-2">Track Your Order</h3>
          <p className="text-sm text-ink-light mb-4">Enter your order ID (e.g., ZYN12345)</p>
          <div className="flex gap-2">
            <input value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="Order ID" className="input" />
            <Button>Track</Button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="card p-6">
            <div className="mb-6">
              <p className="text-sm text-ink-light">Order</p>
              <p className="font-bold text-ink">{orders[0].id}</p>
            </div>

            {/* Timeline */}
            <div className="space-y-0">
              {ORDER_STATUS_STEPS.map((step, i) => {
                const done = i < activeStep;
                const current = i === activeStep;
                const Icon = statusIcons[i];
                return (
                  <div key={step} className="flex">
                    <div className="flex flex-col items-center mr-4">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2 transition-all ${done ? 'bg-primary border-primary text-white' : current ? 'bg-white border-warning text-warning' : 'border-gray-200 text-gray-300'}`}>
                        {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                      </div>
                      {i < ORDER_STATUS_STEPS.length - 1 && (
                        <div className={`w-0.5 flex-1 min-h-[40px] ${i < activeStep ? 'bg-primary' : 'bg-gray-200'}`} />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className={`font-semibold text-sm ${done || current ? 'text-ink' : 'text-ink-light'}`}>{step}</p>
                      {current && <p className="text-xs text-warning font-medium animate-pulse">In progress — estimated 12 min</p>}
                      {done && <p className="text-xs text-success">Completed</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <MapView label="Delivering to Palanganatham" sublabel="27, Anna Nagar, Madurai" />
            <div className="card p-5 mt-4">
              <h3 className="font-bold text-ink mb-3 flex items-center gap-2"><Truck className="h-5 w-5 text-primary" /> Delivery Partner</h3>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center"><motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-primary"><Package className="h-5 w-5" /></motion.span></div>
                <div className="flex-1">
                  <p className="font-semibold text-ink">Rajesh K.</p>
                  <div className="flex items-center gap-2"><motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}><Truck className="h-4 w-4 text-success" /></motion.span><span className="text-xs text-success font-semibold">Arriving in 12 minutes</span></div>
                </div>
                <Button size="sm" variant="outline">Call</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
