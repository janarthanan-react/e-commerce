import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Home, LayoutGrid, Zap, Tag, Heart, ShoppingCart, User, Crown,
  Wallet, TicketPercent, HelpCircle, MapPin, Gift, Lock,
} from 'lucide-react';
import { useStore } from '@/contexts';
import Drawer from '@/components/ui/Drawer';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: 'Home', icon: Home, path: '/' },
  { label: 'Categories', icon: LayoutGrid, path: '/categories' },
  { label: 'Flash Sale', icon: Zap, path: '/flash-sale' },
  { label: "Today's Deals", icon: Tag, path: '/todays-deals' },
  { label: 'Wishlist', icon: Heart, path: '/wishlist' },
  { label: 'My Cart', icon: ShoppingCart, path: '/cart' },
  { label: 'My Profile', icon: User, path: '/profile' },
  { label: 'Rewards', icon: Crown, path: '/rewards' },
  { label: 'Wallet', icon: Wallet, path: '/wallet' },
  { label: 'Coupons', icon: TicketPercent, path: '/coupons' },
  { label: 'Gift Cards', icon: Gift, path: '/gift-cards' },
  { label: 'Track Order', icon: MapPin, path: '/track-order' },
  { label: 'Help Center', icon: HelpCircle, path: '/help' },
  { label: 'Admin Demo', icon: Lock, path: '/admin' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { user, logout } = useStore();

  return (
    <Drawer open={open} onClose={onClose} side="left" size="full">
      <div className="p-5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center shadow-glow">
              <Zap className="h-6 w-6 text-white fill-white" />
            </div>
            <span className="font-display text-xl font-extrabold text-gradient">JANZO</span>
          </div>
        </div>

        {/* User card */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-4 mb-5">
          {user ? (
            <div className="flex items-center gap-3">
<img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full bg-primary/20 object-cover" />
              <div className="flex-1">
                <p className="font-bold text-ink">{user.name}</p>
                <p className="text-xs text-ink-light">{user.email}</p>
              </div>
              <button onClick={logout} className="text-xs font-semibold text-danger">Logout</button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button onClick={() => { onClose(); navigate('/login'); }} className="flex-1 btn-primary !py-2 text-xs">Login</button>
              <button onClick={() => { onClose(); navigate('/register'); }} className="flex-1 btn-outline !py-2 text-xs">Register</button>
            </div>
          )}
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <motion.button
              key={item.label}
              whileTap={{ scale: 0.97 }}
              onClick={() => { onClose(); navigate(item.path); }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors"
            >
              <item.icon className="h-5 w-5 text-ink-light" />
              <span className="text-sm font-medium text-ink">{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>
    </Drawer>
  );
};

export default MobileMenu;
