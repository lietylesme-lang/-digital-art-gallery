import { useEffect, useState } from 'react';
import { isValidImageUrl } from '../utils/storage';

interface ArtworkImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  onStatusChange?: (status: 'empty' | 'invalid' | 'loading' | 'loaded' | 'error') => void;
}

export function ArtworkImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
  onStatusChange,
}: ArtworkImageProps) {
  const trimmedSrc = src.trim();
  const valid = isValidImageUrl(trimmedSrc);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    if (!trimmedSrc) {
      onStatusChange?.('empty');
    } else if (!valid) {
      onStatusChange?.('invalid');
    } else {
      onStatusChange?.('loading');
    }
  }, [trimmedSrc, valid, onStatusChange]);

  if (!valid || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3EEE7] via-[#EFEAF2] to-[#F5E8EC] p-6 text-center ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 90"
          className="mb-3 h-16 w-20 text-[#6D597A]/50"
          fill="none"
        >
          <rect
            x="8"
            y="8"
            width="104"
            height="74"
            rx="6"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="40" cy="34" r="9" fill="#B56576" fillOpacity="0.45" />
          <path
            d="M18 70L46 43L66 60L81 48L102 70H18Z"
            fill="currentColor"
            fillOpacity="0.3"
          />
        </svg>
        <span className="max-w-[22ch] font-serif text-base font-medium text-[#4A3F52]">
          {title || 'Vista previa alternativa'}
        </span>
        <span className="mt-1 text-xs text-[#756A7B]">
          {!trimmedSrc
            ? 'Sin imagen asignada'
            : 'Imagen alternativa disponible'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => onStatusChange?.('loaded')}
      onError={() => {
        setHasError(true);
        onStatusChange?.('error');
      }}
      className={className}
    />
  );
}
