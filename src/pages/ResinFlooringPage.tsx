import React, { useRef, useState } from 'react';
import { CtaLink } from '../components/CtaLink';
import { ResilientImage } from '../components/ResilientImage';
import { useGsapReveal } from '../hooks/useGsapReveal';
import {
  AUTHENTIC_IMAGES,
  CONCEPT_IMAGES,
  RESIN_FINISH_PALETTES,
  type PageRoute,
} from '../data/lvResinData';

interface ResinFlooringPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const ResinFlooringPage: React.FC<ResinFlooringPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'resin-flooring');

  const [selectedPaletteId, setSelectedPaletteId] = useState(RESIN_FINISH_PALETTES[0].id);
  const activePalette =
    RESIN_FINISH_PALETTES.find((p) => p.id === selectedPaletteId) ?? RESIN_FINISH_PALETTES[0];

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* Page 2 Hero */}
      <section className="relative min-h-[72vh] flex items-end bg-[#17191D]">
        <div className="absolute inset-0 overflow-hidden">
          <ResilientImage
            src={CONCEPT_IMAGES.oceanVioletCloseup}
            alt="Macro depth of custom liquid metallic resin in ocean blue, aqua, and champagne metallic tones"
            loading="eager"
            className="w-full h-full object-cover"
            fallbackTitle="Resin Floor Art"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D11]/90 via-[#0B0D11]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11]/92 via-[#0B0D11]/35 to-[#0B0D11]/60" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-16 md:pb-20">
          <div className="max-w-4xl space-y-5">
            <p data-hero-stagger className="text-sm font-extrabold text-[#5EEAD4]">
              Page 02 · Artistic Resin Flooring &amp; Garage Coatings
            </p>
            <h1
              data-hero-stagger
              className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.96] text-[#FFFFFF] drop-shadow-[0_6px_26px_rgba(0,0,0,0.75)]"
            >
              Custom metallic resin &amp;{' '}
              <span className="lv-text-gold-aqua">high-gloss garage transformations.</span>
            </h1>
            <p data-hero-stagger className="text-base sm:text-lg font-medium text-[#F1F5F9] max-w-2xl">
              From hand-poured commercial showroom floors to mirror-smooth residential living
              spaces and garages, explore genuine LV RESIN pours and studio finish palettes.
            </p>
            <div data-hero-stagger className="pt-2 flex flex-wrap gap-8">
              <CtaLink
                label="Bring Your Resin Floor Vision to Life"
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

      {/* Section 1: Resin Floor Art Interactive Finish Explorer */}
      <section id="resin-art" className="bg-[#F8F7F4] text-[#17191D] py-20 md:py-28 scroll-mt-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-sm font-semibold text-[#245DB2]">
                Resin Floor Art · Custom Surface Compositions
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02]">
                Metallic swirls, marble veins, and{' '}
                <span className="lv-text-cobalt-violet">mirror-depth reflections.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 text-sm text-[#46515D]">
              Select a finish direction below to inspect genuine LV RESIN installations alongside
              architectural color compositions.
            </div>
          </div>

          {/* Interactive Finish Palette Switcher */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-[#D7DBE0]/65 rounded-2xl w-fit max-w-full">
            {RESIN_FINISH_PALETTES.map((palette) => {
              const active = palette.id === activePalette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => setSelectedPaletteId(palette.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer border-0 ${
                    active
                      ? 'bg-[#0F5E48] text-[#F8F7F4] shadow-sm'
                      : 'bg-transparent text-[#46515D] hover:text-[#17191D]'
                  }`}
                >
                  {palette.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 relative h-[430px] sm:h-[540px] rounded-3xl overflow-hidden bg-[#17191D] shadow-2xl">
              <ResilientImage
                src={activePalette.imageSrc}
                alt={activePalette.alt}
                className="w-full h-full object-cover"
                fallbackTitle={activePalette.name}
              />
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl bg-[#D7DBE0]/40 p-8 sm:p-10 border border-[#B9C2CC]/40">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-wider text-[#245DB2]">
                  {activePalette.tag}
                </p>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#17191D]">
                  {activePalette.name}
                </h3>
                <p className="text-base text-[#46515D] leading-relaxed">
                  {activePalette.description}
                </p>

                <div className="pt-4 space-y-2">
                  <p className="text-xs font-semibold text-[#46515D]">Pigment Composition</p>
                  <div className="flex items-center gap-3">
                    {activePalette.paletteColors.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="w-9 h-9 rounded-md border border-[#17191D]/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <CtaLink
                  label="Ready for a Custom Resin Floor?"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={onNavigate}
                  variant="cobalt"
                  size="md"
                />
              </div>
            </div>
          </div>

          {/* Editorial grid of genuine completed resin projects + living room concept */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div data-reveal className="lg:col-span-7 space-y-4">
              <div className="relative h-[400px] sm:h-[480px] overflow-hidden bg-[#17191D]">
                <ResilientImage
                  src={AUTHENTIC_IMAGES.monochromeStudio}
                  alt="Monochrome black, silver, and pearl white metallic epoxy studio floor installed by Luis Villegas and fellow resin artists"
                  className="w-full h-full object-cover"
                  fallbackTitle="Monochrome Studio Floor"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#46515D]">
                <span className="font-semibold text-[#17191D]">
                  Original LV RESIN Project · Liquid Silver &amp; Obsidian Corridor
                </span>
                <span>Collaborative Pour · Commercial Studio</span>
              </div>
            </div>

            <div data-reveal className="lg:col-span-5 space-y-4">
              <div className="relative h-[400px] sm:h-[480px] overflow-hidden bg-[#17191D]">
                <ResilientImage
                  src={CONCEPT_IMAGES.marbleLiving}
                  alt="Architectural concept of a residential living room with pearl white and charcoal marble-effect resin flooring"
                  className="w-full h-full object-cover"
                  fallbackTitle="Marble Living Concept"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#46515D]">
                <span className="font-semibold text-[#17191D]">
                  Studio Architectural Concept · Pearl Marble Residential
                </span>
                <span>Residential Living Visualization</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Garage Floor Coatings on Midnight Charcoal */}
      <section
        id="garage-coatings"
        className="bg-[#17191D] text-[#F8F7F4] py-20 md:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm font-semibold text-[#D4B77D]">
                Garage Floor Coatings · Residential &amp; Commercial Denver
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.02]">
                Your garage deserves an{' '}
                <span className="lv-text-gold-aqua">artistic upgrade.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <CtaLink
                label="Request Your Custom Floor Quote"
                to="/work-contact"
                hash="project-enquiry"
                onNavigate={onNavigate}
                variant="gold"
                size="md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div data-reveal className="lg:col-span-6 space-y-4">
              <div className="relative h-[440px] sm:h-[520px] rounded-3xl overflow-hidden bg-[#46515D]/30 shadow-2xl">
                <ResilientImage
                  src={AUTHENTIC_IMAGES.champagneGarage}
                  alt="Genuine LV RESIN residential garage coating in warm champagne gold, copper-bronze, and pearl white swirl"
                  className="w-full h-full object-cover"
                  fallbackTitle="LV RESIN Garage Floor"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/90 via-[#17191D]/40 to-transparent p-6">
                  <p className="text-xs font-semibold text-[#D4B77D]">
                    Original LV RESIN Project · Instagram Showcase
                  </p>
                  <h3 className="font-display font-bold text-2xl mt-1">
                    Champagne &amp; Copper Metallic Garage Bay
                  </h3>
                </div>
              </div>
              <p className="text-sm text-[#B9C2CC] leading-relaxed">
                Real LV RESIN garage installation poured in layered warm champagne, copper, and
                pearl cream tones for a seamless showroom look right inside the home.
              </p>
            </div>

            <div data-reveal className="lg:col-span-6 space-y-4 flex flex-col justify-between">
              <div className="relative h-[380px] sm:h-[420px] rounded-3xl overflow-hidden bg-[#46515D]/30 shadow-2xl">
                <ResilientImage
                  src={CONCEPT_IMAGES.garageShowcase}
                  alt="Architectural concept of a multi-bay garage with graphite and titanium metallic resin floor coating"
                  className="w-full h-full object-cover"
                  fallbackTitle="Three-Bay Garage Concept"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191D]/90 via-[#17191D]/40 to-transparent p-6">
                  <p className="text-xs font-semibold text-[#48B8C9]">
                    Studio Architectural Concept · Multi-Bay Garage
                  </p>
                  <h3 className="font-display font-bold text-2xl mt-1">
                    Graphite &amp; Titanium Metallic Concept
                  </h3>
                </div>
              </div>

              <div className="pt-4 space-y-5 border-t border-[#46515D]/50">
                <p className="text-base text-[#D7DBE0] leading-relaxed">
                  Serving homeowners and commercial garages across Denver, Colorado with custom
                  epoxy and metallic resin garage floor coatings tailored to your space.
                </p>
                <div className="flex flex-wrap gap-8">
                  <CtaLink
                    label="Transform Your Garage"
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
        </div>
      </section>
    </div>
  );
};
