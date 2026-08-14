import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/content';
import Rating from '@/components/ui/Rating';

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="container-x section">
      <div className="card p-6 md:p-10 relative overflow-hidden">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-primary/10" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-secondary/10" />
        <div className="relative flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title flex items-center gap-2">
              <Quote className="h-6 w-6 text-primary fill-primary/20" /> What Our Customers Say
            </h2>
            <p className="text-sm text-ink-light mt-1">Join 50,000+ happy shoppers</p>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-primary hover:text-white flex items-center justify-center transition-colors">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={next} className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-primary hover:text-white flex items-center justify-center transition-colors">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl"
            >
              <Rating value={testimonials[index].rating} size="lg" />
              <p className="mt-4 text-lg text-ink leading-relaxed italic">"{testimonials[index].text}"</p>
              <div className="flex items-center gap-3 mt-6">
                <img src={testimonials[index].avatar} alt={testimonials[index].name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-ink">{testimonials[index].name}</p>
                  <p className="text-xs text-ink-light">{testimonials[index].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-1.5 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-primary' : 'w-3 bg-gray-200'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
