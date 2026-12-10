'use client';

import React, { useState } from 'react';
import { Scale } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'E. Mukabane & Associates',
  fallbackSubtitle = 'Nairobi Legal Chambers',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-oxford-midnight text-champagne-light p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scale className="w-8 h-8 text-burnished-gold mb-3" />
        <p className="font-serif text-lg font-semibold text-white">{fallbackTitle}</p>
        <p className="text-xs text-slate-300 mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
