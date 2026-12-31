import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  objectPosition?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  objectPosition = 'center',
}) => {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#0F294A] px-6 py-8 text-center text-[#FAF9F6] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center border border-[#C6A048]/60 text-[#E5C672]">
          <Building2 className="h-5 w-5" />
        </div>
        <p className="font-serif text-base font-medium leading-snug text-[#FAF9F6]">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#CBD5E1]">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      style={{ objectPosition }}
      className={className}
      loading="lazy"
    />
  );
};
