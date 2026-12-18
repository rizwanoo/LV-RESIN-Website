import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'LV RESIN',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17191D] via-[#135D94]/60 to-[#46515D] p-6 text-center text-[#F8F7F4] ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-lg font-extrabold tracking-wider text-[#D4B77D]">
          LV RESIN
        </span>
        <span className="mt-1 text-xs text-[#D7DBE0]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
