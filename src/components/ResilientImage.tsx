import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  srcSet,
  sizes,
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  className = '',
  fallbackTitle = 'Tasmanium Studio Visual',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0D0D0F] border border-white/10 p-8 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-neutral-500"
        >
          <rect x="3" y="3" width="30" height="30" stroke="currentColor" strokeWidth="1.25" />
          <line x1="3" y1="26" x2="14" y2="15" stroke="currentColor" strokeWidth="1.25" />
          <line x1="14" y1="15" x2="22" y2="23" stroke="currentColor" strokeWidth="1.25" />
          <line x1="22" y1="23" x2="33" y2="12" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="text-xs font-medium text-neutral-400 tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`grayscale contrast-105 ${className}`}
    />
  );
}
