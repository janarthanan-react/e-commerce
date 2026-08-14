import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Send, ShoppingBag, Heart, Sparkles } from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { formatINR } from '@/utils/formatters';

const amounts = [500, 1000, 2000, 5000];
const themes = [
  { name: 'Birthday', gradient: 'from-pink-500 to-rose-600', icon: Sparkles },
  { name: 'Anniversary', gradient: 'from-red-500 to-pink-600', icon: Heart },
  { name: 'Festive', gradient: 'from-amber-500 to-orange-600', icon: Gift },
  { name: 'Thank You', gradient: 'from-accent to-indigo-700', icon: ShoppingBag },
];

export const GiftCards: React.FC = () => {
  const { showToast } = useStore();
  const [amount, setAmount] = useState(1000);
  const [theme, setTheme] = useState(themes[0]);
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');

  const buy = () => {
    showToast(`Gift card of ${formatINR(amount)} purchased! 🎁`);
  };

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Gift Cards' }]} />
      <PageHeader title="JANZO Gift Cards" subtitle="Give the gift of choice" icon={<Gift className="h-6 w-6" />} gradient="from-accent to-purple-700" />

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <div className={`relative rounded-3xl bg-gradient-to-br ${theme.gradient} p-8 text-white overflow-hidden aspect-[16/10] shadow-lift`}>
            <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/10" />
            <div className="absolute -bottom-12 -left-8 w-32 h-32 rounded-full bg-white/5" />
            <div className="relative h-full flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <Gift className="h-7 w-7 text-white drop-shadow" />
                <span className="text-lg font-extrabold font-display">JANZO</span>
              </div>
              <div>
                <p className="text-4xl font-extrabold mb-2">{formatINR(amount)}</p>
                <p className="text-sm text-white/90">Gift Card</p>
                <p className="text-xs text-white/70 mt-3">To: {to || 'Your loved one'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="label mb-2 block">Select Amount</label>
            <div className="grid grid-cols-4 gap-3">
              {amounts.map((a) => (
                <button key={a} onClick={() => setAmount(a)}
                  className={`p-3 rounded-2xl border-2 text-center transition-all ${amount === a ? 'border-primary bg-primary/5 text-primary font-bold' : 'border-line hover:border-gray-300'}`}>
                  {formatINR(a)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label mb-2 block">Select Design</label>
            <div className="grid grid-cols-4 gap-3">
              {themes.map((t) => (
                <button key={t.name} onClick={() => setTheme(t)} className={`p-3 rounded-2xl border-2 text-center transition-all ${theme.name === t.name ? 'border-primary shadow-glow' : 'border-line'}`}>
                  <div className={`w-8 h-8 rounded-xl mx-auto mb-1 bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white`}><t.icon className="h-4 w-4" /></div>
                  <span className="text-[10px] font-semibold text-ink">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label mb-2 block">Recipient Email</label>
            <input className="input" placeholder="friend@email.com" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div>
            <label className="label mb-2 block">From</label>
            <input className="input" placeholder="Your name" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div>
            <label className="label mb-2 block">Message</label>
            <textarea className="input min-h-[90px]" placeholder="Write a personal note..." value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
          <Button variant="gradient" size="lg" fullWidth onClick={buy}>
            <Send className="h-5 w-5" /> Buy Gift Card · {formatINR(amount)}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GiftCards;
