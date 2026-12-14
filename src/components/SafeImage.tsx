import {useState} from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({src, alt, className = '', fallbackLabel}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F6F4F0] p-6 text-center ${className}`}
      >
        <svg
          className="mb-3 h-10 w-10 text-[#8A8177]"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <rect x="6" y="10" width="36" height="28" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="15" width="26" height="18" stroke="currentColor" strokeWidth="1" />
          <path d="M18 24L24 19L30 24L24 29Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-serif text-base font-medium text-[#1A1918]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
