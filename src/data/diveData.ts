export type ExpeditionCategory =
  | 'All Expeditions'
  | 'Introductory Dives'
  | 'Certified Reef & Wreck'
  | 'Luxury Liveaboards';

export interface Expedition {
  id: string;
  title: string;
  category: Exclude<ExpeditionCategory, 'All Expeditions'>;
  location: string;
  depthRange: string;
  duration: string;
  minCert: string;
  sightings: string[];
  priceAud: number;
  image: string;
  imageAlt: string;
  description: string;
}

export interface CourseStage {
  id: string;
  code: string;
  title: string;
  duration: string;
  maxDepth: string;
  levelLabel: string;
  agency: string;
  priceAud: number;
  prerequisites: string;
  schedule: {
    phase: string;
    detail: string;
  }[];
  gearIncluded: string[];
  cohorts: {
    date: string;
    location: string;
    spotsLeft: number;
  }[];
}

export interface DiveSite {
  id: string;
  name: string;
  region: string;
  state: string;
  coordinates: string;
  mapX: number; // SVG 0-500 coordinate space
  mapY: number; // SVG 0-420 coordinate space
  visibility: string;
  waterTemp: string;
  current: string;
  bestSeason: string;
  maxDepth: string;
  encounters: string[];
  summary: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  site: string;
  depth: string;
  waterTemp: string;
  cameraSpec: string;
  photographer: string;
  image: string;
  alt: string;
  spanClass: string;
}

export interface DiveLogEntry {
  id: string;
  site: string;
  depth: string;
  temp: string;
  visibility: string;
  timestamp: string;
  sightings: string;
}

