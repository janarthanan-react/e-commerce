import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  gradient?: string;
  right?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, icon, gradient = 'from-primary to-primary-800', right }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-r ${gradient} rounded-3xl p-6 md:p-8 lg:p-12 relative overflow-hidden mb-6`}
    >
      <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-10 -left-6 w-32 h-32 rounded-full bg-white/5" />
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {icon && <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-white">{icon}</div>}
          <div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white font-display">{title}</h1>
            {subtitle && <p className="text-white/80 text-sm md:text-base lg:text-lg mt-1 md:mt-2">{subtitle}</p>}
          </div>
        </div>
        {right}
      </div>
    </motion.div>
  );
};

export default PageHeader;
