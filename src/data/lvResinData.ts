export type PageRoute = '/' | '/resin-flooring' | '/painting' | '/work-contact';

export interface ProjectMediaItem {
  id: string;
  title: string;
  category: 'Resin Floor Art' | 'Garage Coatings' | 'Painting Concepts';
  origin: 'Original LV RESIN Project' | 'Studio Architectural Concept';
  locationLabel: string;
  imageSrc: string;
  alt: string;
  caption: string;
  aspectClass: string;
  instagramPostUrl?: string;
}

export const BRAND_INFO = {
  brandName: 'LV RESIN',
  owner: 'Luis Villegas',
  role: 'Resin Floor Artist · Interior & Exterior Painting',
  phoneDisplay: '+1 719-507-5901',
  phoneHref: 'tel:+17195075901',
  email: 'lvresinn@gmail.com',
  emailHref: 'mailto:lvresinn@gmail.com',
  location: 'Denver, Colorado, USA',
  instagramUrl: 'https://www.instagram.com/lvresinn/',
  instagramHandle: '@lvresinn',
  facebookProfileUrl: 'https://www.facebook.com/profile.php?id=100086403504606',
  facebookPageUrl: 'https://www.facebook.com/112631328292401',
  tiktokUrl: 'https://www.tiktok.com/@lv.resin',
  tiktokHandle: '@lv.resin',
  confirmedServices: [
    'Resin Floor Art',
    'Garage Floor Coatings',
    'Interior Painting',
    'Exterior Painting',
  ] as const,
};

export const AUTHENTIC_IMAGES = {
  officialLogo: '/assets/images/lv-resin/original-logo/lv-resin-logo-transparent.png',
  officialLogoOriginal: '/assets/images/lv-resin/original-logo/lv-resin-official-logo.jpg',
  ownerStudioWall: '/assets/images/lv-resin/luis-villegas-portraits/luis-villegas-owner-2.jpg',
  ownerTeamFloor: '/assets/images/lv-resin/luis-villegas-portraits/luis-villegas-owner-1.jpg',
  glasshouseTeal: '/assets/images/lv-resin/artistic-resin-flooring/glasshouse-optical-teal-resin.jpg',
  area51EmeraldGold: '/assets/images/lv-resin/artistic-resin-flooring/area51-brighton-emerald-gold-resin.jpg',
  monochromeStudio: '/assets/images/lv-resin/metallic-resin-floors/monochrome-metallic-studio-floor.jpg',
  champagneGarage: '/assets/images/lv-resin/garage-floor-coatings/champagne-bronze-garage-floor.jpg',
  denverClass: '/assets/images/lv-resin/original-brand-identity/denver-epoxy-metallic-class.jpg',
};

export const CONCEPT_IMAGES = {
  heroAesthetic: '/src/assets/images/hero_aesthetic_resin_2027_1797587614967.jpg',
  heroCobaltGold: '/src/assets/images/hero_luxury_resin_floor_1797585355584.jpg',
  marbleLiving: '/src/assets/images/concept_marble_resin_living_1797585356712.jpg',
  garageShowcase: '/src/assets/images/concept_garage_metallic_showcase_1797585356795.jpg',
  interiorPainting: '/src/assets/images/concept_interior_painting_denver_1797585356905.jpg',
  exteriorPainting: '/src/assets/images/concept_exterior_painting_denver_1797585355441.jpg',
  oceanVioletCloseup: '/src/assets/images/concept_ocean_violet_resin_closeup_1797585356443.jpg',
};

