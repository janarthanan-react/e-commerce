import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import MapView from '@/components/ui/MapView';

export const Contact: React.FC = () => {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Message sent! We\'ll reply within 24h 💬');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const info = [
    { icon: MapPin, label: 'Visit Us', value: '15, Palanganatham Main Road, Madurai, Tamil Nadu 625003' },
    { icon: Phone, label: 'Call Us', value: '1800-207-9696 (24/7)' },
    { icon: Mail, label: 'Email', value: 'support@janzo.in' },
    { icon: Clock, label: 'Hours', value: 'Mon–Sun · 6:00 AM – 11:00 PM' },
  ];

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Contact' }]} />
      <PageHeader title="Contact Us" subtitle="We'd love to hear from you" icon={<Phone className="h-6 w-6" />} gradient="from-accent to-indigo-700" />

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-3">
          {info.map((it, i) => (
            <motion.div key={it.label} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card p-4 flex gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><it.icon className="h-5 w-5" /></div>
              <div>
                <p className="font-semibold text-sm text-ink">{it.label}</p>
                <p className="text-sm text-ink-light">{it.value}</p>
              </div>
            </motion.div>
          ))}
          <MapView label="Our Office" sublabel="Palanganatham, Madurai" />
        </div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card p-6">
          <h3 className="font-bold text-ink mb-4">Send us a message</h3>
          <form onSubmit={submit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input className="input" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <input className="input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <textarea className="input min-h-[140px]" placeholder="Your message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <Button type="submit" fullWidth size="lg"><Send className="h-5 w-5" /> Send Message</Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
