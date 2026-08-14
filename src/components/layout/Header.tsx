import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Search, ShoppingCart, Heart, User, Menu, Mic, ChevronDown, Zap,
} from 'lucide-react';
import { useStore } from '@/contexts';
import { useScroll } from '@/hooks';
import { categories } from '@/data/categories';
import { trendingSearches } from '@/data/content';
import SearchBar from './SearchBar';
import MobileMenu from './MobileMenu';

export const Header: React.FC = () => {
  const { scrolled } = useScroll(30);
  const { cartCount, wishlist, location, setCartOpen, user, showToast } = useStore();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  const handleMic = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const rec = new SpeechRecognition();
        rec.lang = 'en-IN';
        rec.start();
        showToast('Listening… speak now', 'info');
        rec.onresult = (e: any) => {
          const transcript = e.results[0][0].transcript as string;
          navigate(`/search?q=${encodeURIComponent(transcript)}`);
        };
        rec.onerror = () => showToast('Could not recognize speech. Try again.', 'warning');
      } catch {
        showToast('Voice search error. Try again.', 'warning');
      }
    } else {
      showToast('Voice search not supported in this browser', 'warning');
    }
  };

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-soft' : 'bg-white border-b border-line/60'}`}>
        <div className="container-x py-2.5 md:py-3">
          <div className="flex items-center gap-2 md:gap-6">
            {/* Mobile menu */}
            <button className="md:hidden p-2 rounded-xl hover:bg-gray-100 shrink-0" onClick={() => setMobileMenu(true)}>
              <Menu className="h-5 w-5" />
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0 min-w-0">
              <motion.div whileHover={{ rotate: 8, scale: 1.05 }} className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center shadow-glow">
                <Zap className="h-4 w-4 md:h-5 md:w-5 text-white fill-white" />
              </motion.div>
              <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-gradient whitespace-nowrap">JANZO</span>
            </Link>

            {/* Location */}
            <button
              onClick={() => navigate('/location')}
              className="hidden md:flex items-center gap-1.5 text-sm hover:text-primary transition-colors shrink-0"
            >
              <MapPin className="h-4 w-4 text-primary" />
              <div className="text-left">
                <span className="block text-[10px] text-ink-light leading-none">Deliver to</span>
                <span className="font-semibold text-ink truncate max-w-[120px]">{location.label.split(',')[0]}</span>
              </div>
              <ChevronDown className="h-3 w-3 text-ink-light" />
            </button>

            {/* Search */}
            <div className="flex-1 hidden md:block">
              <SearchBar />
            </div>

{/* Actions */}
            <div className="flex items-center gap-1 md:gap-2 ml-auto md:ml-0 shrink-0">
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate('/search')} className="md:hidden p-2 rounded-xl hover:bg-gray-100">
                <Search className="h-5 w-5" />
              </motion.button>
              <button
                onClick={handleMic}
                title="Search by voice"
                aria-label="Search by voice"
                className="md:hidden relative p-2 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <span className="absolute inset-0 rounded-xl bg-primary/20 animate-ring-pulse pointer-events-none" />
                <Mic className="relative h-5 w-5 text-primary" />
              </button>
              <div className="relative hidden md:block">
                <Link to={user ? '/profile' : '/login'} className="flex items-center gap-1.5 p-2 rounded-xl hover:bg-gray-100 transition-colors">
                  <User className="h-5 w-5" />
                  <span className="text-sm font-medium text-ink hidden xl:block">{user ? user.name.split(' ')[0] : 'Login'}</span>
                </Link>
              </div>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate('/wishlist')} className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors shrink-0">
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-danger text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-0.5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </motion.button>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCartOpen(true)} className="relative p-2 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors shrink-0">
                <ShoppingCart className="h-5 w-5 text-primary" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-glow"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Category nav */}
        <div className="hidden lg:block border-t border-line/50">
          <div className="container-x py-0">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <button
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}
                className="flex items-center gap-1 px-3 py-2.5 text-sm font-semibold text-ink hover:text-primary transition-colors whitespace-nowrap"
              >
                <Menu className="h-4 w-4" /> All Categories
              </button>
              {[
                { label: 'Flash Sale', path: '/flash-sale', icon: <Zap className="h-3.5 w-3.5 text-danger" /> },
                { label: "Today's Deals", path: '/todays-deals' },
                { label: 'Trending', path: '/trending' },
                { label: 'Best Sellers', path: '/best-sellers' },
                { label: 'New Arrivals', path: '/new-arrivals' },
                { label: 'Brands', path: '/brands' },
                { label: 'Offers', path: '/offers' },
                { label: 'Coupons', path: '/coupons' },
                { label: 'Rewards', path: '/rewards' },
                { label: 'Gift Cards', path: '/gift-cards' },
              ].map((item) => (
                <Link key={item.label} to={item.path} className="flex items-center gap-1 px-3 py-2.5 text-sm font-medium text-ink-light hover:text-primary hover:bg-primary/5 transition-colors whitespace-nowrap">
                  {item.icon} {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Category dropdown */}
        <AnimatePresence>
          {showCategories && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
              className="absolute inset-x-0 top-full bg-white border-b border-line shadow-lift overflow-hidden"
            >
              <div className="container-x py-6 grid grid-cols-4 gap-x-6 gap-y-4 max-h-[70vh] overflow-y-auto">
                {categories.slice(0, 24).map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden group-hover:scale-105 transition-transform">
                      <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink group-hover:text-primary">{cat.name}</p>
                      <p className="text-[11px] text-ink-light line-clamp-1">{cat.subCategories.slice(0, 2).join(', ')}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileMenu} onClose={() => setMobileMenu(false)} />
    </>
  );
};

export default Header;
