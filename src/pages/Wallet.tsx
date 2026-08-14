import React from 'react';
import { motion } from 'framer-motion';
import { Wallet as WalletIcon, Plus, ArrowDownToLine, ArrowUpRight, Coins, Gift, ShoppingBag } from 'lucide-react';
import { useStore } from '@/contexts';
import { formatINR, timeAgo } from '@/utils/formatters';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';

const txnIcons: Record<string, any> = { Coins, Gift, ShoppingBag, Wallet: WalletIcon };

export const Wallet: React.FC = () => {
  const { walletBalance, transactions, rewardCoins, addCoins, showToast } = useStore();

  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'My Wallet' }]} />

      {/* Balance card */}
<div className="rounded-3xl bg-gradient-to-r from-primary to-primary-800 p-6 md:p-8 relative overflow-hidden mb-6">
        <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-8 w-40 h-40 rounded-full bg-white/5" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <WalletIcon className="h-5 w-5" /> JANZO Wallet Balance
            </div>
            <Button variant="white" size="sm" onClick={() => { addCoins(100, 'Bonus added to test'); showToast('₹100 bonus added! 🎉'); }}>
              <Plus className="h-4 w-4" /> Add Money
            </Button>
          </div>
          <p className="text-4xl font-extrabold text-white mt-4 font-display">{formatINR(walletBalance)}</p>
          <div className="mt-4 flex items-center gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1"><Coins className="h-4 w-4 text-secondary" /> {rewardCoins} reward coins</span>
            <span className="flex items-center gap-1"><ArrowDownToLine className="h-4 w-4" /> Instant top-up</span>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="card p-5">
        <h3 className="font-bold text-ink mb-4">Transaction History</h3>
        <div className="space-y-3">
          {transactions.map((t, i) => {
const Icon = txnIcons[t.icon] || WalletIcon;
            return (
              <motion.div key={t.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${t.type === 'credit' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{t.description}</p>
                  <p className="text-xs text-ink-light">{timeAgo(t.date)}</p>
                </div>
                <span className={`font-bold ${t.type === 'credit' ? 'text-success' : 'text-danger'}`}>
                  {t.type === 'credit' ? '+' : '-'}{formatINR(t.amount)}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { label: 'Add Money', icon: Plus, action: () => showToast('Open any UPI app to add money', 'info') },
          { label: 'Send', icon: ArrowUpRight, action: () => showToast('Send money to contacts', 'info') },
          { label: 'Rewards', icon: Coins, action: () => showToast('Earn coins on every purchase', 'info') },
        ].map((b) => (
          <Button key={b.label} variant="outline" onClick={b.action}><b.icon className="h-4 w-4" /> {b.label}</Button>
        ))}
      </div>
    </div>
  );
};

export default Wallet;
