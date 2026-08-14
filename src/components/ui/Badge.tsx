import React from 'react';

type BadgeColor = 'primary' | 'secondary' | 'accent' | 'danger' | 'warning' | 'success' | 'neutral' | 'gradient';

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  className?: string;
  pulse?: boolean;
}

const colorMap: Record<BadgeColor, string> = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/15 text-amber-700',
  accent: 'bg-accent/10 text-accent',
  danger: 'bg-danger/10 text-danger',
  warning: 'bg-warning/15 text-amber-800',
  success: 'bg-success/10 text-success',
  neutral: 'bg-gray-100 text-gray-600',
  gradient: 'bg-gradient-to-r from-primary to-accent text-white',
};

export const Badge: React.FC<BadgeProps> = ({ children, color = 'primary', className = '', pulse }) => {
  return (
    <span className={`badge ${colorMap[color]} ${pulse ? 'animate-pulse-soft' : ''} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
