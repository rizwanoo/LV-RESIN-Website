import React, { useRef } from 'react';
import { Building2, Home, MapPin, Palette } from 'lucide-react';
import { CtaLink } from '../components/CtaLink';
import { ResilientImage } from '../components/ResilientImage';
import { useGsapReveal } from '../hooks/useGsapReveal';
import { AUTHENTIC_IMAGES, CONCEPT_IMAGES, type PageRoute } from '../data/lvResinData';

interface PaintingPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const PaintingPage: React.FC<PaintingPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'painting');

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* Page 3 Hero */}
      <section className="relative min-h-[68vh] flex items-end bg-[#17191D]">
        <div className="absolute inset-0 overflow-hidden">
          <ResilientImage
            src={CONCEPT_IMAGES.interiorPainting}
            alt="Modern Denver residential interior featuring crisp matte architectural wall painting and natural afternoon light"
            loading="eager"
            className="w-full h-full object-cover"
            fallbackTitle="LV RESIN Painting"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D11]/90 via-[#0B0D11]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11]/92 via-[#0B0D11]/40 to-[#0B0D11]/60" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-16 md:pb-20">
          <div className="max-w-4xl space-y-5">
            <p data-hero-stagger className="text-sm font-extrabold text-[#FFE08A]">
              Page 03 · Residential &amp; Commercial Painting · Denver, Colorado
            </p>
            <h1
              data-hero-stagger
              className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.96] text-[#FFFFFF] drop-shadow-[0_6px_26px_rgba(0,0,0,0.75)]"
            >
              Interior &amp; exterior painting with{' '}
              <span className="lv-text-gold-aqua">architectural precision.</span>
            </h1>
            <p data-hero-stagger className="text-base sm:text-lg font-medium text-[#F1F5F9] max-w-2xl">
              House painting, commercial interiors, and exterior finishes across Denver, Colorado —
              bringing the same eye for surface craftsmanship from our resin floors to your walls
              and facades.
            </p>
            <div data-hero-stagger className="pt-2">
              <CtaLink
                label="Request a Painting Quote"
                to="/work-contact"
                hash="project-enquiry"
                onNavigate={onNavigate}
                variant="gold"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interior Painting Section */}
      <section
        id="interior-painting"
        className="bg-[#F8F7F4] text-[#17191D] py-20 md:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-reveal className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#245DB2]">
                01 · Interior Painting · Denver Residential &amp; Commercial
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.0]">
                Give your interior a{' '}
                <span className="lv-text-cobalt-violet">new identity.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#46515D] leading-relaxed">
                Clean lines, balanced tonal palettes, and smooth interior wall finishes transform
                how a room holds daylight and frames custom flooring. LV RESIN handles full
                residential and commercial interior painting across the Denver metro area.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#D7DBE0]">
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-xl inline-flex items-center gap-2">
                    <Home className="w-5 h-5 text-[#245DB2]" aria-hidden="true" />
                    Residential Interiors
                  </h3>
                  <p className="text-sm text-[#46515D]">
                    Living areas, bedrooms, hallways, accent walls, and clean trim updates.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-xl inline-flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#245DB2]" aria-hidden="true" />
                    Commercial Interiors
                  </h3>
                  <p className="text-sm text-[#46515D]">
                    Retail boutiques, studios, and modern workspaces paired seamlessly with custom
                    floors.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-8">
                <CtaLink
                  label="Transform Your Space"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={onNavigate}
                  variant="cobalt"
                  size="lg"
                />
                <CtaLink
                  label="Give Your Home a New Look"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={onNavigate}
                  variant="dark"
                  size="md"
                />
              </div>
            </div>

            <div data-reveal className="lg:col-span-6 space-y-5">
              <div className="relative h-[420px] sm:h-[500px] rounded-3xl overflow-hidden bg-[#D7DBE0] shadow-xl">
                <ResilientImage
                  src={CONCEPT_IMAGES.interiorPainting}
                  alt="Design concept of a modern Denver home interior painted in crisp warm white and slate"
                  className="w-full h-full object-cover"
                  fallbackTitle="Interior Painting Concept"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/80 to-transparent p-6 text-[#F8F7F4]">
                  <p className="text-xs font-semibold text-[#D4B77D]">
                    Studio Architectural Concept · Denver Interior Finish
                  </p>
                </div>
              </div>

              {/* Real studio wall painting context from Luis's own studio */}
              <div className="grid grid-cols-12 gap-5 items-center rounded-2xl bg-[#D7DBE0]/45 p-5">
                <div className="col-span-4 h-28 rounded-xl overflow-hidden bg-[#17191D]">
                  <ResilientImage
                    src={AUTHENTIC_IMAGES.ownerStudioWall}
                    alt="Original LV RESIN studio showing two-tone slate and metallic grey painted walls alongside a custom floor"
                    className="w-full h-full object-cover object-top"
                    fallbackTitle="Studio Walls"
                  />
                </div>
                <div className="col-span-8 space-y-1">
                  <p className="text-xs font-semibold text-[#245DB2]">
                    Original LV RESIN Studio Photography
                  </p>
                  <p className="text-sm font-semibold text-[#17191D]">
                    Coordinated Painted Walls &amp; Custom Floors
                  </p>
                  <p className="text-xs text-[#46515D]">
                    Matching deep charcoal and grey architectural wall tones with poured resin
                    surfaces inside Luis&rsquo;s own workspace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exterior Painting Section on Titanium / Platinum Silver */}
      <section
        id="exterior-painting"
        className="bg-[#D7DBE0] text-[#17191D] py-20 md:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-reveal className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative h-[440px] sm:h-[520px] rounded-3xl overflow-hidden bg-[#17191D] shadow-2xl">
                <ResilientImage
                  src={CONCEPT_IMAGES.exteriorPainting}
                  alt="Design concept of a Denver contemporary home exterior finished in charcoal gray and pearl white architectural trim"
                  className="w-full h-full object-cover"
                  fallbackTitle="Exterior Painting Concept"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/85 to-transparent p-6 text-[#F8F7F4]">
                  <p className="text-xs font-semibold text-[#48B8C9]">
                    Studio Architectural Concept · Colorado Exterior Finish
                  </p>
                </div>
              </div>
            </div>

            <div data-reveal className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <p className="text-sm font-semibold text-[#BD7951]">
                02 · Exterior Painting · Residential &amp; Commercial Denver
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.0]">
                Make your exterior{' '}
                <span className="lv-text-emerald-gold">stand out.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#46515D] leading-relaxed">
                Colorado sun and shifting Front Range seasons demand crisp, cohesive exterior
                finishes. LV RESIN delivers residential house painting and commercial exterior
                painting across Denver with clean architectural contrast.
              </p>

              <div className="pt-4 border-t border-[#46515D]/25 space-y-3 text-sm text-[#46515D]">
                <p className="inline-flex items-center gap-2 font-semibold text-[#17191D]">
                  <Palette className="w-4 h-4 text-[#BD7951]" aria-hidden="true" />
                  Confirmed Denver Services
                </p>
                <p>
                  Residential exterior repaints · Commercial exterior facades · Trim, fascia &amp;
                  architectural surface refreshes.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-8">
                <CtaLink
                  label="Request a Painting Quote"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={onNavigate}
                  variant="copper"
                  size="lg"
                />
                <CtaLink
                  label="Transform Your Exterior"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={onNavigate}
                  variant="dark"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Denver Local Service Scope Clarity */}
      <section className="bg-[#17191D] text-[#F8F7F4] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#48B8C9] inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Service Area Transparency
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl">
                Painting &amp; garage coatings in Denver — custom resin floor art worldwide.
              </h2>
              <p className="text-sm sm:text-base text-[#B9C2CC] leading-relaxed max-w-2xl">
                Interior painting, exterior painting, and residential/commercial house painting are
                dedicated to Denver, Colorado and surrounding Front Range projects. International
                travel applies specifically to custom resin floor art commissions arranged in
                advance with Luis Villegas.
              </p>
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
        </div>
      </section>
    </div>
  );
};
