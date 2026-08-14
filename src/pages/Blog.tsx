import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Newspaper, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/content';
import { formatDate } from '@/utils/formatters';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';

export const Blog: React.FC = () => {
  const navigate = useNavigate();
  const [cat, setCat] = useState('All');
  const cats = ['All', ...Array.from(new Set(blogPosts.map((b) => b.category)))];
  const list = cat === 'All' ? blogPosts : blogPosts.filter((b) => b.category === cat);
  const [featured, ...rest] = list;

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Blog' }]} />
      <PageHeader title="JANZO Blog" subtitle="Tips, guides & stories" icon={<Newspaper className="h-6 w-6" />} gradient="from-accent to-purple-700" />

      <div className="flex gap-2 flex-wrap mb-6">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? 'border-primary bg-primary/10 text-primary' : ''}`}>{c}</button>)}
      </div>

      {/* Featured post */}
      {featured && (
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          onClick={() => navigate(`/blog/${featured.id}`)}
          className="card overflow-hidden mb-6 cursor-pointer group grid md:grid-cols-2">
          <div className="h-56 md:h-auto overflow-hidden">
            <img src={featured.image} alt={featured.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-6 flex flex-col justify-center">
            <span className="badge bg-primary/10 text-primary w-fit mb-3">{featured.category}</span>
            <h2 className="text-xl md:text-2xl font-extrabold text-ink font-display group-hover:text-primary transition-colors">{featured.title}</h2>
            <p className="text-sm text-ink-light mt-2 line-clamp-2">{featured.excerpt}</p>
            <div className="flex items-center gap-4 mt-4 text-xs text-ink-light">
              <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {featured.author}</span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {formatDate(featured.date)}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {featured.readTime}</span>
            </div>
            <span className="mt-4 text-sm font-semibold text-primary flex items-center gap-1 group-hover:gap-2 transition-all">Read More <ArrowRight className="h-4 w-4" /></span>
          </div>
        </motion.div>
      )}

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rest.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.06 }}
            whileHover={{ y: -6 }} onClick={() => navigate(`/blog/${b.id}`)} className="card card-hover overflow-hidden cursor-pointer group">
            <div className="h-40 overflow-hidden"><img src={b.image} alt={b.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" /></div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="badge bg-accent/10 text-accent">{b.category}</span>
                <span className="text-[10px] text-ink-light">{b.readTime}</span>
              </div>
              <h3 className="font-bold text-ink line-clamp-2 group-hover:text-primary transition-colors">{b.title}</h3>
              <p className="text-xs text-ink-light mt-2 line-clamp-2">{b.excerpt}</p>
              <div className="flex items-center justify-between mt-3 text-[10px] text-ink-light">
                <span className="flex items-center gap-1"><User className="h-3 w-3" /> {b.author}</span>
                <span>{formatDate(b.date)}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
