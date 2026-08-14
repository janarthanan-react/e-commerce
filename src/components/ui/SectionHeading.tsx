import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  link?: string;
  linkLabel?: string;
  icon?: React.ReactNode;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  link,
  linkLabel = 'View All',
  icon,
  align = 'left',
}) => {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-6 flex items-end justify-between gap-4 ${align === 'center' ? 'flex-col items-center text-center' : ''}`}
    >
      <div>
        <div className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : ''}`}>
          {icon}
          <h2 className="section-title">{title}</h2>
        </div>
        {subtitle && <p className="mt-1 text-sm text-ink-light">{subtitle}</p>}
      </div>
{link && (
        <button
          onClick={() => navigate(link)}
          className="group hover-underline flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-600 transition-colors"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5 group-hover:-rotate-45" />
        </button>
      )}
    </motion.div>
  );
};

export default SectionHeading;
