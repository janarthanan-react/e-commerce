import React from 'react';
import { formatINR } from '@/utils/formatters';

interface PriceProps {
  mrp?: number;
  price: number;
  size?: 'sm' | 'md' | 'lg';
  showDiscount?: boolean;
  className?: string;
}

const textSize = { sm: 'text-base', md: 'text-lg', lg: 'text-2xl' };
const strikeSize = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' };

export const Price: React.FC<PriceProps> = ({ mrp, price, size = 'md', showDiscount, className = '' }) => {
  const discount = mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className={`font-extrabold text-ink ${textSize[size]}`}>{formatINR(price)}</span>
      {mrp && mrp > price && (
        <span className={`line-through text-ink-light ${strikeSize[size]}`}>{formatINR(mrp)}</span>
      )}
{showDiscount && discount > 0 && (
        <span className={`font-bold ${size === 'sm' ? 'text-xs' : 'text-sm'}`} style={{ color: '#16A34A' }}>
          {discount}% OFF
        </span>
      )}
    </div>
  );
};

export default Price;
