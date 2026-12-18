import React, { useRef } from 'react';
import { Globe, MapPin, Sparkles } from 'lucide-react';
import { CtaLink } from '../components/CtaLink';
import { ResilientImage } from '../components/ResilientImage';
import { useGsapReveal } from '../hooks/useGsapReveal';
import {
  AUTHENTIC_IMAGES,
  BRAND_INFO,
  CONCEPT_IMAGES,
  type PageRoute,
} from '../data/lvResinData';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'home');

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* 1. Full-Bleed Cinematic Hero extending behind the transparent navbar */}
      <section className="relative min-h-[94vh] flex items-end bg-[#0B0D11]">
        <div className="absolute inset-0 overflow-hidden">
          <ResilientImage
            src={CONCEPT_IMAGES.heroAesthetic}
            alt="Luxury twilight architectural interior featuring a seamless mirror-gloss black obsidian, deep emerald, and liquid champagne gold metallic resin floor"
            loading="eager"
            className="w-full h-full object-cover object-center"
            fallbackTitle="LV RESIN Hero"
          />
          {/* Rich directional scrim keeping metallic floor gleam visible while ensuring crisp bold font visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D11]/90 via-[#0B0D11]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11]/92 via-[#0B0D11]/20 to-[#0B0D11]/55" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-16 md:pb-24">
          <div className="max-w-4xl space-y-6">
            <p
              data-hero-stagger
              className="text-sm sm:text-base font-extrabold tracking-wide text-[#FFE08A] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            >
              LV RESIN · Luis Villegas · Denver, Colorado &amp; Worldwide Resin Commissions
            </p>
            <h1
              data-hero-stagger
              className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[5.25rem] leading-[0.96] tracking-tight text-[#FFFFFF] drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]"
            >
              Floors are not just surfaces.{' '}
              <span className="lv-text-gold-aqua">They&rsquo;re works of art.</span>
            </h1>
            <p
              data-hero-stagger
              className="text-base sm:text-lg md:text-xl font-medium text-[#F1F5F9] max-w-2xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
            >
              Custom artistic resin flooring, premium garage coatings, and professional interior
              and exterior painting. Based in Denver, creating exceptional spaces wherever the
              project takes us.
            </p>
            <div
              data-hero-stagger
              className="pt-3 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <CtaLink
                label="Create Your Dream Floor"
                to="/work-contact"
                hash="project-enquiry"
                onNavigate={onNavigate}
                variant="gold"
                size="lg"
              />
              <CtaLink
                label="Explore My Resin Art"
                to="/resin-flooring"
                hash="resin-art"
                onNavigate={onNavigate}
                variant="light"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Artist Introduction: Luis Villegas in Pearl White architectural canvas */}
      <section className="bg-[#F8F7F4] text-[#17191D] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-reveal className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <p className="text-sm font-semibold text-[#245DB2]">
                  01 · The Artist Behind LV RESIN
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.0] text-[#17191D]">
                  Turning ordinary floors into{' '}
                  <span className="lv-text-emerald-gold">living art.</span>
                </h2>
                <p className="text-base sm:text-lg text-[#46515D] leading-relaxed">
                  LV RESIN is led by resin floor artist and painting professional{' '}
                  <strong className="font-semibold text-[#17191D]">Luis Villegas</strong> in
                  Denver, Colorado. Every custom pour is hand-composed on site — blending metallic
                  pigments, marbled depth, and mirror clarity so no two floors ever look the same.
                </p>
                <p className="text-base text-[#46515D] leading-relaxed">
                  Alongside residential and commercial painting and garage floor coatings in Denver,
                  Luis travels internationally for selected bespoke resin floor art commissions.
                </p>
              </div>

              <div className="pt-6 border-t border-[#D7DBE0] flex flex-wrap items-center justify-between gap-6">
                <div className="text-sm text-[#46515D] space-x-3">
                  <span className="font-semibold text-[#17191D]">{BRAND_INFO.owner}</span>
                  <span aria-hidden="true">·</span>
                  <span>Resin Floor Artist</span>
                  <span aria-hidden="true">·</span>
                  <span>{BRAND_INFO.location}</span>
                </div>
                <CtaLink
                  label="Discover LV RESIN"
                  to="/work-contact"
                  hash="about-luis"
                  onNavigate={onNavigate}
                  variant="emerald"
                  size="md"
                />
              </div>
            </div>

            <div data-reveal className="lg:col-span-6">
              <div className="relative h-full min-h-[460px] lg:min-h-[580px] rounded-3xl overflow-hidden bg-[#17191D] shadow-2xl">
                <ResilientImage
                  src={AUTHENTIC_IMAGES.ownerStudioWall}
                  alt="Luis Villegas standing in his studio beside the original white LV resin script logo and a custom black-and-pearl swirl resin floor"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Luis Villegas — LV RESIN"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/85 via-[#17191D]/30 to-transparent p-6 sm:p-8 text-[#F8F7F4]">
                  <p className="text-xs font-semibold tracking-wider text-[#D4B77D]">
                    Original LV RESIN Portrait · Studio Floor
                  </p>
                  <p className="font-display font-bold text-xl mt-1">
                    Luis Villegas — Resin Floor Artist
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Authentic Resin Floor Art Showcase on Midnight Charcoal */}
      <section className="bg-[#17191D] text-[#F8F7F4] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm font-semibold text-[#48B8C9]">
                02 · Completed LV RESIN Installations
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.02]">
                Your vision. My resin art.{' '}
                <span className="lv-text-gold-aqua">One-of-a-kind floors.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <CtaLink
                label="Turn Your Floor Into a Work of Art"
                to="/resin-flooring"
                hash="resin-art"
                onNavigate={onNavigate}
                variant="gold"
                size="md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div data-reveal className="lg:col-span-7 group">
              <div className="relative h-[460px] sm:h-[580px] rounded-3xl overflow-hidden bg-[#46515D]/30 shadow-2xl">
                <ResilientImage
                  src={AUTHENTIC_IMAGES.glasshouseTeal}
                  alt="Teal, silver-grey, and pearl white metallic resin floor installed by LV RESIN for Glasshouse Optical in Colorado"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  fallbackTitle="Glasshouse Optical"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/90 via-[#17191D]/45 to-transparent p-6 sm:p-8">
                  <p className="text-xs font-semibold text-[#48B8C9]">
                    Original LV RESIN Project · Colorado Commercial
                  </p>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl mt-1">
                    Glasshouse Optical — Teal &amp; Pearl Metallic Pour
                  </h3>
                </div>
              </div>
            </div>

            <div data-reveal className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="relative h-[360px] sm:h-[410px] rounded-3xl overflow-hidden bg-[#46515D]/30 shadow-2xl group">
                <ResilientImage
                  src={AUTHENTIC_IMAGES.area51EmeraldGold}
                  alt="Emerald green, obsidian black, and gold veined custom resin floor at Area 51 Brighton by LV RESIN"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  fallbackTitle="Area 51 Brighton"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/90 via-[#17191D]/40 to-transparent p-6">
                  <p className="text-xs font-semibold text-[#D4B77D]">
                    Original LV RESIN Project · Brighton, CO
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl mt-1">
                    Area 51 Brighton — Emerald &amp; Gold
                  </h3>
                </div>
              </div>

              <div className="space-y-5 pt-2">
                <p className="text-base text-[#B9C2CC] leading-relaxed">
                  From residential showpieces to retail storefronts, every metallic, marble-effect,
                  and custom artistic floor is poured with creativity, craftsmanship, and obsessive
                  attention to detail.
                </p>
                <CtaLink
                  label="Create Something One-of-a-Kind"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={onNavigate}
                  variant="light"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Garage Floor Coatings on Platinum Silver canvas */}
      <section className="bg-[#D7DBE0] text-[#17191D] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div data-reveal className="lg:col-span-6 order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                <div className="sm:col-span-7 relative h-[400px] sm:h-[470px] rounded-2xl overflow-hidden bg-[#17191D] shadow-xl">
                  <ResilientImage
                    src={AUTHENTIC_IMAGES.champagneGarage}
                    alt="Warm champagne gold and copper-bronze metallic garage floor coating installed by Luis Villegas"
                    className="w-full h-full object-cover"
                    fallbackTitle="Garage Coating"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/85 to-transparent p-4 text-[#F8F7F4]">
                    <p className="text-xs font-semibold text-[#D4B77D]">
                      Original LV RESIN Garage Project
                    </p>
                  </div>
                </div>
                <div className="sm:col-span-5 relative h-[320px] sm:h-[470px] rounded-2xl overflow-hidden bg-[#17191D] shadow-xl">
                  <ResilientImage
                    src={CONCEPT_IMAGES.garageShowcase}
                    alt="Architectural concept of a three-car garage featuring dark graphite and titanium metallic resin flooring"
                    className="w-full h-full object-cover"
                    fallbackTitle="Garage Concept"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/85 to-transparent p-4 text-[#F8F7F4]">
                    <p className="text-xs font-semibold text-[#B9C2CC]">
                      Studio Architectural Concept
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div data-reveal className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <p className="text-sm font-semibold text-[#245DB2]">
                03 · Denver Garage Floor Coatings
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02]">
                Your garage deserves an{' '}
                <span className="lv-text-cobalt-violet">artistic upgrade.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#46515D] leading-relaxed">
                Leave bare dusty concrete behind. LV RESIN transforms residential and commercial
                garages across Denver with rich metallic pours and custom resin coatings built for
                visual impact and clean daily function.
              </p>
              <div className="pt-2 flex flex-wrap gap-8 items-center">
                <CtaLink
                  label="Transform Your Garage"
                  to="/resin-flooring"
                  hash="garage-coatings"
                  onNavigate={onNavigate}
                  variant="cobalt"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interior & Exterior Painting on Pearl White canvas */}
      <section className="bg-[#F8F7F4] text-[#17191D] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div data-reveal className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#BD7951]">
              04 · Residential &amp; Commercial Painting in Denver
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02]">
              Interior precision.{' '}
              <span className="lv-text-cobalt-violet">Exterior architectural presence.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#46515D] leading-relaxed">
              Every remarkable floor deserves walls, trim, and facades finished to match. LV RESIN
              delivers residential and commercial interior and exterior house painting across Denver,
              Colorado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <article data-reveal className="space-y-5 group">
              <div className="relative h-[360px] sm:h-[420px] rounded-3xl overflow-hidden bg-[#D7DBE0] shadow-lg">
                <ResilientImage
                  src={CONCEPT_IMAGES.interiorPainting}
                  alt="Architectural concept of a newly painted Denver home interior with matte alabaster walls and deep slate accent fireplace"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  fallbackTitle="Interior Painting"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/80 to-transparent p-5 text-[#F8F7F4]">
                  <p className="text-xs font-semibold text-[#D4B77D]">
                    Architectural Design Concept · Interior Painting
                  </p>
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl">
                Give your interior a new identity.
              </h3>
              <p className="text-base text-[#46515D]">
                Crisp wall finishes, modern color palettes, and clean residential and commercial
                interior transformations tailored to your architecture.
              </p>
              <CtaLink
                label="Upgrade Your Interior"
                to="/painting"
                hash="interior-painting"
                onNavigate={onNavigate}
                variant="cobalt"
              />
            </article>

            <article data-reveal className="space-y-5 group">
              <div className="relative h-[360px] sm:h-[420px] rounded-3xl overflow-hidden bg-[#D7DBE0] shadow-lg">
                <ResilientImage
                  src={CONCEPT_IMAGES.exteriorPainting}
                  alt="Architectural concept of a contemporary Denver home exterior painted in deep charcoal stucco with pearl white fascia trim"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  fallbackTitle="Exterior Painting"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/80 to-transparent p-5 text-[#F8F7F4]">
                  <p className="text-xs font-semibold text-[#48B8C9]">
                    Architectural Design Concept · Exterior Painting
                  </p>
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl">
                Make your exterior stand out.
              </h3>
              <p className="text-base text-[#46515D]">
                Residential and commercial exterior finishing designed to elevate curb appeal across
                Denver neighborhoods and Front Range commercial properties.
              </p>
              <CtaLink
                label="Transform Your Exterior"
                to="/painting"
                hash="exterior-painting"
                onNavigate={onNavigate}
                variant="copper"
              />
            </article>
          </div>
        </div>
      </section>

      {/* 6. Global Resin Artist & Denver Local Anchor */}
      <section className="bg-gradient-to-br from-[#0F5E48]/95 via-[#17191D] to-[#135D94] text-[#F8F7F4] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-reveal className="lg:col-span-6">
              <div className="relative h-[460px] sm:h-[560px] rounded-3xl overflow-hidden bg-[#17191D] shadow-2xl">
                <ResilientImage
                  src={AUTHENTIC_IMAGES.ownerTeamFloor}
                  alt="Luis Villegas standing at center in cobalt blue on a newly poured black, silver, and pearl swirl metallic resin floor"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Luis Villegas Global Artist"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/85 via-[#17191D]/30 to-transparent p-6">
                  <p className="text-xs font-semibold text-[#D4B77D]">
                    Original LV RESIN Photography · Luis Villegas (Center)
                  </p>
                </div>
              </div>
            </div>

            <div data-reveal className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[#48B8C9]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  Denver, Colorado
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-2">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  Worldwide Resin Travel
                </span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.0]">
                Based in Denver.{' '}
                <span className="lv-text-gold-aqua">Creating resin art around the world.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#D7DBE0] leading-relaxed">
                Whether your space is a residential garage in Denver or a flagship commercial floor
                out of state or abroad, Luis Villegas travels globally for selected custom resin
                floor art projects — subject to advance travel arrangements and studio schedule
                availability.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#46515D]/50 text-sm">
                <div className="space-y-1">
                  <p className="font-display font-bold text-lg text-[#F8F7F4] inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#D4B77D]" aria-hidden="true" />
                    Denver &amp; Front Range
                  </p>
                  <p className="text-[#B9C2CC]">
                    Resin floor art, garage coatings, and residential &amp; commercial painting.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-display font-bold text-lg text-[#F8F7F4] inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#48B8C9]" aria-hidden="true" />
                    International Projects
                  </p>
                  <p className="text-[#B9C2CC]">
                    Bespoke resin floor art installations scheduled by advance arrangement.
                  </p>
                </div>
              </div>
              <div className="pt-4">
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
        </div>
      </section>
    </div>
  );
};