export const PORTFOLIO_ITEMS: ProjectMediaItem[] = [
  {
    id: 'glasshouse-optical',
    title: 'Glasshouse Optical — Teal & Pearl Resin Pour',
    category: 'Resin Floor Art',
    origin: 'Original LV RESIN Project',
    locationLabel: 'Colorado · Commercial Eyewear Boutique',
    imageSrc: AUTHENTIC_IMAGES.glasshouseTeal,
    alt: 'Luis Villegas walking across a custom teal, pearl white, and slate marble-effect resin floor installed for Glasshouse Optical in Colorado',
    caption:
      'Custom designer teal, silver-grey, and pearl white metallic resin floor poured for Glasshouse Optical in Colorado, uniting mirror clarity with sweeping organic movement.',
    aspectClass: 'md:col-span-7 md:row-span-2',
    instagramPostUrl: 'https://www.instagram.com/p/DZGig-IlBOn/?img_index=5',
  },
  {
    id: 'area51-brighton',
    title: 'Area 51 Brighton — Emerald, Obsidian & Gold Resin',
    category: 'Resin Floor Art',
    origin: 'Original LV RESIN Project',
    locationLabel: 'Brighton, Colorado · Commercial Interior',
    imageSrc: AUTHENTIC_IMAGES.area51EmeraldGold,
    alt: 'Emerald green, deep charcoal black, and gold veined custom metallic resin floor installed by LV RESIN at Area 51 Brighton',
    caption:
      'Deep emerald, smoked obsidian, and champagne gold ribbons poured across a commercial storefront, stamped with the signature LV resin mark.',
    aspectClass: 'md:col-span-5 md:row-span-2',
    instagramPostUrl: 'https://www.instagram.com/p/DZDX1oVFHoO/?img_index=1',
  },
  {
    id: 'champagne-garage',
    title: 'Champagne & Copper Metallic Garage Coating',
    category: 'Garage Coatings',
    origin: 'Original LV RESIN Project',
    locationLabel: 'Colorado · Residential Garage',
    imageSrc: AUTHENTIC_IMAGES.champagneGarage,
    alt: 'Warm champagne gold, copper-bronze, and pearl cream swirled epoxy garage floor coating by LV RESIN',
    caption:
      'High-gloss champagne, warm copper, and pearl-white metallic garage coating designed to transform a residential garage bay into an architectural showcase.',
    aspectClass: 'md:col-span-5 md:row-span-1',
    instagramPostUrl: 'https://www.instagram.com/p/DdH4JmUFNKr/?img_index=3',
  },
  {
    id: 'monochrome-studio',
    title: 'Monochrome Liquid Silver Studio Corridor',
    category: 'Resin Floor Art',
    origin: 'Original LV RESIN Project',
    locationLabel: 'Colorado · Collaborative Resin Installation',
    imageSrc: AUTHENTIC_IMAGES.monochromeStudio,
    alt: 'Black, titanium silver, and pearl white metallic resin floor in a studio corridor featuring Luis Villegas and collaborating artists',
    caption:
      'High-contrast liquid charcoal and titanium silver swirl pouring created in collaboration across a commercial studio space.',
    aspectClass: 'md:col-span-7 md:row-span-1',
    instagramPostUrl: 'https://www.instagram.com/p/DPSUUutDG0o/?img_index=1',
  },
  {
    id: 'denver-class',
    title: 'Denver Hands-On Epoxy Metallic Masterclass',
    category: 'Resin Floor Art',
    origin: 'Original LV RESIN Project',
    locationLabel: 'Denver, Colorado · Artist Workshop',
    imageSrc: AUTHENTIC_IMAGES.denverClass,
    alt: 'Luis Villegas featured on the Denver Epoxy Metallic Class event poster with collaborating instructors',
    caption:
      'Three-day hands-on metallic epoxy workshop in Denver sharing real prep-to-pour artistry with builders and floor artists.',
    aspectClass: 'md:col-span-4 md:row-span-1',
    instagramPostUrl: 'https://www.instagram.com/p/DXzicdQk35P/',
  },
  {
    id: 'concept-marble',
    title: 'Colorado Residence — Marble-Effect Concept',
    category: 'Resin Floor Art',
    origin: 'Studio Architectural Concept',
    locationLabel: 'Design Concept · Residential Living',
    imageSrc: CONCEPT_IMAGES.marbleLiving,
    alt: 'Architectural design concept showing a seamless pearl white and charcoal veined marble resin floor in a modern Colorado mountain-view home',
    caption:
      'Studio architectural visualization pairing pearl-white and graphite-veined seamless resin flooring with panoramic Denver-front living spaces.',
    aspectClass: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'concept-garage',
    title: 'Graphite & Silver Three-Bay Garage Concept',
    category: 'Garage Coatings',
    origin: 'Studio Architectural Concept',
    locationLabel: 'Design Concept · Residential Garage',
    imageSrc: CONCEPT_IMAGES.garageShowcase,
    alt: 'Studio concept of a three-car luxury garage with dark graphite and silver metallic epoxy floor coating',
    caption:
      'Architectural concept illustrating dark titanium metallic garage coating paired with warm linear ceiling illumination.',
    aspectClass: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'concept-interior-paint',
    title: 'Modern Residence — Interior Painting Concept',
    category: 'Painting Concepts',
    origin: 'Studio Architectural Concept',
    locationLabel: 'Design Concept · Denver Interior',
    imageSrc: CONCEPT_IMAGES.interiorPainting,
    alt: 'Design concept of a freshly painted Denver residential living and dining area in warm alabaster and slate',
    caption:
      'Clean matte architectural interior walls, crisp millwork trim, and balanced natural light across a Denver residential space.',
    aspectClass: 'md:col-span-6 md:row-span-1',
  },
  {
    id: 'concept-exterior-paint',
    title: 'Contemporary Home — Exterior Painting Concept',
    category: 'Painting Concepts',
    origin: 'Studio Architectural Concept',
    locationLabel: 'Design Concept · Denver Exterior',
    imageSrc: CONCEPT_IMAGES.exteriorPainting,
    alt: 'Design concept of a contemporary Denver home exterior painted in deep charcoal and pearl white fascia',
    caption:
      'Weather-ready exterior surface finishing in charcoal, crisp pearl trim, and natural architectural framing for Front Range homes.',
    aspectClass: 'md:col-span-6 md:row-span-1',
  },
];

