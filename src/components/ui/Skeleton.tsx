import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rect';
  width?: string | number;
  height?: string | number;
  count?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'rect', width, height, count = 1 }) => {
  const base = `${variant === 'circular' ? 'rounded-full' : variant === 'text' ? 'rounded-md' : 'rounded-xl'} shimmer`;
  const style = { width, height };
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`${base} ${className}`} style={style} />
      ))}
    </>
  );
};

export const ProductCardSkeleton: React.FC = () => (
  <div className="card p-4 animate-pulse">
    <Skeleton className="aspect-square w-full bg-slate-200 dark:bg-slate-700" />
    <Skeleton className="mt-3 h-4 w-3/4 bg-slate-200 dark:bg-slate-700" variant="text" />
    <Skeleton className="mt-2 h-3 w-1/2 bg-slate-200 dark:bg-slate-700" variant="text" />
    <div className="mt-3 flex gap-2">
      <Skeleton className="h-6 w-16 bg-slate-200 dark:bg-slate-700" />
      <Skeleton className="h-6 w-10 bg-slate-200 dark:bg-slate-700" />
    </div>
    <Skeleton className="mt-3 h-10 w-full bg-slate-200 dark:bg-slate-700" />
  </div>
);

export const ProductGridSkeleton: React.FC<{ count?: number }> = ({ count = 8 }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

export const BannerSkeleton: React.FC = () => (
  <div className="container-x mt-4 space-y-4">
    <div className="rounded-3xl bg-slate-200 dark:bg-slate-700 h-40 md:h-48 animate-pulse" />
    <div className="rounded-3xl bg-slate-200 dark:bg-slate-700 h-40 md:h-48 animate-pulse" />
  </div>
);

export const CategoryGridSkeleton: React.FC = () => (
  <div className="container-x mt-8">
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div key={idx} className="h-28 rounded-3xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
      ))}
    </div>
  </div>
);

export default Skeleton;
