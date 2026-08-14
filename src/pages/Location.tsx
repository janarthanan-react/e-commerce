import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, LocateFixed, CheckCircle2, Truck } from 'lucide-react';
import { useStore } from '@/contexts';
import { SUPPORTED_PINCODES } from '@/constants';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import MapView from '@/components/ui/MapView';

export const Location: React.FC = () => {
  const { location, setLocation, showToast } = useStore();
  const [pincode, setPincode] = useState('');

  const check = () => {
    if (SUPPORTED_PINCODES.includes(pincode)) {
      showToast('Great! We deliver to your location 🛵');
    } else {
      showToast('Sorry, delivery not available at this pincode yet', 'warning');
    }
  };

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Location' }]} />
      <PageHeader title="Deliver To" subtitle="Set your delivery location for accurate ETA" icon={<MapPin className="h-6 w-6" />} gradient="from-primary to-emerald-700" />

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {/* Current location card */}
          <div className="card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center animate-pulse-soft"><MapPin className="h-6 w-6" /></div>
            <div className="flex-1">
              <p className="text-xs text-ink-light">Default address</p>
              <p className="font-bold text-ink">{location.label}</p>
              <p className="text-sm text-ink-light">{location.city}, {location.state} - {location.pincode}</p>
            </div>
            <Button size="sm" variant="outline"><LocateFixed className="h-4 w-4" /> Detect</Button>
          </div>

          {/* Quick locations */}
          <div className="card p-5">
            <h3 className="font-bold text-ink mb-3">Popular Areas</h3>
            <div className="grid grid-cols-2 gap-3">
              {['Palanganatham', 'Anna Nagar', 'K.K. Nagar', 'Bypass Road', 'Mattuthavani', 'Goripalayam', 'Tallakulam', 'Viswanatham'].map((area, i) => (
                <motion.button key={area} whileTap={{ scale: 0.95 }} onClick={() => setLocation({ ...location, label: `${area}, Madurai`, address: `Near ${area} Market` },)}
                  className="p-3 rounded-2xl bg-gray-50 hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium text-ink">
                  <MapPin className="h-4 w-4" /> {area}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Pincode check */}
          <div className="card p-5">
            <h3 className="font-bold text-ink mb-3">Check Delivery by Pincode</h3>
            <div className="flex gap-2">
              <input value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))} maxLength={6} placeholder="Enter 6-digit pincode" className="input" />
              <Button onClick={check}>Check</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {SUPPORTED_PINCODES.slice(0, 6).map((pc) => <button key={pc} onClick={() => setPincode(pc)} className="chip !text-[10px]">{pc}</button>)}
            </div>
          </div>
        </div>

        {/* Map */}
        <div>
          <MapView label={location.label} sublabel={`${location.city}, ${location.state} ${location.pincode}`} />
          <div className="card p-4 mt-4 space-y-2">
            <div className="flex items-center gap-3 text-sm"><Clock className="h-5 w-5 text-primary" /><span className="text-ink font-semibold">Estimated delivery: <span className="text-success">15–30 minutes</span></span></div>
            <div className="flex items-center gap-3 text-sm"><Truck className="h-5 w-5 text-accent" /><span className="text-ink-light">20+ delivery partners near you</span></div>
            <div className="flex items-center gap-3 text-sm"><CheckCircle2 className="h-5 w-5 text-success" /><span className="text-ink-light">Across all of Madurai city</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