export interface DiverReview {
  id: string;
  author: string;
  origin: string;
  category: 'First-Time Divers' | 'Certified & Underwater Photographers';
  certLevel: string;
  tripTaken: string;
  platform: 'Google Verified' | 'TripAdvisor Travellers’ Choice';
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = './assets/aistudio/Hero_section_background_35e4e4ff.jpg';
export const RIBBON_REEF_IMAGE = './src/assets/images/expedition_ribbon_reef_1795767788004.jpg';
export const YONGALA_WRECK_IMAGE = './src/assets/images/expedition_yongala_wreck_1795767789255.jpg';
export const TURTLE_REEF_IMAGE = './src/assets/images/expedition_turtle_reef_1795767788365.jpg';
export const CONSERVATION_IMAGE = './src/assets/images/conservation_coral_nursery_1795767787984.jpg';
export const NUDIBRANCH_IMAGE = './src/assets/images/gallery_macro_nudibranch_1795767788666.jpg';

export const EXPEDITIONS: Expedition[] = [
  {
    id: 'outer-ribbon-charter',
    title: 'Outer Ribbon Reef Private Charter',
    category: 'Certified Reef & Wreck',
    location: 'Ribbon Reef #10 & Cod Hole',
    depthRange: '12m – 30m',
    duration: 'Full Day · 3 Dives',
    minCert: 'Open Water',
    sightings: ['Oceanic Manta Rays', 'Potato Cod', 'Grey Reef Sharks'],
    priceAud: 495,
    image: RIBBON_REEF_IMAGE,
    imageAlt: 'Oceanic manta ray gliding over vibrant coral bommies at the Outer Ribbon Reefs',
    description:
      'High-speed twin-hull expedition to Australia’s pristine northern shelf, featuring 30m+ visibility walls and private 4:1 guide ratios.',
  },
  {
    id: 'ss-yongala-wreck',
    title: 'SS Yongala Historic Wreck Dive',
    category: 'Certified Reef & Wreck',
    location: 'Cape Bowling Green, QLD',
    depthRange: '16m – 28m',
    duration: 'Full Day · 2 Dives',
    minCert: 'Advanced Open Water',
    sightings: ['Giant Queensland Grouper', 'Eagle Rays', 'Sea Snakes'],
    priceAud: 540,
    image: YONGALA_WRECK_IMAGE,
    imageAlt: 'Scuba divers illuminating the coral-encrusted bow of the historic SS Yongala shipwreck',
    description:
      'Explore Australia’s premier historic shipwreck—a 110-metre artificial reef teeming with pelagic schools and living soft coral.',
  },
  {
    id: 'first-breath-reef',
    title: 'First-Breath Introductory Reef Experience',
    category: 'Introductory Dives',
    location: 'Flynn & Milln Outer Reefs',
    depthRange: '5m – 12m',
    duration: '7 Hours · 2 Guided Dives',
    minCert: 'No Certification Needed',
    sightings: ['Green Sea Turtles', 'Clownfish Anemones', 'Giant Clams'],
    priceAud: 345,
    image: TURTLE_REEF_IMAGE,
    imageAlt: 'Green sea turtle gliding above colorful staghorn coral gardens and clownfish',
    description:
      'Designed exclusively for first-time divers with calm lagoon briefings, bespoke Apeks gear fitting, and a dedicated instructor.',
  },
  {
    id: 'coral-sea-liveaboard',
    title: 'Coral Sea & Osprey Reef Atoll Voyage',
    category: 'Luxury Liveaboards',
    location: 'Osprey Reef, Coral Sea',
    depthRange: '15m – 40m',
    duration: '4 Nights · 14 Dives',
    minCert: 'Advanced + Nitrox',
    sightings: ['Scalloped Hammerheads', 'Silvertip Sharks', 'Nautilus'],
    priceAud: 3650,
    image: HERO_IMAGE,
    imageAlt: 'Radiant sunbeams piercing clear turquoise water above vibrant Coral Sea reef formations',
    description:
      'Multi-day private stateroom liveaboard crossing 350km into the Coral Sea Marine Park for sheer 1,000m drop-offs and twilight drift dives.',
  },
  {
    id: 'twilight-bioluminescence',
    title: 'Twilight & Reef Photography Discovery',
    category: 'Introductory Dives',
    location: 'Saxon Reef Sheltered Lagoon',
    depthRange: '6m – 14m',
    duration: '5 Hours · 2 Dives',
    minCert: 'Beginner / Refresher',
    sightings: ['Hawksbill Turtles', 'Blue Tangs', 'Mandarin Fish'],
    priceAud: 385,
    image: NUDIBRANCH_IMAGE,
    imageAlt: 'Iridescent cobalt and coral-orange nudibranch macro portrait on purple reef sponge',
    description:
      'Unhurried afternoon immersion tailored for newcomers and macro enthusiasts, complete with onboard marine naturalist coaching.',
  },
  {
    id: 'far-north-expedition',
    title: 'Great Detached Reefs Sovereign Expedition',
    category: 'Luxury Liveaboards',
    location: 'Far Northern GBR, QLD',
    depthRange: '14m – 36m',
    duration: '6 Nights · 18 Dives',
    minCert: 'Open Water (20+ Dives)',
    sightings: ['Minke Whales (Seasonal)', 'Tiger Sharks', 'Manta Rays'],
    priceAud: 5290,
    image: CONSERVATION_IMAGE,
    imageAlt: 'Expedition divers surveying pristine staghorn coral shelves in sunlit turquoise ocean water',
    description:
      'Rare seasonal voyage to untouched outer barrier passes with marine biologist briefings, chef-prepared dining, and private tenders.',
  },
];

export const COURSE_STAGES: CourseStage[] = [
  {
    id: 'open-water',
    code: '01',
    title: 'Open Water Diver',
    duration: '3 Days',
    maxDepth: 'Max 18m',
    levelLabel: 'Beginner',
    agency: 'PADI / SSI Dual Track',
    priceAud: 1180,
    prerequisites: 'Ages 12+, ability to swim 200m comfortably and complete standard medical clearance.',
    schedule: [
      {
        phase: 'Pre-Arrival Digital E-Learning',
        detail: 'Self-paced interactive oceanography, dive physics, and safety theory completed before boarding.',
      },
      {
        phase: 'Day 1 · Heated Saltwater Pool',
        detail: 'Private 4:1 confined-water buoyancy mastery, regulator recovery, and calm mask skills.',
      },
      {
        phase: 'Days 2–3 · Outer Reef Checkout',
        detail: 'Four open-water dives at Flynn & Milln Reefs aboard our luxury day vessel with hot teak-deck dining.',
      },
    ],
    gearIncluded: [
      'Apeks XTX50 Cold/Warm Regulator Set',
      'Scubapro Hydros Pro Backplate BCD',
      'Shearwater Peregrine Dive Computer',
      'Tailored 3mm/5mm Merino-Lined Wetsuit',
    ],
    cohorts: [
      { date: '14 – 16 Dec 2026', location: 'Cairns Marlin Marina', spotsLeft: 3 },
      { date: '08 – 10 Jan 2027', location: 'Port Douglas', spotsLeft: 4 },
      { date: '22 – 24 Jan 2027', location: 'Cairns Marlin Marina', spotsLeft: 2 },
    ],
  },
  {
    id: 'advanced-open-water',
    code: '02',
    title: 'Advanced Open Water',
    duration: '2 Days',
    maxDepth: 'Max 30m',
    levelLabel: 'Deep & Navigation',
    agency: 'PADI / SSI Specialty',
    priceAud: 960,
    prerequisites: 'Open Water Diver certification (any agency) and logged dive within the last 12 months.',
    schedule: [
      {
        phase: 'Digital Specialty Briefings',
        detail: 'Deep physiology, compass triangulation, and Peak Performance Buoyancy preparation.',
      },
      {
        phase: 'Day 1 · Outer Shelf & Drift',
        detail: 'Deep Adventure Dive (30m), Underwater Navigation, and Drift Dive along Agincourt Reef channels.',
      },
      {
        phase: 'Day 2 · Wreck & Night Immersion',
        detail: 'Twilight reef transition dive with primary dive torches and Enriched Air Nitrox integration.',
      },
    ],
    gearIncluded: [
      'Apeks DIN/Yoke Twin-Stage Regulators',
      'Primary & Backup Underwater Dive Torches',
      'Suunto Compass & Wrist Slate',
      'Complimentary 32% Nitrox Cylinder Fills',
    ],
    cohorts: [
      { date: '19 – 20 Dec 2026', location: 'Cairns Marlin Marina', spotsLeft: 4 },
      { date: '15 – 16 Jan 2027', location: 'Port Douglas', spotsLeft: 3 },
      { date: '05 – 06 Feb 2027', location: 'Cairns Marlin Marina', spotsLeft: 4 },
    ],
  },
  {
    id: 'rescue-diver',
    code: '03',
    title: 'Rescue Diver',
    duration: '3 Days',
    maxDepth: 'Max 30m',
    levelLabel: 'Safety & Emergency Mastery',
    agency: 'PADI Rescue + EFR',
    priceAud: 1340,
    prerequisites: 'Advanced Open Water certification and current CPR/First Aid (can be bundled on Day 1).',
    schedule: [
      {
        phase: 'Day 1 · Emergency First Response & O2',
        detail: 'Maritime trauma assessment, AED operation, and high-flow oxygen provider certification.',
      },
      {
        phase: 'Day 2 · Surface & Subsurface Scenarios',
        detail: 'Missing diver search patterns, panicked diver response, and controlled buoyant ascents.',
      },
      {
        phase: 'Day 3 · Open-Ocean Mock Emergencies',
        detail: 'Full vessel-assisted offshore rescue simulations off Norman Reef with senior course directors.',
      },
    ],
    gearIncluded: [
      'Pocket Mask & Emergency SMB Surface Kit',
      'Full Apeks & Scubapro Technical Suite',
      'Underwater Signaling & Reel Hardware',
      'DAN Oxygen Administration Workbook',
    ],
    cohorts: [
      { date: '28 – 30 Dec 2026', location: 'Cairns Marlin Marina', spotsLeft: 2 },
      { date: '29 – 31 Jan 2027', location: 'Cairns Marlin Marina', spotsLeft: 4 },
      { date: '19 – 21 Feb 2027', location: 'Port Douglas', spotsLeft: 3 },
    ],
  },
  {
    id: 'divemaster',
    code: '04',
    title: 'Divemaster',
    duration: '14 Days',
    maxDepth: 'Max 40m',
    levelLabel: 'Professional Leadership Track',
    agency: 'PADI Pro Leadership',
    priceAud: 3490,
    prerequisites: 'Rescue Diver certification, minimum 40 logged dives at start (60 for certification), medical fit-to-dive.',
    schedule: [
      {
        phase: 'Week 1 · Dive Theory & Mapping',
        detail: 'Professional decompression theory, underwater site cartography, and vessel briefing standards.',
      },
      {
        phase: 'Week 2 · Live Guest Shadowing',
        detail: 'Lead real certified groups on Outer Ribbon Reef charters under direct Master Scuba Diver Trainer mentorship.',
      },
      {
        phase: 'Conservation Practicum',
        detail: 'Coral nursery maintenance certification and Great Barrier Reef Marine Park ecological stewardship.',
      },
    ],
    gearIncluded: [
      'Complete Pro Leadership Reference Pack',
      'Unlimited Air & Nitrox Tank Fills',
      '14 Days Luxury Vessel Charter Placements',
      'Workshop Regulator Servicing Overview',
    ],
    cohorts: [
      { date: '04 – 17 Jan 2027', location: 'Cairns & Ribbon Reefs', spotsLeft: 2 },
      { date: '01 – 14 Mar 2027', location: 'Cairns & Ribbon Reefs', spotsLeft: 3 },
    ],
  },
];

export const DIVE_SITES: DiveSite[] = [
  {
    id: 'ribbon-reefs',
    name: 'Great Barrier Reef — Ribbon Reefs',
    region: 'Tropical North Queensland',
    state: 'QLD',
    coordinates: '14.9620° S, 145.6912° E',
    mapX: 356,
    mapY: 118,
    visibility: '25 – 40m',
    waterTemp: '24 – 28°C',
    current: 'Mild – Moderate',
    bestSeason: 'May – Oct',
    maxDepth: '35m',
    encounters: ['Dwarf Minke Whales', 'Oceanic Manta Rays', 'Potato Cod', 'Nautilus'],
    summary:
      'A 120km chain of narrow outer-shelf reefs bordering the Coral Sea abyss, celebrated for soaring coral pinnacles and crystal-clear pelagic drop-offs.',
    image: RIBBON_REEF_IMAGE,
    imageAlt: 'Manta ray gliding above pristine coral formations at the Ribbon Reefs',
  },
  {
    id: 'ningaloo-reef',
    name: 'Ningaloo Reef — Exmouth',
    region: 'Coral Coast Marine Sanctuary',
    state: 'WA',
    coordinates: '21.9313° S, 113.9636° E',
    mapX: 84,
    mapY: 186,
    visibility: '18 – 30m',
    waterTemp: '23 – 27°C',
    current: 'Mild Drift',
    bestSeason: 'Mar – Aug',
    maxDepth: '28m',
    encounters: ['Whale Sharks', 'Humpback Whales', 'Reef Manta Rays', 'Leopard Sharks'],
    summary:
      'Australia’s grand fringing barrier reef where oceanic trenches meet the desert shoreline—home to seasonal whale shark aggregations and Navy Pier.',
    image: TURTLE_REEF_IMAGE,
    imageAlt: 'Sea turtle and vibrant coral garden in clear Western Australian reef waters',
  },
  {
    id: 'julian-rocks',
    name: 'Byron Bay — Julian Rocks',
    region: 'Cape Byron Marine Park',
    state: 'NSW',
    coordinates: '28.6119° S, 153.6286° E',
    mapX: 432,
    mapY: 224,
    visibility: '15 – 28m',
    waterTemp: '20 – 26°C',
    current: 'Gentle – Moderate',
    bestSeason: 'Year-Round',
    maxDepth: '24m',
    encounters: ['Grey Nurse Sharks', 'Leopard Sharks', 'Loggerhead Turtles', 'Wobbegongs'],
    summary:
      'Where tropical Coral Sea currents collide with temperate southern waters, creating an extraordinary biodiversity sanctuary just 2.5km offshore.',
    image: HERO_IMAGE,
    imageAlt: 'Sunlit marine reef corridor with schooling fish and scuba diver at Julian Rocks',
  },
  {
    id: 'bare-island',
    name: 'Sydney — Bare Island & Shipwrecks',
    region: 'Kamay Botany Bay & Offshore Wrecks',
    state: 'NSW',
    coordinates: '33.9918° S, 151.2314° E',
    mapX: 416,
    mapY: 282,
    visibility: '10 – 22m',
    waterTemp: '16 – 23°C',
    current: 'Slack Tide',
    bestSeason: 'Feb – Jun',
    maxDepth: '32m',
    encounters: ['Weedy Seadragons', 'Port Jackson Sharks', 'Blue Groper', 'Giant Cuttlefish'],
    summary:
      'Iconic temperate sponge gardens and historic iron wrecks inhabited by endemic weedy seadragons, giant cuttlefish, and macro nudibranchs.',
    image: YONGALA_WRECK_IMAGE,
    imageAlt: 'Divers illuminating sponge-encrusted shipwreck hull surrounded by schooling fish',
  },
];

export const DIVE_LOGS: DiveLogEntry[] = [
  {
    id: 'log-flynn',
    site: 'Flynn Reef',
    depth: '18m',
    temp: '26°C',
    visibility: '32m',
    timestamp: '09:40 AEST',
    sightings: '4 Green Sea Turtles, Spotted Eagle Ray, & Giant Clam Gardens',
  },
  {
    id: 'log-ribbon',
    site: 'Steve’s Bommie · Ribbon Reefs',
    depth: '28m',
    temp: '27°C',
    visibility: '38m',
    timestamp: '11:15 AEST',
    sightings: '2 Oceanic Manta Rays, Schooling Barracuda, & Ornate Ghost Pipefish',
  },
  {
    id: 'log-yongala',
    site: 'SS Yongala Bow',
    depth: '24m',
    temp: '25°C',
    visibility: '26m',
    timestamp: '14:05 AEST',
    sightings: 'Giant Queensland Grouper, Olive Sea Snakes, & Swirling Giant Trevally',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sunbeam Cathedral at Flynn Pinnacle',
    site: 'Outer Great Barrier Reef',
    depth: '14m',
    waterTemp: '26°C',
    cameraSpec: 'Leica SL2-S · 16–35mm · Natural Light',
    photographer: 'Lachlan Vance',
    image: HERO_IMAGE,
    alt: 'Diver suspended under luminous sunbeams above vibrant coral gardens',
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'gal-2',
    title: 'Chromodoris & Purple Reef Sponge',
    site: 'Milln Reef Wall',
    depth: '19m',
    waterTemp: '25°C',
    cameraSpec: 'Sony A7R V · 90mm Macro · Dual Strobes',
    photographer: 'Sienna Thorne',
    image: NUDIBRANCH_IMAGE,
    alt: 'Iridescent blue and orange nudibranch on textured purple reef sponge',
    spanClass: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'gal-3',
    title: 'Manta Glide Over Ribbon Shelf',
    site: 'Ribbon Reef #10',
    depth: '16m',
    waterTemp: '27°C',
    cameraSpec: 'Canon EOS R5 · 8–15mm Fisheye',
    photographer: 'Lachlan Vance',
    image: RIBBON_REEF_IMAGE,
    alt: 'Oceanic manta ray hovering above pristine staghorn coral bommies',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'gal-4',
    title: 'SS Yongala Bowline Sentinel',
    site: 'Cape Bowling Green',
    depth: '27m',
    waterTemp: '25°C',
    cameraSpec: 'Nikon Z8 · 14–24mm · Video Lights',
    photographer: 'Marcus Kael',
    image: YONGALA_WRECK_IMAGE,
    alt: 'Scuba divers with dive torches illuminating coral-covered shipwreck bow',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'gal-5',
    title: 'Staghorn Nursery Outplanting',
    site: 'Hastings Conservation Grid',
    depth: '11m',
    waterTemp: '26°C',
    cameraSpec: 'Sony A1 · 12–24mm GM',
    photographer: 'Dr. Clara Hayes',
    image: CONSERVATION_IMAGE,
    alt: 'Marine biologists tending thriving coral fragments on an underwater restoration frame',
    spanClass: 'md:col-span-4',
  },
];

export const REVIEWS: DiverReview[] = [
  {
    id: 'rev-1',
    author: 'Eleanor & James Whitfield',
    origin: 'Melbourne, VIC',
    category: 'First-Time Divers',
    certLevel: 'First-Breath Introductory Dive',
    tripTaken: 'Flynn & Milln Outer Reefs',
    platform: 'Google Verified',
    rating: 5,
    quote:
      'Before boarding, I was hesitant about equalizing at depth. Our instructor kept a calm 2:1 pace on the mooring line, and within ten minutes we were hovering beside a green sea turtle in 30-metre visibility. The hot freshwater showers and espresso bar on the teak deck felt like a private yacht charter.',
  },
  {
    id: 'rev-2',
    author: 'Kenji Takahashi',
    origin: 'Tokyo & Sydney',
    category: 'Certified & Underwater Photographers',
    certLevel: 'PADI Rescue Diver · 240+ Dives',
    tripTaken: 'Outer Ribbon Reef Private Charter',
    platform: 'TripAdvisor Travellers’ Choice',
    rating: 5,
    quote:
      'Having dedicated camera rinse tanks, compressed air drying nozzles, and unhurried 65-minute bottom times completely transforms underwater photography. Our guide spotted two ornate ghost pipefish and staged us cleanly off-current for manta passes without a single crowded reef line.',
  },
  {
    id: 'rev-3',
    author: 'Dr. Hannah Lindqvist',
    origin: 'Brisbane, QLD',
    category: 'Certified & Underwater Photographers',
    certLevel: 'SSI Advanced Open Water',
    tripTaken: 'SS Yongala Historic Wreck Dive',
    platform: 'Google Verified',
    rating: 5,
    quote:
      'The pre-dive gas planning and Nitrox 32% analyzer discipline onboard set Deep Dive apart. Descending onto the Yongala bow through clouds of giant trevally with freshly serviced Apeks regulators made it the single finest wreck dive I have logged in Australasia.',
  },
  {
    id: 'rev-4',
    author: 'Oliver Mercer',
    origin: 'Auckland, NZ',
    category: 'First-Time Divers',
    certLevel: 'Open Water Diver Course',
    tripTaken: '3-Day PADI Open Water Cohort',
    platform: 'Google Verified',
    rating: 5,
    quote:
      'Completing my e-learning before arriving in Cairns meant all three days were spent mastering buoyancy in the saltwater pool and exploring untouched outer reef walls. Small 4-person cohort made every skill intuitive and relaxed.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-flying',
    question: 'What are the Flying After Diving rules in Australia?',
    answer:
      'Following DAN (Divers Alert Network) and PADI/SSI medical guidelines, you must observe a minimum 18-hour surface interval after a single no-decompression dive, and at least 24 hours after multiple dives across consecutive days or liveaboard expeditions before boarding any commercial flight or ascending above 300m altitude (such as the Atherton Tablelands).',
  },
  {
    id: 'faq-medical',
    question: 'What medical questionnaire and swimming requirements apply?',
    answer:
      'All guests complete the standardized Diver Medical Participant Questionnaire prior to boarding. Certain conditions (such as asthma, recent ear/sinus surgery, or cardiovascular prescriptions) require a brief Australian dive-physician clearance (AS 4005.1). Open Water certification students also complete an untimed 200m swim and 10-minute float.',
  },
  {
    id: 'faq-seasickness',
    question: 'How do your vessels handle swell and seasickness prevention?',
    answer:
      'Our custom 24-metre twin-hull aluminium catamarans feature active gyroscopic fin stabilizers, shaded open-air teak stern decks, and expansive sea-level dive platforms that minimize roll while gearing up. Our marine crew recommends taking non-drowsy ginger or pharmacist-advised motion prevention the evening before departure and morning of boarding.',
  },
  {
    id: 'faq-weather',
    question: 'What is your weather rescheduling and cancellation policy?',
    answer:
      'Safety dictates every departure. If Queensland maritime forecasts exceed comfortable outer-reef limits, we offer complimentary rescheduling to the next calm weather window, an alternate sheltered island itinerary (with partial fare adjustment), or a 100% refund. Guest-initiated changes are flexible free of charge up to 48 hours prior to departure.',
  },
];
