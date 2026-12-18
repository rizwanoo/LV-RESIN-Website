import React, { useState } from 'react';
import { AUTHENTIC_IMAGES } from '../data/lvResinData';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  size?: 'nav' | 'footer';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ tone = 'light', size = 'nav' }) => {
  const [failed, setFailed] = useState(false);

  const imgSize =
    size === 'footer'
      ? 'h-24 sm:h-28 md:h-32 w-auto'
      : 'h-14 sm:h-16 md:h-20 w-auto';

  const contrastShadow =
    tone === 'light'
      ? 'drop-shadow-[0_0_14px_rgba(255,255,255,0.78)] drop-shadow-[0_3px_10px_rgba(212,183,125,0.55)]'
      : 'drop-shadow-[0_4px_12px_rgba(23,25,29,0.2)]';

  return (
    <span className="inline-flex items-center shrink-0 select-none">
      {failed ? (
        <span
          className={`font-display font-extrabold tracking-tight ${
            size === 'footer' ? 'text-4xl' : 'text-2xl sm:text-3xl'
          } ${tone === 'light' ? 'text-[#FFE08A]' : 'text-[#0F5E48]'}`}
        >
          LV RESIN
        </span>
      ) : (
        <img
          src={AUTHENTIC_IMAGES.officialLogo}
          alt="LV RESIN Official Brand Logo"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`${imgSize} object-contain transition-transform duration-200 hover:scale-[1.04] ${contrastShadow}`}
        />
      )}
      <span className="sr-only">LV RESIN</span>
    </span>
  );
};
