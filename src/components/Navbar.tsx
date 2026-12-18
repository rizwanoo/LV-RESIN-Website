import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { PageRoute } from '../data/lvResinData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resinDropdownOpen, setResinDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setResinDropdownOpen(false);
  }, [currentRoute]);

  const handleLink = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    setResinDropdownOpen(false);
    onNavigate(route, hash);
  };

  const navLinkBase =
    'text-sm xl:text-[15px] font-extrabold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 cursor-pointer bg-transparent border-0';
  const textTone = scrolled
    ? 'text-[#17191D]'
    : 'text-[#FFFFFF] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]';
  const hoverTone = scrolled ? 'hover:text-[#0F5E48]' : 'hover:text-[#FFE08A]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full max-w-full overflow-x-clip transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#D7DBE0] py-2'
          : 'bg-gradient-to-b from-[#0B0D11]/90 via-[#0B0D11]/55 to-transparent py-2.5 md:py-3.5'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-8 lg:px-12">
        {/* Zone 1: Oversized Transparent LV RESIN Logo */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          aria-label="LV RESIN Home"
          className="cursor-pointer bg-transparent border-0 p-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#245DB2]"
        >
          <BrandMark tone={scrolled ? 'dark' : 'light'} size="nav" />
        </button>

        {/* Zone 2: High-contrast bold navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-8"
        >
          <button
            type="button"
            onClick={() => handleLink('/')}
            className={`${navLinkBase} ${textTone} ${hoverTone} ${
              currentRoute === '/' ? (scrolled ? 'text-[#0F5E48]' : 'text-[#FFE08A]') : ''
            }`}
          >
            Home
          </button>

          <div
            className="relative"
            onMouseEnter={() => setResinDropdownOpen(true)}
            onMouseLeave={() => setResinDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleLink('/resin-flooring')}
              onFocus={() => setResinDropdownOpen(true)}
              aria-expanded={resinDropdownOpen}
              className={`${navLinkBase} inline-flex items-center gap-1 ${textTone} ${hoverTone} ${
                currentRoute === '/resin-flooring'
                  ? scrolled
                    ? 'text-[#0F5E48]'
                    : 'text-[#FFE08A]'
                  : ''
              }`}
            >
              <span>Resin Floor Art</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  resinDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {resinDropdownOpen && (
              <div className="absolute left-0 top-full pt-3 w-64">
                <div className="rounded-xl bg-[#F8F7F4] text-[#17191D] border border-[#D7DBE0] shadow-2xl py-2 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleLink('/resin-flooring', 'resin-art')}
                    className="w-full text-left px-5 py-3 text-sm font-bold hover:bg-[#0F5E48]/10 hover:text-[#0F5E48] transition-colors cursor-pointer bg-transparent border-0 block"
                  >
                    Artistic Resin Flooring
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLink('/resin-flooring', 'garage-coatings')}
                    className="w-full text-left px-5 py-3 text-sm font-bold hover:bg-[#0F5E48]/10 hover:text-[#0F5E48] transition-colors cursor-pointer bg-transparent border-0 block"
                  >
                    Garage Floor Coatings
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLink('/painting')}
            className={`${navLinkBase} ${textTone} ${hoverTone} ${
              currentRoute === '/painting'
                ? scrolled
                  ? 'text-[#0F5E48]'
                  : 'text-[#FFE08A]'
                : ''
            }`}
          >
            Painting
          </button>

          <button
            type="button"
            onClick={() => handleLink('/work-contact', 'portfolio')}
            className={`${navLinkBase} ${textTone} ${hoverTone} ${
              currentRoute === '/work-contact'
                ? scrolled
                  ? 'text-[#0F5E48]'
                  : 'text-[#FFE08A]'
                : ''
            }`}
          >
            My Work
          </button>

          <button
            type="button"
            onClick={() => handleLink('/work-contact', 'project-enquiry')}
            className={`${navLinkBase} ${textTone} ${hoverTone}`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Bold Rounded-Box CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('/work-contact', 'project-enquiry')}
            className={`group inline-flex items-center gap-2 rounded-full font-display font-extrabold tracking-wide whitespace-nowrap shrink-0 cursor-pointer border-0 transition-all duration-200 hover:-translate-y-0.5 ${
              scrolled
                ? 'bg-gradient-to-r from-[#0F5E48] to-[#1E7E61] text-[#F8F7F4] shadow-[0_6px_20px_rgba(15,94,72,0.3)]'
                : 'bg-gradient-to-r from-[#FFE08A] via-[#D4B77D] to-[#BD7951] text-[#17191D] shadow-[0_6px_22px_rgba(255,224,138,0.4)]'
            } px-3.5 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm`}
          >
            <span className="sm:hidden">Get Quote</span>
            <span className="hidden sm:inline">Get a Project Quote</span>
            <ArrowRight
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full cursor-pointer border-0 transition-colors ${
              scrolled
                ? 'bg-[#17191D]/10 text-[#17191D]'
                : 'bg-[#0B0D11]/70 text-[#FFFFFF] ring-1 ring-[#FFFFFF]/30'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#17191D] text-[#F8F7F4] border-t border-[#46515D]/50 px-5 py-6 space-y-2">
          <button
            type="button"
            onClick={() => handleLink('/')}
            className="w-full text-left py-3 text-lg font-display font-bold border-b border-[#46515D]/35 cursor-pointer bg-transparent border-0 text-[#F8F7F4]"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLink('/resin-flooring', 'resin-art')}
            className="w-full text-left py-3 text-lg font-display font-bold border-b border-[#46515D]/35 cursor-pointer bg-transparent border-0 text-[#F8F7F4]"
          >
            Resin Floor Art
          </button>
          <button
            type="button"
            onClick={() => handleLink('/resin-flooring', 'garage-coatings')}
            className="w-full text-left py-3 pl-4 text-base font-semibold border-b border-[#46515D]/35 cursor-pointer bg-transparent border-0 text-[#B9C2CC]"
          >
            Garage Floor Coatings
          </button>
          <button
            type="button"
            onClick={() => handleLink('/painting')}
            className="w-full text-left py-3 text-lg font-display font-bold border-b border-[#46515D]/35 cursor-pointer bg-transparent border-0 text-[#F8F7F4]"
          >
            Interior &amp; Exterior Painting
          </button>
          <button
            type="button"
            onClick={() => handleLink('/work-contact', 'portfolio')}
            className="w-full text-left py-3 text-lg font-display font-bold border-b border-[#46515D]/35 cursor-pointer bg-transparent border-0 text-[#F8F7F4]"
          >
            My Work &amp; About Luis
          </button>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => handleLink('/work-contact', 'project-enquiry')}
              className="w-full justify-center py-3.5 px-6 rounded-full font-display font-extrabold text-base text-[#17191D] bg-gradient-to-r from-[#FFE08A] via-[#D4B77D] to-[#BD7951] inline-flex items-center gap-2 cursor-pointer border-0"
            >
              <span>Get a Project Quote</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
