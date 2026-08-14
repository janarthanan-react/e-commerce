import React from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChipProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
  color?: 'default' | 'primary' | 'accent';
}

const colors = {
  default: 'border-line text-ink-light hover:border-primary hover:text-primary hover:bg-primary-50',
  primary: 'border-primary/40 bg-primary/10 text-primary',
  accent: 'border-accent/40 bg-accent/10 text-accent',
};

export const Chip: React.FC<ChipProps> = ({ children, active, onClick, onRemove, className = '', color = 'default' }) => {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`chip ${colors[color]} ${onRemove ? 'pr-2' : ''} ${active ? colors.primary : ''} ${className}`}
    >
      {children}
      {onRemove && (
        <X
          className="h-3.5 w-3.5 hover:text-danger"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        />
      )}
    </motion.span>
  );
};

export default Chip;
