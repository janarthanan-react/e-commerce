import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowLeft, Tag } from 'lucide-react';
import { blogPosts } from '@/data/content';
import { formatDate } from '@/utils/formatters';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui';

export const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find((b) => b.id === id);

  if (!post) return <div className="container-x py-20"><EmptyState title="Post not found" actionLabel="Back to Blog" onAction={() => navigate('/blog')} /></div>;

  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'Blog', path: '/blog' }, { label: post.title }]} />

      <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <span className="badge bg-primary/10 text-primary mb-3">{post.category}</span>
        <h1 className="text-2xl md:text-3xl font-extrabold text-ink font-display leading-tight">{post.title}</h1>
        <div className="flex items-center gap-4 mt-4 text-sm text-ink-light">
          <img src={post.authorAvatar} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p className="font-semibold text-ink">{post.author}</p>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatDate(post.date)}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} read</span>
            </div>
          </div>
        </div>
        <img src={post.image} alt={post.title} className="w-full h-64 md:h-96 object-cover rounded-3xl mt-6" />

        <div className="mt-6 space-y-4">
          {post.content.map((p, i) => (
            <p key={i} className="text-ink-light leading-relaxed">{p}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2 items-center">
          <Tag className="h-4 w-4 text-ink-light" />
          {post.tags.map((t) => <span key={t} className="chip">#{t}</span>)}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-6">
          <Button variant="ghost" onClick={() => navigate('/blog')}><ArrowLeft className="h-4 w-4" /> Back to Blog</Button>
          <Button variant="outline" onClick={() => navigate('/')}>Continue Shopping</Button>
        </div>
      </motion.article>
    </div>
  );
};

export default BlogPost;
