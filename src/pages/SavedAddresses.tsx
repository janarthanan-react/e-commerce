import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Plus, Trash2, Home, Briefcase, Star } from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui';

const typeIcons = { Home: Home, Work: Briefcase, Other: Star };

export const SavedAddresses: React.FC = () => {
  const { addresses, addAddress, removeAddress, setDefaultAddress, showToast } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', line1: '', line2: '', city: 'Madurai', state: 'Tamil Nadu', pincode: '', type: 'Home' as const });

  const save = () => {
    if (!form.name || !form.phone || !form.line1 || !form.pincode) { showToast('Please fill all required fields', 'error'); return; }
    addAddress(form);
    setShowForm(false);
    setForm({ name: '', phone: '', line1: '', line2: '', city: 'Madurai', state: 'Tamil Nadu', pincode: '', type: 'Home' });
    showToast('Address saved');
  };

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Saved Addresses' }]} />
      <PageHeader title="Saved Addresses" subtitle="Manage your delivery addresses" icon={<MapPin className="h-6 w-6" />} gradient="from-accent to-indigo-700"
        right={<Button variant="white" size="sm" onClick={() => setShowForm(!showForm)}><Plus className="h-4 w-4" /> Add Address</Button>} />

      {addresses.length === 0 && !showForm && <EmptyState title="No addresses saved" description="Add your first address" />}

      <div className="grid md:grid-cols-2 gap-4">
        {addresses.map((a, i) => {
          const Icon = typeIcons[a.type];
          return (
            <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><Icon className="h-5 w-5" /></div>
                  <div>
                    <p className="font-bold text-ink">{a.name}</p>
                    <p className="text-xs text-ink-light">{a.type}</p>
                  </div>
                </div>
                <button onClick={() => removeAddress(a.id)} className="text-ink-light hover:text-danger"><Trash2 className="h-4 w-4" /></button>
              </div>
              <p className="text-sm text-ink-light">{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
              <p className="text-sm text-ink-light">{a.city}, {a.state} - {a.pincode}</p>
              <p className="text-sm text-ink mt-2">📞 {a.phone}</p>
              <div className="mt-3 flex items-center gap-2">
                {a.isDefault ? (
                  <span className="badge bg-primary/10 text-primary">Default Address</span>
                ) : (
                  <Button size="xs" variant="outline" onClick={() => setDefaultAddress(a.id)}>Set as Default</Button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 mt-6 max-w-2xl space-y-3">
          <h3 className="font-bold text-ink mb-4">Add New Address</h3>
          <div className="grid grid-cols-2 gap-3">
            <input className="input" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <input className="input" placeholder="Address Line 1" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} />
          <input className="input" placeholder="Address Line 2 (optional)" value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} />
          <div className="grid grid-cols-3 gap-3">
            <input className="input" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <input className="input" placeholder="Pincode" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
            <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })}>
              <option value="Home">Home</option><option value="Work">Work</option><option value="Other">Other</option>
            </select>
          </div>
          <Button onClick={save} fullWidth>Save Address</Button>
        </motion.div>
      )}
    </div>
  );
};

export default SavedAddresses;
