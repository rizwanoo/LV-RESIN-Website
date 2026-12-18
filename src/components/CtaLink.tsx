import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../data/lvResinData';

interface CtaLinkProps {
  label: string;
  to?: PageRoute;
  hash?: string;
  href?: string;
  variant?: 'gold' | 'cobalt' | 'emerald' | 'light' | 'dark' | 'copper';
  size?: 'md' | 'lg';
  onNavigate?: (path: PageRoute, hash?: string) => void;
  className?: string;
}

export const CtaLink: React.FC<CtaLinkProps> = ({
  label,
  to,
  hash,
  href,
  variant = 'gold',
  size = 'md',
  onNavigate,
  className = '',
}) => {
  const toneClasses: Record<NonNullable<CtaLinkProps['variant']>, string> = {
    gold: 'bg-gradient-to-r from-[#D4B77D] via-[#E6CA8F] to-[#BD7951] text-[#17191D] shadow-[0_10px_28px_rgba(212,183,125,0.3)] hover:brightness-105',
    cobalt:
      'bg-gradient-to-r from-[#245DB2] to-[#135D94] text-[#F8F7F4] shadow-[0_10px_28px_rgba(36,93,178,0.3)] hover:brightness-110',
    emerald:
      'bg-gradient-to-r from-[#0F5E48] to-[#1E7E61] text-[#F8F7F4] shadow-[0_10px_28px_rgba(15,94,72,0.32)] hover:brightness-110',
    light:
      'bg-[#F8F7F4]/15 backdrop-blur-md text-[#F8F7F4] ring-1 ring-[#F8F7F4]/40 hover:bg-[#F8F7F4] hover:text-[#17191D]',
    dark: 'bg-[#17191D] text-[#F8F7F4] shadow-lg hover:bg-[#245DB2]',
    copper:
      'bg-gradient-to-r from-[#BD7951] to-[#9B5B36] text-[#F8F7F4] shadow-[0_10px_24px_rgba(189,121,81,0.3)] hover:brightness-110',
  };

  const sizeClasses =
    size === 'lg'
      ? 'px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base'
      : 'px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm';

  const baseClass = `group inline-flex items-center justify-center gap-2.5 rounded-full font-display font-extrabold tracking-wide max-w-full text-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#245DB2] ${toneClasses[variant]} ${sizeClasses} ${className}`;

  if (href) {
    return (
      <a href={href} className={baseClass}>
        <span className="leading-snug">{label}</span>
        <ArrowRight
          className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (to && onNavigate) {
          onNavigate(to, hash);
        }
      }}
      className={`${baseClass} cursor-pointer border-0`}
    >
      <span className="leading-snug">{label}</span>
      <ArrowRight
        className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
};
