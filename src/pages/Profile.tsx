import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User, Package, MapPin, CreditCard, Wallet, Heart, TicketPercent,
  Crown, MessageCircle, Settings, ChevronRight, Gift, Coins, LogOut, Bell,
} from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import { EmptyState } from '@/components/ui';
import { DEMO_PROFILE, DEMO_ORDERS, DEMO_ADDRESSES } from '@/data/demo';

export const Profile: React.FC = () => {
  const { user, logout, orders, wishlist, walletBalance, rewardCoins, cartCount } = useStore();
  const navigate = useNavigate();

  const activeUser = user ?? DEMO_PROFILE;
  const activeOrders = orders.length > 0 ? orders : DEMO_ORDERS;
  const displayOrders = activeOrders.length;
  const coins = rewardCoins > 0 ? rewardCoins : 120;
  const memberSince = activeUser.joinedAt;

  const menuItems = [
    { label: 'My Orders', desc: `${displayOrders} orders`, icon: Package, path: '/orders' },
    { label: 'Wishlist', desc: `${wishlist.length || 3} items saved`, icon: Heart, path: '/wishlist' },
    { label: 'Saved Addresses', desc: `${DEMO_ADDRESSES.length} address on file`, icon: MapPin, path: '/addresses' },
    { label: 'Payment Methods', desc: 'Cards, PayPal & more', icon: CreditCard, path: '/payment-methods' },
    { label: 'My Wallet', desc: `Balance: $${walletBalance || '125.50'}`, icon: Wallet, path: '/wallet' },
    { label: 'Rewards & Coins', desc: `${coins} coins earned`, icon: Crown, path: '/rewards' },
    { label: 'My Coupons', desc: 'Available offers', icon: TicketPercent, path: '/coupons' },
    { label: 'Notifications', desc: 'Updates & alerts', icon: Bell, path: '/notifications' },
    { label: 'Seller Dashboard', desc: 'Sell on JANZO', icon: Settings, path: '/seller-dashboard' },
    { label: 'Refer & Earn', desc: 'Invite friends, earn coins', icon: Gift, path: '/refer-earn' },
    { label: 'Help & Support', desc: 'We are here to help', icon: MessageCircle, path: '/help' },
  ];

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Profile' }]} />

      {/* Profile card */}
<div className="rounded-3xl bg-gradient-to-r from-primary to-primary-800 p-6 md:p-8 relative overflow-hidden mb-6">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10" />
        <div className="relative flex flex-col sm:flex-row items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center overflow-hidden">
            {activeUser.avatar ? <img src={activeUser.avatar} alt={activeUser.name} className="h-full w-full object-cover" /> : <User className="h-10 w-10 text-white" />}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-xl md:text-2xl font-extrabold text-white font-display">{activeUser.name}</h1>
            <p className="text-white/80 text-sm">{activeUser.email} · {activeUser.phone}</p>
            <p className="text-white/60 text-xs mt-1">Member since {new Date(memberSince).getFullYear()}</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/15 rounded-2xl px-4 py-3 text-center backdrop-blur">
              <p className="text-lg font-extrabold text-white">{coins}</p>
              <p className="text-[10px] text-white/70">Coins</p>
            </div>
            <div className="bg-white/15 rounded-2xl px-4 py-3 text-center backdrop-blur">
              <p className="text-lg font-extrabold text-white">{displayOrders}</p>
              <p className="text-[10px] text-white/70">Orders</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Orders', icon: Package, path: '/orders' },
          { label: 'Wallet', icon: Wallet, path: '/wallet' },
          { label: 'Wishlist', icon: Heart, path: '/wishlist' },
          { label: 'Rewards', icon: Crown, path: '/rewards' },
        ].map((q, i) => (
          <motion.button whileTap={{ scale: 0.95 }} key={q.label} onClick={() => navigate(q.path)} className="card p-4 flex flex-col items-center gap-2 card-hover">
            <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><q.icon className="h-5 w-5" /></div>
            <span className="text-xs font-semibold text-ink">{q.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Menu */}
      <div className="card overflow-hidden">
        {menuItems.map((item, i) => (
          <Link key={item.label} to={item.path} className={`flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${i < menuItems.length - 1 ? 'border-b border-line/60' : ''}`}>
            <div className="w-10 h-10 rounded-xl bg-gray-100 text-ink-light flex items-center justify-center"><item.icon className="h-5 w-5" /></div>
            <div className="flex-1">
              <p className="font-semibold text-ink text-sm">{item.label}</p>
              <p className="text-xs text-ink-light">{item.desc}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-ink-light" />
          </Link>
        ))}
        <button onClick={logout} className="w-full flex items-center gap-4 p-4 hover:bg-danger/5 transition-colors text-left">
          <div className="w-10 h-10 rounded-xl bg-danger/10 text-danger flex items-center justify-center"><LogOut className="h-5 w-5" /></div>
          <span className="font-semibold text-danger text-sm">Logout</span>
        </button>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-ink-light">
        <Coins className="h-4 w-4 text-warning" /> Earn reward coins on every purchase!
      </div>
    </div>
  );
};

export default Profile;
