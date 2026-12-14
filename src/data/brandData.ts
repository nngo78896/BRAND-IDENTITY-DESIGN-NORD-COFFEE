export interface BrandColor {
  id: string;
  name: string;
  role: string;
  hex: string;
  rgb: string;
  cmyk: string;
  pantone: string;
  usage: string;
  proportion: number;
  textColor: string;
}

export interface CoffeeOrigin {
  id: string;
  name: string;
  region: string;
  country: string;
  altitude: string;
  process: string;
  varietal: string;
  roastLevel: 'Light Nordic' | 'Light-Medium' | 'Medium Omni';
  roastScore: number; // 1 to 5
  notes: string[];
  batchCode: string;
  weight: string;
  bagTheme: 'forest' | 'brown' | 'sand';
  harvest: string;
}

export interface MoodboardItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  imageSrc: string;
  aspect: 'wide' | 'square' | 'tall';
  specs: string;
}

export const BRAND_PHOTOS = {
  morningRitual: '/src/assets/images/nord_moodboard_morning_1797223336377.jpg',
  beansMacro: '/src/assets/images/nord_coffee_beans_macro_1797223338112.jpg',
  cafeLifestyle: '/src/assets/images/nord_digital_lifestyle_1797223339518.jpg',
  realPackagingHero: '/src/assets/images/nord_real_packaging_hero_1797224985408.jpg',
  realCoffeeBag: '/src/assets/images/nord_real_coffee_bag_1797224986024.jpg',
  realTakeawayCup: '/src/assets/images/nord_real_takeaway_cup_1797224986493.jpg',
  realPaperBag: '/src/assets/images/nord_real_paper_bag_1797224986949.jpg',
  realBusinessCards: '/src/assets/images/nord_real_business_cards_1797224987410.jpg',
  realStationerySuite: '/src/assets/images/nord_real_stationery_suite_1797224987114.jpg',
} as const;

export const BRAND_COLORS: BrandColor[] = [
  {
    id: 'forest',
    name: 'Deep Forest Green',
    role: 'Primary Brand Anchor & Focal Accent',
    hex: '#1C3128',
    rgb: '28, 49, 40',
    cmyk: '82 / 48 / 72 / 56',
    pantone: 'PMS 5535 C',
    usage: 'Primary logotype, flagship packaging pouches, primary actions, retail signage.',
    proportion: 25,
    textColor: '#F5F0E8',
  },
  {
    id: 'cream',
    name: 'Warm Cream',
    role: 'Dominant Paper Canvas',
    hex: '#F5F0E8',
    rgb: '245, 240, 232',
    cmyk: '3 / 4 / 8 / 0',
    pantone: 'PMS Warm Gray 1 U',
    usage: '60% editorial background, cotton stationery, uncoated takeaway cups, breathing room.',
    proportion: 45,
    textColor: '#181512',
  },
  {
    id: 'brown',
    name: 'Coffee Brown',
    role: 'Roast Depth & Tactile Contrast',
    hex: '#4A3222',
    rgb: '74, 50, 34',
    cmyk: '42 / 62 / 74 / 52',
    pantone: 'PMS 412 C',
    usage: 'Roast-level indicators, tasting note accents, kraft ink, dark editorial surfaces.',
    proportion: 15,
    textColor: '#F5F0E8',
  },
  {
    id: 'sand',
    name: 'Muted Sand',
    role: 'Structural Surface & Natural Kraft',
    hex: '#C9B9A3',
    rgb: '201, 185, 163',
    cmyk: '20 / 24 / 35 / 2',
    pantone: 'PMS 7528 U',
    usage: 'Paper carrier bags, secondary surfaces, hairline dividers, thank-you enclosures.',
    proportion: 15,
    textColor: '#181512',
  },
];

export const STRATEGY_PILLARS = [
  {
    index: '01',
    title: 'Scandinavian Restraint',
    summary:
      'Stripping away noisy specialty-coffee clichés in favor of calm proportions, honest uncoated papers, and generous negative space.',
    detail: 'Architectural clarity · Uncoated tactile materiality',
  },
  {
    index: '02',
    title: 'Mindful Morning Ritual',
    summary:
      'Reframing daily caffeine into a deliberate 12-minute morning pause built around aroma, warmth, and unhurried presence.',
    detail: 'Slow Mornings. Better Coffee. · Sensory calm',
  },
  {
    index: '03',
    title: 'Radical Traceability',
    summary:
      'Single-origin transparency printed with clean tabular clarity—farm elevation, varietal, and harvest date without pretension.',
    detail: 'Direct farm partnerships · Light Nordic roast curves',
  },
  {
    index: '04',
    title: 'Urban Approachability',
    summary:
      'Speaking to creatives and professionals aged 22–38 in an effortless, warm tone that welcomes newcomers and connoisseurs alike.',
    detail: 'Copenhagen · Tokyo · Berlin · Melbourne',
  },
];

