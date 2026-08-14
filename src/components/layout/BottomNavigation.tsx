import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, LayoutGrid, ShoppingCart, Heart, User } from 'lucide-react';
import { useStore } from '@/contexts';

const items = [
  { label: 'Home', icon: Home, path: '/' },
  { label: 'Categories', icon: LayoutGrid, path: '/categories' },
  { label: 'Cart', icon: ShoppingCart, path: '/cart' },
  { label: 'Wishlist', icon: Heart, path: '/wishlist' },
  { label: 'Profile', icon: User, path: '/profile' },
];

export const BottomNavigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, wishlist } = useStore();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden glass-strong border-t border-line/60 pb-[env(safe-area-inset-bottom)]"
      style={{ position: 'fixed', bottom: 0, left: 0, right: 0 }}
    >
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const active = location.pathname === item.path;
          const badge = item.label === 'Cart' ? cartCount : item.label === 'Wishlist' ? wishlist.length : 0;
          return (
            <motion.button
              key={item.label}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(item.path)}
              className="relative flex flex-col items-center justify-center gap-1 p-2 group outline-none"
            >
              {/* Icon — blue when active, gray when inactive */}
              <item.icon
                className={`h-[22px] w-[22px] transition-colors duration-300 ${
                  active ? 'text-primary' : 'text-gray-500 group-hover:text-primary'
                }`}
                strokeWidth={active ? 2.5 : 2}
              />
              {badge > 0 && (
                <span className="absolute top-1 right-[calc(50%-1.4rem)] bg-danger text-white text-[9px] font-bold rounded-full h-4 min-w-4 px-0.5 flex items-center justify-center ring-2 ring-white">
                  {badge > 99 ? '99+' : badge}
                </span>
              )}
              <span
                className={`text-[10px] leading-none transition-colors duration-300 ${
                  active ? 'font-bold text-primary' : 'font-medium text-gray-500 group-hover:text-primary'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;

