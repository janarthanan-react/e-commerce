import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap, MapPin, Mail, Phone, Facebook, Instagram, Twitter, Youtube, Send, CreditCard,
} from 'lucide-react';
import { FOOTER_LINKS, BRAND_TAGLINE } from '@/constants';
import { useStore } from '@/contexts';

const socials = [
  { icon: <Facebook className="h-4 w-4" />, label: 'Facebook' },
  { icon: <Instagram className="h-4 w-4" />, label: 'Instagram' },
  { icon: <Twitter className="h-4 w-4" />, label: 'Twitter' },
  { icon: <Youtube className="h-4 w-4" />, label: 'YouTube' },
];

export const Footer: React.FC = () => {
  const { showToast } = useStore();
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Subscribed to newsletter! 📬');
  };

  return (
    <footer className="bg-white border-t border-line/60 mt-16">
      {/* Newsletter */}
<div className="bg-gradient-to-r from-primary to-primary-800">
        <div className="container-x py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
          <div className="w-full md:w-auto text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-1">Stay in the Loop</h3>
            <p className="text-white/80 text-sm">Get exclusive deals, new arrivals & early access to sales.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full max-w-xl flex-col sm:flex-row gap-2 md:w-auto">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 w-full sm:w-64 md:w-72 rounded-2xl px-4 py-3 text-sm outline-none bg-white/95 placeholder:text-gray-400"
            />
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary !bg-white !text-primary shrink-0 min-h-[44px]">
              <Send className="h-4 w-4" /> Subscribe
            </motion.button>
          </form>
        </div>
      </div>

      <div className="container-x py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
<div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center shadow-glow">
                <Zap className="h-5 w-5 text-white fill-white" />
              </div>
              <span className="font-display text-xl font-extrabold text-gradient">JANZO</span>
            </div>
            <p className="text-sm text-ink-light mb-4">{BRAND_TAGLINE}</p>
            <div className="space-y-2 text-sm text-ink-light">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Palanganatham, Madurai, Tamil Nadu</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> support@janzo.in</p>
<p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 90877 57323</p>
            </div>
            <div className="flex gap-2 mt-4">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-ink-light hover:bg-primary hover:text-white transition-colors"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([key, links]) => (
            <div key={key}>
              <h4 className="font-bold text-ink mb-3 capitalize">{key}</h4>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.path} className="text-sm text-ink-light link-hover">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-line/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-light">© 2025 JANZO Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-ink-light mr-1">We accept</span>
            {['VISA', 'MC', 'RuPay', 'UPI', 'Amex'].map((p) => (
              <span key={p} className="flex items-center gap-1 text-[10px] font-bold text-ink-light bg-gray-100 rounded-md px-2 py-1">
                <CreditCard className="h-3 w-3" /> {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