export const COFFEE_ORIGINS: CoffeeOrigin[] = [
  {
    id: 'ethiopia',
    name: 'Guji Uraga',
    region: 'Oromia Highlands',
    country: 'Ethiopia',
    altitude: '2,150 MASL',
    process: 'Washed Sun-Dried',
    varietal: 'Heirloom 74110',
    roastLevel: 'Light Nordic',
    roastScore: 2,
    notes: ['Bergamot', 'White Peach', 'Jasmine Blossom'],
    batchCode: 'NC-26-041',
    weight: '250g / 8.8 oz',
    bagTheme: 'forest',
    harvest: 'January 2026',
  },
  {
    id: 'colombia',
    name: 'Finca El Paraíso',
    region: 'Cauca & Huila',
    country: 'Colombia',
    altitude: '1,920 MASL',
    process: 'Honey Anaerobic',
    varietal: 'Pink Bourbon',
    roastLevel: 'Light-Medium',
    roastScore: 3,
    notes: ['Blood Orange', 'Raw Caramel', 'Cacao Nib'],
    batchCode: 'NC-26-048',
    weight: '250g / 8.8 oz',
    bagTheme: 'brown',
    harvest: 'February 2026',
  },
  {
    id: 'guatemala',
    name: 'Huehuetenango',
    region: 'Sierra de los Cuchumatanes',
    country: 'Guatemala',
    altitude: '1,840 MASL',
    process: 'Mountain Washed',
    varietal: 'Caturra & Bourbon',
    roastLevel: 'Medium Omni',
    roastScore: 4,
    notes: ['Roasted Hazelnut', 'Fig Jam', 'Dark Honey'],
    batchCode: 'NC-26-052',
    weight: '250g / 8.8 oz',
    bagTheme: 'sand',
    harvest: 'March 2026',
  },
];

export const MOODBOARD_ITEMS: MoodboardItem[] = [
  {
    id: 'ritual',
    title: 'Morning Window Ritual',
    caption: 'Soft architectural daylight over pale European oak and stoneware ceramics.',
    category: 'Photography Direction',
    imageSrc: BRAND_PHOTOS.morningRitual,
    aspect: 'wide',
    specs: 'Leica 35mm · Natural Side Light · Warm Film Tone',
  },
  {
    id: 'tactile',
    title: 'Raw Roast & Botanicals',
    caption: 'Organic texture pairing: medium-light roasted beans, woven linen, eucalyptus.',
    category: 'Material & Texture',
    imageSrc: BRAND_PHOTOS.beansMacro,
    aspect: 'square',
    specs: 'Macro Texture · Unbleached Linen · Matte Glaze',
  },
  {
    id: 'space',
    title: 'Nordic Café Atmosphere',
    caption: 'Quiet creative spaces anchored by birch wood, deep forest walls, and slow craft.',
    category: 'Spatial Environment',
    imageSrc: BRAND_PHOTOS.cafeLifestyle,
    aspect: 'square',
    specs: 'Architectural Daylight · Birch & Forest Palette',
  },
];

export const LOGO_USAGE_RULES = {
  dos: [
    'Maintain at least 1× cap-height clear space around all sides of the mark.',
    'Use Deep Forest Green (#1C3128) on Warm Cream (#F5F0E8) as the primary pairing.',
    'Scale proportionally from vector masters; honor the 24px digital minimum height.',
    'Use Monochrome White or Monochrome Cream on photography with a dark scrim.',
  ],
  donts: [
    'Never stretch, skew, rotate, or alter the stroke weight of the Portal N emblem.',
    'Never place the forest green mark directly over busy roasted bean photography.',
    'Never add drop shadows, gradients, outlines, or glossy bevels to the logotype.',
    'Never pair unapproved novelty scripts or condensed fonts alongside the wordmark.',
  ],
};
