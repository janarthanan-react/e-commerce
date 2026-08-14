import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, Eye, Heart, Zap, ShieldCheck, Users } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import { useNavigate } from 'react-router-dom';

const values = [
  { icon: Zap, title: 'Speed', desc: 'Delivering in as fast as 15 minutes across Madurai.' },
  { icon: ShieldCheck, title: 'Trust', desc: 'Authentic products with easy returns and refunds.' },
  { icon: Heart, title: 'Care', desc: 'Quality checked, hygienically packed, delivered with care.' },
  { icon: Users, title: 'Community', desc: 'Building a smarter, faster shopping experience for all.' },
];

const stats = [
  { value: '300+', label: 'Products' },
  { value: '40+', label: 'Brands' },
  { value: '15 min', label: 'Avg Delivery' },
  { value: '10k+', label: 'Happy Customers' },
];

export const About: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'About' }]} />

      {/* Hero */}
<div className="rounded-3xl bg-gradient-to-r from-primary via-primary-600 to-accent p-8 md:p-12 text-white relative overflow-hidden mb-10">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 -left-10 w-48 h-48 rounded-full bg-white/5" />
        <div className="relative max-w-2xl">
          <div className="flex items-center gap-2 mb-4"><Rocket className="h-6 w-6" /><span className="badge bg-white/20 text-white">Our Story</span></div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-display leading-tight mb-4">Everything You Need, <span className="text-secondary">Delivered Faster.</span></h1>
          <p className="text-white/85 leading-relaxed">JANZO was born in Madurai with a simple mission — to make premium shopping effortless, fast, and delightful. From fresh groceries to the latest electronics, we bring the best of everything to your doorstep in minutes.</p>
          <div className="flex gap-3 mt-6">
            <Button variant="white" onClick={() => navigate('/products')}>Start Shopping</Button>
            <Button variant="outline" className="!border-white/40 !text-white hover:!bg-white/10" onClick={() => navigate('/contact')}>Contact Us</Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card p-5 text-center">
            <p className="text-3xl font-extrabold text-gradient">{s.value}</p>
            <p className="text-sm text-ink-light">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Mission / Vision */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card p-6">
          <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-4"><Target className="h-6 w-6" /></div>
          <h3 className="font-bold text-ink text-lg font-display mb-2">Our Mission</h3>
          <p className="text-ink-light">To make everyday shopping smarter and faster by delivering quality products at your doorstep in record time, powered by technology and a customer-first mindset.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card p-6">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4"><Eye className="h-6 w-6" /></div>
          <h3 className="font-bold text-ink text-lg font-display mb-2">Our Vision</h3>
          <p className="text-ink-light">To become India's most trusted and loved quick-commerce platform, expanding beyond Madurai to deliver premium experiences to every corner of the country.</p>
        </motion.div>
      </div>

      {/* Values */}
      <h3 className="section-title mb-4">What We Stand For</h3>
      <div className="grid md:grid-cols-4 gap-4 mb-10">
        {values.map((v, i) => (
          <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card p-5 text-center card-hover">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3"><v.icon className="h-6 w-6" /></div>
            <h4 className="font-bold text-ink">{v.title}</h4>
            <p className="text-xs text-ink-light mt-1">{v.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;
