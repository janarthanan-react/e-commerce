import React, { useState } from 'react';

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  /** How the image should fill the container. Defaults to `contain` (full visibility). */
  fit?: 'contain' | 'cover';
}

/**
 * ProductImage
 * ------------
 * Smart <img> wrapper for product photos.
 * - Uses `loading="lazy"` to defer off-screen images.
 * - Shows a gray loading skeleton while the image loads.
 * - Falls back to /placeholder.svg (or custom fallback) if the image fails.
 * - `fit="contain"` (default) keeps the entire product visible (never crops).
 * - `fit="cover"` fills the container, cropping the image (banner/background style).
 */
export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  className = '',
  fallbackSrc = '/placeholder.svg',
  fit = 'contain',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const finalSrc = errored || !src ? fallbackSrc : src;

  return (
    <div className={`relative overflow-hidden bg-gray-100 ${className}`}>
      {/* Gray loading skeleton (visible until image loads) */}
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gray-200" aria-hidden="true" />
      )}

<img
        src={finalSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => {
          // Only trigger the fallback once so we don't loop infinitely.
          if (!errored) {
            setErrored(true);
            setLoaded(false);
          }
        }}
        className={`h-full w-full object-${fit} ${fit === 'contain' ? 'p-2' : ''} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

export default ProductImage;

