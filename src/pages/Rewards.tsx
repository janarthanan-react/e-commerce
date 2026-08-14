import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Gift, Trophy, Flame, CheckCircle2, Crown, Sparkles } from 'lucide-react';
import { useStore } from '@/contexts';
import Confetti from '@/components/ui/Confetti';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

export const Rewards: React.FC = () => {
  const { rewardCoins, addCoins, showToast } = useStore();
  const navigate = useNavigate();
  const [checkedIn, setCheckedIn] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const checkin = () => {
    setCheckedIn(true);
    addCoins(50, 'Daily check-in bonus');
    setCelebrate(true);
    showToast('+50 coins earned! 🔥');
    setTimeout(() => setCelebrate(false), 2500);
  };

  const missions = [
    { label: 'Place your first order', reward: 100, icon: Gift },
    { label: 'Add 3 items to wishlist', reward: 20, icon: Trophy },
    { label: 'Refer a friend', reward: 200, icon: Coins },
    { label: 'Write a product review', reward: 30, icon: Sparkles },
    { label: 'Download mobile app', reward: 50, icon: Crown },
  ];

  return (
    <div className="container-x py-6">
      <Confetti trigger={celebrate} />
      <Breadcrumb items={[{ label: 'Rewards' }]} />
      <PageHeader title="JANZO Rewards" subtitle="Earn coins, unlock perks & redeem" icon={<Coins className="h-6 w-6" />} gradient="from-secondary to-amber-600" />

      {/* Coin balance */}
      <div className="card p-6 flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm text-ink-light flex items-center gap-1"><Coins className="h-4 w-4 text-warning" /> Your coin balance</p>
          <p className="text-4xl font-extrabold text-ink font-display mt-1">{rewardCoins}</p>
          <p className="text-xs text-ink-light">≈ ₹{rewardCoins} value on checkout</p>
        </div>
        <div className="flex gap-3">
          <Button variant="gradient" onClick={() => navigate('/spin-wheel')}><Gift className="h-4 w-4" /> Spin Wheel</Button>
          <Button variant="secondary" onClick={() => navigate('/scratch-card')}><Flame className="h-4 w-4" /> Scratch Card</Button>
        </div>
      </div>

      {/* Daily check-in */}
<div className={`rounded-3xl p-6 mb-8 relative overflow-hidden ${checkedIn ? 'bg-success/10' : 'bg-gradient-to-r from-primary to-primary-800 text-white'}`}>
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
        <div className="relative flex flex-wrap items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center"><Flame className="h-7 w-7" /></div>
            <div>
              <p className={checkedIn ? 'text-ink font-bold' : 'text-white font-bold'}>Daily Check-in Bonus</p>
              <p className={checkedIn ? 'text-ink-light text-sm' : 'text-white/80 text-sm'}>Earn 50 free coins every day you check in</p>
            </div>
          </div>
          <Button variant={checkedIn ? 'outline' : 'white'} size="lg" onClick={checkin} disabled={checkedIn}>
            {checkedIn ? <><CheckCircle2 className="h-5 w-5" /> Checked In</> : 'Check In Now'}
          </Button>
        </div>
      </div>

      {/* Missions */}
      <h3 className="section-title mb-4">Complete Missions</h3>
      <div className="space-y-3 mb-8">
        {missions.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card p-4 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-warning/10 text-warning flex items-center justify-center"><m.icon className="h-5 w-5" /></div>
            <div className="flex-1">
              <p className="font-semibold text-ink">{m.label}</p>
              <p className="text-xs text-success font-semibold">+{m.reward} coins</p>
            </div>
            {i === 2 ? (
              <Button size="sm" variant="outline" onClick={() => navigate('/refer-earn')}>Start</Button>
            ) : (
              <Button size="sm" variant="ghost" onClick={() => navigate('/products')}>View</Button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Levels */}
      <h3 className="section-title mb-4">Your Membership</h3>
      <div className="card p-6">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="font-bold text-ink flex items-center gap-2"><Crown className="h-5 w-5 text-primary" /> Silver Member</p>
            <p className="text-sm text-ink-light">120 / 1000 points to Gold</p>
          </div>
          <span className="text-2xl font-extrabold text-gradient">120 pts</span>
        </div>
<div className="h-3 rounded-full bg-gray-200 overflow-hidden">
          <motion.div initial={{ width: 0 }} whileInView={{ width: '12%' }} transition={{ duration: 1.2 }} className="h-full bg-gradient-to-r from-primary to-primary-500" />
        </div>
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[
            { level: 'Silver', min: '0+', perks: 'Free delivery above ₹499' },
            { level: 'Gold', min: '1000+', perks: 'Early access to sales' },
            { level: 'Platinum', min: '5000+', perks: 'Priority support & gifts' },
          ].map((l) => (
            <div key={l.level} className="text-center p-3 rounded-2xl bg-gray-50">
              <p className="font-bold text-ink">{l.level}</p>
              <p className="text-[10px] text-primary font-semibold">{l.min} pts</p>
              <p className="text-[10px] text-ink-light">{l.perks}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rewards;
