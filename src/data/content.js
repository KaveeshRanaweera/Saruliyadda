import { img } from '../utils/assets';

export const HERO_SLIDES = [
  {
    img: img('HomePageImages/fruit 2.jpg'),
    tag: '100% Natural Organic Compost',
    headlineTop: 'Grow Your Garden',
    headlineAccent: 'the Natural Way.',
    sub: 'Nutrient-dense, microbe-rich organic compost crafted in Sri Lanka — trusted by home gardeners and commercial growers since 2003.',
  },
  {
    img: img('HomePageImages/fruit 5.jpg'),
    tag: 'Bountiful Harvests',
    headlineTop: 'Precision Nutrition',
    headlineAccent: 'for Every Season.',
    sub: 'From Saruliyadda organic soil conditioners to genuine Yara & Unipower fertilizers, nourish crops at every growth stage.',
  },
  {
    img: img('HomePageImages/fruit 3.jpg'),
    tag: 'Sustainable Sri Lankan Farming',
    headlineTop: 'Living Soil,',
    headlineAccent: 'Thriving Harvests.',
    sub: 'Naturally aged compost that locks in moisture, restores soil biology, and reduces reliance on harsh chemicals.',
  },
  {
    img: img('HomePageImages/fruit 6.jpg'),
    tag: '5,000+ Growers Served',
    headlineTop: 'Healthy Roots,',
    headlineAccent: 'Resilient Yields.',
    sub: 'Visit our Kadawatha and Kiribathgoda garden centers for tailored fertilizer schedules and hands-on advice.',
  },
  {
    img: img('HomePageImages/fruit 1.jpg'),
    tag: 'Orchids, Fruits & Ornamentals',
    headlineTop: 'Unlock Your Garden’s',
    headlineAccent: 'True Potential.',
    sub: 'Osmocote controlled-release feeds, Biofol boosters, coco media, and UV-stabilized shade nets under one roof.',
  },
];

export const CLINIC_ISSUES = [
  {
    id: 1,
    symptom: 'Yellowing Lower Leaves',
    severity: 'Nutrient Deficiency',
    keywords: ['yellow', 'pale', 'color', 'fading', 'light', 'leaves', 'bottom leaves', 'chlorosis'],
    diagnosis: 'Nitrogen or Magnesium Deficiency (or Overwatering)',
    cause: 'Older leaves turn pale green to yellow first when nitrogen is depleted or waterlogged roots cannot absorb iron and magnesium.',
    solution: 'Apply Grow More Nitro Plus or Biofol Green Flush for fast leaf recovery, and top-dress with Saruliyadda Cattle Manure to rebuild organic nitrogen reserves.',
    recommendedProductIds: ['p23', 'p33', 'p6'],
  },
  {
    id: 2,
    symptom: 'Poor Flowering or Fruit Drop',
    severity: 'Bloom & Set Issue',
    keywords: ['flower', 'fruit', 'bloom', 'yield', 'drop', 'small', 'no flowers', 'dropping flowers', 'bud'],
    diagnosis: 'Phosphorus, Potassium & Boron Deficiency',
    cause: 'Excess nitrogen encourages leaves over blossoms, while low phosphorus, potassium, or boron causes buds and young fruit to abort prematurely.',
    solution: 'Switch to Biofol Flower Booster or Grow More Bloom Special at bud initiation, and support sustained fruiting with Osmocote High K or Yara Vita Bortrac.',
    recommendedProductIds: ['p34', 'p26', 'p18'],
  },
  {
    id: 3,
    symptom: 'Stunted or Slow Plant Growth',
    severity: 'Soil Structure Issue',
    keywords: ['slow', 'small', 'stunted', 'not growing', 'stop', 'growth', 'weak', 'hard soil'],
    diagnosis: 'Compacted Soil & Low Microbial Activity',
    cause: 'Dense clay or nutrient-stripped topsoil restricts root expansion and starves plants of essential trace minerals.',
    solution: 'Work Saruliyadda 10 KG or 20 KG Organic Compost into the root zone to loosen soil structure, and pair with Yara Mila Complex for balanced nutrition.',
    recommendedProductIds: ['p2', 'p9', 'p24'],
  },
  {
    id: 4,
    symptom: 'Wilting in Sun & Dry Topsoil',
    severity: 'Heat & Moisture Stress',
    keywords: ['wilt', 'dry', 'droop', 'heat', 'sun', 'water', 'dying in sun', 'wilting', 'scorch'],
    diagnosis: 'Rapid Moisture Loss & Solar Scorch',
    cause: 'Sandy beds and exposed pots dry out quickly under tropical midday sun, stressing tender roots and scorching foliage.',
    solution: 'Blend Coir Dust into potting mixes or mulch beds with Coco Chips and Poly Mulch, and install UV-stabilized Shade Nets over sensitive nurseries.',
    recommendedProductIds: ['p5', 'p4', 'p38'],
  },
  {
    id: 5,
    symptom: 'Holes in Leaves & Pest Damage',
    severity: 'Pest Protection',
    keywords: ['hole', 'bite', 'insect', 'pest', 'bug', 'eat', 'caterpillar', 'whitefly', 'aphid', 'eaten'],
    diagnosis: 'Caterpillar, Whitefly or Beetle Infestation',
    cause: 'Unprotected vegetable beds and seedlings attract chewing caterpillars and sap-sucking insects.',
    solution: 'Enclose beds with 40-mesh UV-stabilized Insect Proof Nets to physically block pests while keeping crops chemical-free.',
    recommendedProductIds: ['p36', 'p37'],
  },
  {
    id: 6,
    symptom: 'Mushy, Dark Roots & Stem Rot',
    severity: 'Drainage Emergency',
    keywords: ['mushy', 'black roots', 'dying', 'smell', 'rot', 'root', 'soggy', 'waterlogged'],
    diagnosis: 'Root Rot from Poor Drainage & Overwatering',
    cause: 'Standing water suffocates roots and invites fungal pathogens in heavy soils or sealed containers.',
    solution: 'Repot or amend beds immediately with Dahaiyya (paddy husk) and Coco Chips for rapid aeration, and use Rapid Root or Clonex if salvaging healthy cuttings.',
    recommendedProductIds: ['p7', 'p4', 'p30'],
  },
];

