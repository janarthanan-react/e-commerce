import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Users, Copy, Check, Share2, Coins } from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

export const ReferEarn: React.FC = () => {
  const { addCoins, showToast } = useStore();
  const [copied, setCopied] = useState(false);
  const code = 'JANZO-REF-2025';

  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast('Referral code copied!');
  };

  return (
    <div className="container-x py-6 max-w-2xl mx-auto">
      <Breadcrumb items={[{ label: 'Refer & Earn' }]} />
      <PageHeader title="Refer & Earn" subtitle="Invite friends, both earn rewards" icon={<Users className="h-6 w-6" />} gradient="from-primary to-emerald-700" />

      <div className="rounded-3xl bg-gradient-to-r from-accent to-indigo-700 p-4 mb-6">
        <div className="bg-white/95 rounded-2xl p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-warning/15 flex items-center justify-center mx-auto mb-4"><Gift className="h-9 w-9 text-warning" /></div>
          <h3 className="text-2xl font-extrabold text-ink font-display mb-1">Give ₹200, Get ₹200</h3>
          <p className="text-sm text-ink-light mb-5">Share your code, your friend gets ₹200 off, you get 200 coins!</p>
          <div className="flex gap-2 max-w-xs mx-auto mb-4">
            <input value={code} readOnly className="input text-center font-extrabold tracking-wider" />
            <Button onClick={copy}>{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? 'Copied' : 'Copy'}</Button>
          </div>
          <Button variant="gradient" fullWidth onClick={() => showToast('Share link copied! Invite your friends 💌')}>
            <Share2 className="h-5 w-5" /> Share Referral Link
          </Button>
        </div>
      </div>

      <h3 className="section-title mb-4">How It Works</h3>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {[
          { step: '1', title: 'Share', desc: 'Send your referral code to friends', icon: Users },
          { step: '2', title: 'They Shop', desc: 'Friend makes their first order', icon: Gift },
          { step: '3', title: 'You Earn', desc: 'Get 200 coins instantly', icon: Coins },
        ].map((s, i) => (
          <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card p-5 text-center relative">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3"><s.icon className="h-5 w-5" /></div>
            <p className="font-bold text-ink">{s.step}. {s.title}</p>
            <p className="text-xs text-ink-light mt-1">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="card p-5">
        <h3 className="font-bold text-ink mb-3">Your Referral Stats</h3>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-gray-50"><p className="text-2xl font-extrabold text-ink">0</p><p className="text-xs text-ink-light">Friends Invited</p></div>
          <div className="p-3 rounded-xl bg-gray-50"><p className="text-2xl font-extrabold text-primary">0</p><p className="text-xs text-ink-light">Completed</p></div>
          <div className="p-3 rounded-xl bg-gray-50"><p className="text-2xl font-extrabold text-warning">0</p><p className="text-xs text-ink-light">Coins Earned</p></div>
        </div>
        <Button variant="outline" fullWidth className="mt-4" onClick={() => addCoins(0, 'referral')}>Claim Rewards</Button>
      </div>
    </div>
  );
};

export default ReferEarn;
