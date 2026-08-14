import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Plus, Trash2, QrCode, Landmark } from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui';

export const PaymentMethods: React.FC = () => {
  const { showToast } = useStore();
  const [cards, setCards] = useState<Array<{ id: string; brand: string; last4: string; name: string }>>([
    { id: '1', brand: 'VISA', last4: '4242', name: 'HDFC Bank' },
    { id: '2', brand: 'MASTERCARD', last4: '8899', name: 'ICICI Bank' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ number: '', name: '', expiry: '', cvv: '' });

  const addCard = () => {
    if (form.number.length < 12) { showToast('Enter a valid card number', 'error'); return; }
    setCards([...cards, { id: String(Date.now()), brand: 'VISA', last4: form.number.slice(-4), name: form.name }]);
    setShowForm(false); setForm({ number: '', name: '', expiry: '', cvv: '' });
    showToast('Card added successfully');
  };

  return (
    <div className="container-x py-6 max-w-2xl">
      <Breadcrumb items={[{ label: 'Payment Methods' }]} />
      <PageHeader title="Payment Methods" subtitle="Manage your saved cards & UPI" icon={<CreditCard className="h-6 w-6" />} gradient="from-accent to-blue-700"
        right={<Button variant="white" size="sm" onClick={() => setShowForm(!showForm)}><Plus className="h-4 w-4" /> Add Card</Button>} />

      <div className="space-y-3">
        {cards.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-indigo-700 text-white flex items-center justify-center"><CreditCard className="h-6 w-6" /></div>
            <div className="flex-1">
              <p className="font-semibold text-ink">{c.brand} •••• {c.last4}</p>
              <p className="text-xs text-ink-light">{c.name}</p>
            </div>
            <button onClick={() => setCards(cards.filter((x) => x.id !== c.id))} className="text-ink-light hover:text-danger"><Trash2 className="h-4 w-4" /></button>
          </motion.div>
        ))}
      </div>

      {cards.length === 0 && !showForm && <EmptyState title="No cards saved" description="Add a card or use UPI" />}

      {showForm && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 mt-4 space-y-3">
          <h3 className="font-bold text-ink">Add New Card</h3>
          <input className="input" placeholder="Card Number" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} />
          <input className="input" placeholder="Name on Card" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input className="input" placeholder="MM/YY" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
            <input className="input" placeholder="CVV" type="password" value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value })} />
          </div>
          <Button onClick={addCard} fullWidth>Add Card</Button>
        </motion.div>
      )}

      <div className="mt-6">
        <h3 className="font-bold text-ink mb-3">Other Methods</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="card p-4 flex items-center gap-3"><QrCode className="h-6 w-6 text-primary" /><span className="text-sm font-semibold">Google Pay & UPI</span></div>
          <div className="card p-4 flex items-center gap-3"><Landmark className="h-6 w-6 text-primary" /><span className="text-sm font-semibold">Net Banking</span></div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;