export const PLANTING_SEASONS = [
  {
    id: 'maha',
    name: 'Maha Season',
    months: 'September – March',
    monsoon: 'North-East Monsoon',
    desc: 'Sri Lanka’s primary cultivation season brings abundant rainfall across the island, ideal for moisture-loving vegetables, leafy greens, and paddy.',
    tip: 'Prioritize well-draining compost beds enriched with Dahaiyya and Coco Chips to prevent waterlogging during heavy rains.',
    crops: ['Paddy', 'Green Beans', 'Tomatoes', 'Carrots', 'Pumpkin', 'Cabbage'],
    accent: 'emerald',
  },
  {
    id: 'yala',
    name: 'Yala Season',
    months: 'May – August',
    monsoon: 'South-West Monsoon',
    desc: 'Drier, warmer conditions in the dry and intermediate zones favor hardy fruiting vegetables, pulses, and heat-tolerant cash crops.',
    tip: 'Incorporate Coir Dust and apply Poly Mulch or Shade Nets to conserve soil moisture and shield young seedlings.',
    crops: ['Chili', 'Brinjal', 'Okra', 'Green Gram', 'Cowpea', 'Maize'],
    accent: 'harvest',
  },
];

export const TRUSTED_PARTNERS = [
  {
    id: 'unipower',
    name: 'Unipower (UPL)',
    logo: img('HomePageImages/PartnerLogo7.png'),
    alt: 'Unipower — Power to Grow',
    summary:
      'Authorized distributor of Unipower’s precision agricultural portfolio in Sri Lanka — including Osmocote controlled-release feeds, Grow More water-soluble NPKs, and Biofol foliar boosters.',
    highlights: [
      'Controlled-release Osmocote (5–6 months)',
      'High-purity foliar & hydroponic nutrition',
      'Consistent yields for nurseries & orchards',
    ],
    filterCategory: 'unipower',
    ctaLabel: 'Browse Unipower & Yara Range',
  },
  {
    id: 'cic',
    name: 'CIC Agriculture & Global Brands',
    logo: img('HomePageImages/PartnerLogo8.png'),
    alt: 'CIC Agriculture',
    summary:
      'Partnering with Sri Lanka’s agricultural pioneer alongside global leaders like Yara, ICL Specialty Fertilizers, and GreenPro to supply climate-tested seeds, nutrients, and crop protection.',
    highlights: [
      'Formulated for Sri Lankan tropical soils',
      'Authentic Yara Mila & Yara Vita trace minerals',
      'UV-stabilized GreenPro nets & mulching films',
    ],
    filterCategory: 'foliar',
    ctaLabel: 'Browse Foliar & Crop Care',
  },
];

export const PARTNER_LOGOS = [
  { img: img('HomePageImages/PartnerLogo7.png'), label: 'Unipower (UPL)' },
  { img: img('HomePageImages/PartnerLogo8.png'), label: 'CIC Agriculture' },
  { img: img('HomePageImages/PartnerLogo1.png'), label: 'Yara' },
  { img: img('HomePageImages/PartnerLogo2.jpg'), label: 'Grow More' },
  { img: img('HomePageImages/PartnerLogo5.jpg'), label: 'ICL Specialty Fertilizers' },
  { img: img('HomePageImages/PartnerLogo3.jpg'), label: 'GreenPro' },
];

export const TESTIMONIALS = [
  {
    text: 'Saruliyadda compost completely transformed my vegetable garden. My tomatoes and beans have never been this healthy and productive.',
    name: 'Kamala Perera',
    role: 'Home Gardener • Kadawatha',
  },
  {
    text: 'I have been sourcing from Saruliyadda for over 5 years. Their stock is always genuine and Mr. Upul gives practical, honest advice every visit.',
    name: 'Nuwan Fernando',
    role: 'Landscape Designer • Colombo',
  },
  {
    text: 'The finest organic compost and orchid nutrients in the area. My orchids are blooming non-stop and the Makola store staff are wonderfully helpful.',
    name: 'Dilini Jayawardena',
    role: 'Orchid Grower • Kiribathgoda',
  },
];

export const STORES = [
  {
    name: 'Bandarawatta Flagship Store',
    town: 'Kadawatha',
    address: '645-D, Kandy Road, Bandarawatta, Kadawatha',
    hours: 'Open Daily: 7:00 AM – 6:00 PM',
    phone: '+94 777 676 958',
    mapUrl: 'https://maps.google.com/?q=Saruliyadda+Garden+Shop+Kadawatha',
    note: 'Full compost bags, bulk orders & garden consultation',
  },
  {
    name: 'Makola Branch Store',
    town: 'Kiribathgoda',
    address: '281/B, Makola Road, Kiribathgoda',
    hours: 'Open Daily: 7:00 AM – 6:00 PM',
    phone: '+94 777 676 408',
    mapUrl: 'https://maps.google.com/?q=Saruliyadda+Garden+Shop+Kiribathgoda',
    note: 'Fertilizers, orchid media, nets & home gardening supplies',
  },
];
