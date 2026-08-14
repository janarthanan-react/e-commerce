import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { faqs } from '@/data/content';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';

export const FAQ: React.FC = () => {
  const [open, setOpen] = useState<string | null>(faqs[0].id);
  const [category, setCategory] = useState('All');
  const cats = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];
  const list = category === 'All' ? faqs : faqs.filter((f) => f.category === category);

  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'FAQ' }]} />
      <PageHeader title="Frequently Asked Questions" subtitle="Everything you need to know" icon={<HelpCircle className="h-6 w-6" />} gradient="from-accent to-blue-700" />

      <div className="flex gap-2 flex-wrap mb-6">
        {cats.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`chip ${category === c ? 'border-primary bg-primary/10 text-primary' : ''}`}>{c}</button>
        ))}
      </div>

      <div className="space-y-3">
        {list.map((f, i) => {
          const isOpen = open === f.id;
          return (
            <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }} className="card overflow-hidden">
              <button onClick={() => setOpen(isOpen ? null : f.id)} className="w-full flex items-center justify-between p-5 text-left">
                <span className="font-semibold text-ink flex-1 pr-4">{f.question}</span>
                <ChevronDown className={`h-5 w-5 text-ink-light transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-5 pb-5">
                    <p className="text-sm text-ink-light leading-relaxed border-l-2 border-primary/30 pl-3">{f.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
