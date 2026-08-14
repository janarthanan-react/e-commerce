import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface RatingProps {
  value: number;
  count?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showCount?: boolean;
  className?: string;
}

const sizes = { xs: 'h-3 w-3', sm: 'h-3.5 w-3.5', md: 'h-4 w-4', lg: 'h-5 w-5' };

export const Rating: React.FC<RatingProps> = ({ value, count, size = 'sm', showCount, className = '' }) => {
  const rounded = Math.round(value * 2) / 2;
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((i) => {
          const full = rounded >= i;
          const half = !full && rounded === i - 0.5;
          return (
            <span key={i} className="relative">
              <Star className={`${sizes[size]} ${full ? 'text-warning fill-warning' : 'text-gray-300 fill-gray-200'}`} />
              {half && (
                <StarHalf className={`${sizes[size]} absolute inset-0 text-warning fill-warning`} />
              )}
            </span>
          );
        })}
      </div>
      {value > 0 && (
        <span className="text-xs font-semibold text-ink ml-0.5">{value.toFixed(1)}</span>
      )}
      {showCount && count !== undefined && (
        <span className="text-xs text-ink-light">({count})</span>
      )}
    </div>
  );
};

export default Rating;
