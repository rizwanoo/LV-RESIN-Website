import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CtaLink } from './CtaLink';
import { BRAND_INFO, type PageRoute } from '../data/lvResinData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#17191D] text-[#F8F7F4] border-t border-[#46515D]/40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 md:py-20">
        {/* Closing high-conversion banner inside footer */}
        <div className="pb-14 mb-14 border-b border-[#46515D]/45 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold tracking-wider text-[#D4B77D] mb-3">
              Denver, Colorado · Worldwide Resin Commissions
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.04] text-[#F8F7F4]">
              Ready to bring <span className="lv-text-gold-aqua">LV RESIN</span> to your next floor
              or surface?
            </h2>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <CtaLink
              label="Book Your Project With Luis"
              to="/work-contact"
              hash="project-enquiry"
              onNavigate={onNavigate}
              variant="gold"
              size="lg"
            />
          </div>
        </div>

        {/* Brand, Navigation, Contact & Social Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              aria-label="LV RESIN Home"
              className="cursor-pointer bg-transparent border-0 p-0 text-left"
            >
              <BrandMark tone="light" size="footer" />
            </button>
            <p className="text-sm text-[#B9C2CC] leading-relaxed max-w-sm">
              Artistic resin flooring, garage floor coatings, and residential &amp; commercial
              interior and exterior painting led by {BRAND_INFO.owner} in Denver, Colorado —
              travelling globally for selected resin floor art commissions.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-lg text-[#F8F7F4]">Studio Pages</h3>
            <ul className="space-y-2.5 text-sm text-[#B9C2CC]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="hover:text-[#D4B77D] transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Home · LV RESIN Brand
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/resin-flooring', 'resin-art')}
                  className="hover:text-[#D4B77D] transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Artistic Resin Flooring
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/resin-flooring', 'garage-coatings')}
                  className="hover:text-[#D4B77D] transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Garage Floor Coatings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/painting')}
                  className="hover:text-[#D4B77D] transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Interior &amp; Exterior Painting
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/work-contact', 'portfolio')}
                  className="hover:text-[#D4B77D] transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  My Work &amp; About Luis
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-lg text-[#F8F7F4]">Direct Contact</h3>
            <ul className="space-y-3 text-sm text-[#B9C2CC]">
              <li>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#D4B77D] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4B77D] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#D4B77D] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D4B77D] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#48B8C9] shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#48B8C9] shrink-0" aria-hidden="true" />
                <span>Global Resin Travel (By Arrangement)</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-lg text-[#F8F7F4]">Official Socials</h3>
            <ul className="space-y-2.5 text-sm text-[#B9C2CC]">
              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4B77D] transition-colors"
                >
                  Instagram ({BRAND_INFO.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4B77D] transition-colors"
                >
                  Facebook Page (LV RESIN)
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.facebookProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4B77D] transition-colors"
                >
                  Facebook Profile (Luis)
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4B77D] transition-colors"
                >
                  TikTok ({BRAND_INFO.tiktokHandle})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#46515D]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9C2CC]">
          <p>© {new Date().getFullYear()} LV RESIN — Luis Villegas. Denver, Colorado.</p>
          <p>Artistic Resin Flooring · Garage Floor Coatings · Interior &amp; Exterior Painting</p>
        </div>
      </div>
    </footer>
  );
};
