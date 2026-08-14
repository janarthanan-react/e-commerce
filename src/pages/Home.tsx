import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, TrendingUp, Tag, Crown, Truck, Timer, ShieldCheck, Headphones, Sparkles, ChevronRight, Ticket } from 'lucide-react';
import HeroSlider from '@/components/home/HeroSlider';
import CategoryPills from '@/components/home/CategoryPills';
import FlashSale from '@/components/home/FlashSale';
import ProductSection from '@/components/home/ProductSection';
import TopBrands from '@/components/home/TopBrands';
import Testimonials from '@/components/home/Testimonials';
import CouponShowcase from '@/components/home/CouponShowcase';
import {
  getFeaturedProducts,
  getTrendingProducts,
  getBestSellers,
  getNewArrivals,
  getTopRated,
  getDailyEssentials,
  getRecommended,
} from '@/data/products';
import { BannerSkeleton, CategoryGridSkeleton, ProductGridSkeleton } from '@/components/ui/Skeleton';

const features = [
  { icon: <Truck className="h-5 w-5" />, title: 'Ultra-Fast Delivery', desc: 'In as fast as 15 minutes' },
  { icon: <ShieldCheck className="h-5 w-5" />, title: '100% Secure Payments', desc: 'UPI, cards & more' },
  { icon: <Timer className="h-5 w-5" />, title: 'Live Order Tracking', desc: 'Know where your order is' },
  { icon: <Headphones className="h-5 w-5" />, title: '24/7 Support', desc: 'Always here to help' },
];

export const Home: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="pb-10 space-y-6">
        <div className="container-x pt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((_, idx) => (
            <div key={idx} className="card p-4 flex items-center gap-3 card-hover animate-pulse">
              <div className="w-11 h-11 rounded-xl bg-slate-200 dark:bg-slate-700" />
              <div className="flex-1 space-y-3">
                <div className="h-4 w-3/4 rounded-md bg-slate-200 dark:bg-slate-700" />
                <div className="h-3 w-1/2 rounded-md bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          ))}
        </div>

        <div className="container-x mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="rounded-3xl bg-slate-200 dark:bg-slate-700 h-40 md:h-48 animate-pulse" />
          ))}
        </div>

        <BannerSkeleton />
        <CategoryGridSkeleton />
        <ProductGridSkeleton count={8} />
      </div>
    );
  }

  return (
    <div className="pb-10">
      {/* Trust features */}
      <div className="container-x pt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className="card p-4 flex items-center gap-3 card-hover">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                {f.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-ink">{f.title}</p>
                <p className="text-xs text-ink-light">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lucky games banners */}
      <div className="container-x mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* View your luck banner */}
        <Link
          to="/spin-wheel"
          className="group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-accent via-indigo-600 to-purple-700 p-5 md:p-6 text-white relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute -bottom-10 -left-6 w-24 h-24 rounded-full bg-white/5" />
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 animate-pulse-soft">
              <Sparkles className="h-7 w-7 md:h-8 md:w-8 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/70 font-bold">Lucky Game</p>
              <h2 className="text-xl md:text-2xl font-extrabold font-display leading-tight">View your luck 🍀</h2>
              <p className="text-white/80 text-xs md:text-sm mt-0.5">Spin the wheel & win reward coins</p>
            </div>
          </div>
          <div className="relative shrink-0 flex items-center gap-1 bg-white/20 rounded-xl px-4 py-2.5 text-sm font-bold group-hover:bg-white/30 transition-colors">
            Spin Now
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Scratch card banner */}
        <Link
          to="/scratch-card"
          className="group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-pink-500 via-rose-600 to-red-600 p-5 md:p-6 text-white relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute -bottom-10 -right-6 w-24 h-24 rounded-full bg-white/5" />
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 animate-pulse-soft">
              <Ticket className="h-7 w-7 md:h-8 md:w-8 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/70 font-bold">Daily Bonus</p>
              <h2 className="text-xl md:text-2xl font-extrabold font-display leading-tight">Scratch & Win 🎟️</h2>
              <p className="text-white/80 text-xs md:text-sm mt-0.5">Scratch the card & reveal instant prizes</p>
            </div>
          </div>
          <div className="relative shrink-0 flex items-center gap-1 bg-white/20 rounded-xl px-4 py-2.5 text-sm font-bold group-hover:bg-white/30 transition-colors">
            Scratch Now
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>

      <HeroSlider />
      <CategoryPills />
      <FlashSale />

      <ProductSection
        title="Trending Now"
        subtitle="What everyone is buying"
        products={getTrendingProducts()}
        link="/trending"
        icon={<TrendingUp className="h-6 w-6 text-accent" />}
      />

      <ProductSection
        title="Today's Deals"
        subtitle="Handpicked deals for you"
        products={getFeaturedProducts()}
        link="/todays-deals"
        icon={<Tag className="h-6 w-6 text-danger" />}
      />

      <TopBrands />

      <ProductSection
        title="Best Sellers"
        subtitle="Most loved products"
        products={getBestSellers()}
        link="/best-sellers"
        icon={<Crown className="h-6 w-6 text-secondary" />}
      />

      <ProductSection
        title="New Arrivals"
        subtitle="Fresh from the shelves"
        products={getNewArrivals()}
        link="/new-arrivals"
        icon={<Flame className="h-6 w-6 text-danger" />}
      />

      <CouponShowcase />

      <ProductSection
        title="Daily Essentials"
        subtitle="Your everyday needs"
        products={getDailyEssentials()}
        link="/category/grocery"
      />

      <ProductSection
        title="Top Rated"
        subtitle="Loved by thousands"
        products={getTopRated()}
        link="/products"
      />

      <ProductSection
        title="Recommended For You"
        subtitle="Based on your preferences"
        products={getRecommended()}
        link="/products"
      />

      <Testimonials />

      {/* App download banner */}
      <section className="container-x">
        <div className="rounded-3xl bg-gradient-to-r from-accent to-indigo-700 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-white/10" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-white font-display mb-2">Shop Faster with the JANZO App</h2>
              <p className="text-white/80 mb-6">Get exclusive app-only deals, faster checkout & live order tracking.</p>
              <div className="flex gap-3">
                <button className="bg-white text-ink rounded-xl px-5 py-3 text-sm font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  <span className="text-lg">🍎</span> App Store
                </button>
                <button className="bg-white/20 text-white border border-white/30 rounded-xl px-5 py-3 text-sm font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  <span className="text-lg">▶️</span> Google Play
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-48 h-64 rounded-3xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center animate-float">
                <span className="font-display text-3xl font-extrabold text-white">JANZO</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;