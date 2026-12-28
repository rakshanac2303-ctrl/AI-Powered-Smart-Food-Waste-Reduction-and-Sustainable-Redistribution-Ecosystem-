import React, { useState, useEffect } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { assetUrl } from '../data/images';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackSrc?: string;
  aspectClass?: string;
  objectPosition?: string;
  eager?: boolean;
}

const FALLBACK_POOL = [
  assetUrl('images/hero-food.jpg'),
  assetUrl('images/veg-meals.jpg'),
];

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackSrc,
  aspectClass = 'aspect-[16/10]',
  objectPosition = 'object-center',
  eager = false,
}) => {
  const resolvedSrc = assetUrl(src);
  const resolvedFallback = fallbackSrc ? assetUrl(fallbackSrc) : undefined;
  const [currentSrc, setCurrentSrc] = useState(resolvedSrc);
  const [loaded, setLoaded] = useState(false);
  const [errorStage, setErrorStage] = useState(0);

  useEffect(() => {
    setCurrentSrc(resolvedSrc);
    setLoaded(false);
    setErrorStage(0);
  }, [resolvedSrc]);

  const handleError = () => {
    if (errorStage === 0 && resolvedFallback && resolvedFallback !== currentSrc) {
      setCurrentSrc(resolvedFallback);
      setErrorStage(1);
    } else if (errorStage < 2) {
      setCurrentSrc(FALLBACK_POOL[0]);
      setErrorStage(2);
    } else if (errorStage < 3) {
      setCurrentSrc(FALLBACK_POOL[1]);
      setErrorStage(3);
    } else {
      setErrorStage(4);
      setLoaded(true);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-emerald-50/70 ${aspectClass} ${containerClassName}`}>
      {!loaded && errorStage < 4 && (
        <div className="absolute inset-0 shimmer-bg flex items-center justify-center">
          <div className="h-7 w-7 rounded-full border-2 border-emerald-200 border-t-emerald-500 animate-spin" />
        </div>
      )}

      {errorStage >= 4 ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 text-emerald-700 p-4 text-center">
          <div className="h-12 w-12 rounded-2xl bg-white/90 shadow-sm flex items-center justify-center mb-2">
            <UtensilsCrossed className="h-6 w-6 text-emerald-600" />
          </div>
          <span className="text-xs font-medium text-emerald-800/80 line-clamp-2">{alt}</span>
        </div>
      ) : (
        <img
          src={currentSrc}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`h-full w-full object-cover ${objectPosition} transition-all duration-500 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
          } ${className}`}
        />
      )}
    </div>
  );
};