export const RESIN_FINISH_PALETTES = [
  {
    id: 'teal-pearl',
    name: 'Teal & Pearl Glacier',
    tag: 'Original LV RESIN Project · Glasshouse Optical',
    paletteColors: ['#48B8C9', '#F8F7F4', '#46515D', '#135D94'],
    description:
      'Signature aqua-teal currents floating across crisp pearl white and graphite depths for bold retail and gallery spaces.',
    imageSrc: AUTHENTIC_IMAGES.glasshouseTeal,
    alt: 'Teal and pearl white metallic resin floor at Glasshouse Optical by LV RESIN',
  },
  {
    id: 'emerald-gold',
    name: 'Emerald, Obsidian & Gold',
    tag: 'Original LV RESIN Project · Area 51 Brighton',
    paletteColors: ['#1C4B3B', '#17191D', '#D4B77D', '#BD7951'],
    description:
      'Rich forest-emerald movement layered with smoked charcoal and champagne gold veins for dramatic commercial presence.',
    imageSrc: AUTHENTIC_IMAGES.area51EmeraldGold,
    alt: 'Emerald green and gold metallic epoxy floor at Area 51 Brighton by LV RESIN',
  },
  {
    id: 'monochrome-silver',
    name: 'Liquid Silver & Charcoal',
    tag: 'Original LV RESIN Project · Denver Studio',
    paletteColors: ['#17191D', '#B9C2CC', '#F8F7F4', '#46515D'],
    description:
      'High-contrast liquid titanium and deep obsidian ripples creating a mirror-like contemporary architectural statement.',
    imageSrc: AUTHENTIC_IMAGES.monochromeStudio,
    alt: 'Monochrome silver and black metallic resin floor by LV RESIN',
  },
  {
    id: 'cobalt-champagne',
    name: 'Electric Cobalt & Champagne',
    tag: 'Studio Architectural Concept',
    paletteColors: ['#245DB2', '#135D94', '#D4B77D', '#B9C2CC'],
    description:
      'Deep oceanic cobalt infused with metallic champagne ribbons, formulated for wide-open architectural floor plans.',
    imageSrc: CONCEPT_IMAGES.heroCobaltGold,
    alt: 'Electric cobalt and champagne gold metallic resin gallery floor concept',
  },
  {
    id: 'ocean-violet',
    name: 'Deep Ocean & Violet Depth',
    tag: 'Studio Architectural Concept',
    paletteColors: ['#135D94', '#7658AD', '#48B8C9', '#D4B77D'],
    description:
      'Multi-layered dimensional pours combining ocean blue, aqua, and subtle violet metallic sheen under gallery lighting.',
    imageSrc: CONCEPT_IMAGES.oceanVioletCloseup,
    alt: 'Close-up of deep ocean blue, aqua, and violet metallic resin surface depth',
  },
];
