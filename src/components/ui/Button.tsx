import React from 'react';
import { motion } from 'framer-motion';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'gradient'
  | 'danger'
  | 'warning'
  | 'white'
  | 'success'
  | 'whatsapp';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  animate?: boolean;
  loading?: boolean;
}

const sizeMap: Record<ButtonSize, string> = {
  xs: 'px-3 py-1.5 text-xs rounded-lg',
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-5 py-3 text-sm rounded-lg',
  lg: 'px-6 py-3.5 text-base rounded-lg',
  xl: 'px-8 py-4 text-base rounded-lg',
  icon: 'p-2.5 rounded-lg',
};

const variantMap: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-600 shadow-glow',
  secondary: 'bg-secondary text-ink hover:bg-secondary-600 shadow-soft',
  outline: 'border-2 border-line bg-white text-ink hover:border-primary hover:text-primary hover:bg-primary-50',
  ghost: 'text-ink-light hover:bg-gray-100 hover:text-ink',
  gradient: 'bg-gradient-to-r from-primary to-accent text-white shadow-lift hover:shadow-glow',
  danger: 'bg-danger text-white hover:bg-red-600 shadow-soft',
  warning: 'bg-warning text-ink hover:bg-amber-500 shadow-soft',
  white: 'bg-white text-ink hover:bg-gray-50 border border-line shadow-soft',
  success: 'bg-success text-white hover:bg-green-600 shadow-glow',
whatsapp: 'bg-success text-white hover:bg-green-600 shadow-soft',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth,
  icon,
  animate = true,
  loading,
  className = '',
  children,
  ...props
}) => {
  return (
    <motion.button
      whileHover={animate ? { scale: 1.04, y: -2 } : undefined}
      whileTap={animate ? { scale: 0.92 } : undefined}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={`relative shine-sweep inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 ease-out-expo disabled:opacity-50 disabled:pointer-events-none ${sizeMap[size]} ${variantMap[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...(props as any)}
    >
      {loading && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      )}
      {icon}
      {children}
    </motion.button>
  );
};

export default Button;
