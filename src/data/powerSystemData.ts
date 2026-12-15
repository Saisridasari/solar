export const IPS_CONTACT = {
  companyName: 'Integrated Power Systems',
  shortName: 'IPS',
  contactPerson: 'Laxman.V',
  phoneDisplay: '+91 95336 47797',
  phoneTel: 'tel:+919533647797',
  secondaryPhoneDisplay: '+91 96527 42757',
  secondaryPhoneTel: 'tel:+919652742757',
  whatsappNumber: '919533647797',
  whatsappUrl:
    'https://wa.me/919533647797?text=Hi%20IPS%20Team%2C%20I%20would%20like%20to%20enquire%20about%20your%20power%20and%20solar%20products.',
  email: 'ipowersys@yahoo.com',
  address: 'P No: 889, Asbestos Colony, Jagathgiri Gutta, Hyderabad 500 037',
  googleMapsUrl: 'https://maps.app.goo.gl/qWAriTjsGQmfHnoV8',
  hours: 'Support & Emergency Response Available 24/7',
  visitingCardImage: '/images/ips-visiting-card.jpg',
};

export interface BrandGroup {
  label: string;
  brands: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'backup' | 'conditioning' | 'solar';
  categoryLabel: string;
  badge: string;
  plainSummary: string;
  howItHelps: string;
  capacityLabel: string;
  image: string;
  bestFor: string[];
  brandGroups?: BrandGroup[];
  specs: string[];
}

export interface SolutionPillar {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  gradient: string;
  productsUsed: string[];
  specs: string[];
  metricLabel: string;
  metricValue: string;
  image: string;
}

export interface LifecycleService {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface JourneyStep {
  num: string;
  title: string;
  description: string;
  footnote: string;
}

export interface ComparisonChapter {
  chapter: number;
  title: string;
  quote: string;
  withoutIps: string;
  withIps: string;
  impactBadge: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'Online UPS & Inverters' | 'Batteries & Solar' | 'Servo, Isolation & CVT' | 'Service & AMC';
}

export const IPS_PRODUCTS: ProductItem[] = [
  {
    id: 'online-ups',
    name: 'Online UPS',
    category: 'backup',
    categoryLabel: 'Power Backup',
    badge: '0 ms Transfer Time',
    plainSummary:
      'True double-conversion Online UPS delivering pure, uninterrupted sine-wave power with zero switchover delay.',
    howItHelps:
      'Continuously filters incoming utility power and isolates sensitive medical, lab, IT, and industrial equipment so power cuts or surges never interrupt operations.',
    capacityLabel: '1 kVA – 200+ kVA',
    image: '/images/hero-ups-room.jpg',
    bestFor: ['Hospitals & ICUs', 'Server Rooms & IT', 'Diagnostic Labs & CNC'],
    brandGroups: [
      {
        label: 'Authorized Online UPS Brands',
        brands: ['Elnova', 'Microtek', 'Fuji', 'Emerson', 'APC'],
      },
    ],
    specs: [
      'Topology: True Online Double-Conversion (Pure Sine Wave)',
      'Transfer Time: 0 ms — zero flicker during grid failure',
      'Brands Available: Elnova, Microtek, Fuji, Emerson & APC',
      'Battery Pairing: External Exide & Quanta SMF / Tubular banks',
    ],
  },
  {
    id: 'servo-stabilizer',
    name: 'Servo Stabilizer',
    category: 'conditioning',
    categoryLabel: 'Power Conditioning',
    badge: '±1% Voltage Accuracy',
    plainSummary:
      'Microprocessor-controlled Servo Voltage Stabilizer that corrects high or low grid voltage before equipment is damaged.',
    howItHelps:
      'Monitors incoming mains continuously and regulates voltage smoothly using heavy-duty copper windings—preventing costly motor burnouts and compressor trips.',
    capacityLabel: '3 kVA – 500+ kVA',
    image: '/images/power-conditioning.jpg',
    bestFor: ['Manufacturing Plants', 'Medical Imaging (CT/MRI)', 'HVAC & Chillers'],
    specs: [
      'Regulation: High-precision ±1% servo motor control',
      'Configurations: Single-phase & Three-phase (Air & Oil cooled)',
      'Protection: Built-in high/low voltage cut-off & overload trip',
      'Winding: Heavy-duty copper core for continuous industrial duty',
    ],
  },
  {
    id: 'solar-systems',
    name: 'Solar Systems',
    category: 'solar',
    categoryLabel: 'Solar Generation',
    badge: 'Clean Renewable Power',
    plainSummary:
      'Complete On-Grid, Off-Grid, and Hybrid rooftop solar power systems engineered to cut monthly electricity bills.',
    howItHelps:
      'Generates clean electricity directly from sunlight to run daytime loads, export surplus power to the grid, or recharge backup battery banks automatically.',
    capacityLabel: '3 kWp – 500+ kWp',
    image: '/images/solar-hybrid.jpg',
    bestFor: ['Homes & Villas', 'Factories & Warehouses', 'Hospitals & Offices'],
    specs: [
      'Architectures: On-Grid, Off-Grid & Hybrid Solar Systems',
      'Modules: High-efficiency Mono-PERC & TOPCon panels',
      'Output Warranty: 25-year linear solar power performance warranty',
      'Turnkey Scope: Site survey, mounting, net-metering & commissioning',
    ],
  },
  {
    id: 'isolation-transformer',
    name: 'Isolation Transformer',
    category: 'conditioning',
    categoryLabel: 'Power Conditioning',
    badge: 'Galvanic Safety Shield',
    plainSummary:
      'Ultra-Isolation Transformer providing complete line-to-load electrical isolation and neutral-to-earth noise suppression.',
    howItHelps:
      'Blocks high-frequency spikes, switching transients, and earth leakage currents—protecting delicate medical equipment, CNC controllers, and operators.',
    capacityLabel: '1 kVA – 250 kVA',
    image: '/images/product-isolation-transformer.jpg',
    bestFor: ['Hospitals & OTs', 'CNC & Robotics', 'Precision Laboratories'],
    specs: [
      'Protection: Complete galvanic primary-to-secondary isolation',
      'Noise Attenuation: Suppresses common-mode & transverse-mode spikes',
      'Construction: Copper-wound core with electrostatic Faraday shield',
      'Safety: Eliminates earth-loop voltage & operator shock hazards',
    ],
  },
  {
    id: 'cvt',
    name: 'CVT (Constant Voltage Transformer)',
    category: 'conditioning',
    categoryLabel: 'Power Conditioning',
    badge: 'Instant Solid-State',
    plainSummary:
      'Ferro-resonant Constant Voltage Transformer delivering instantaneous cycle-by-cycle voltage correction with zero moving parts.',
    howItHelps:
      'Absorbs sudden brownouts, surges, and electrical noise instantaneously without mechanical relays—ideal for sensitive benchtop instruments and PLCs.',
    capacityLabel: '500 VA – 10 kVA',
    image: '/images/product-cvt.jpg',
    bestFor: ['Diagnostic Analyzers', 'Billing & POS Systems', 'Industrial PLCs'],
    specs: [
      'Principle: Ferro-resonant regulation with zero moving parts',
      'Response: Instantaneous correction against sags & spikes',
      'Filtering: Built-in harmonic attenuation & short-circuit limiting',
      'Reliability: Maintenance-free continuous 24/7 operation',
    ],
  },
  {
    id: 'inverter-batteries',
    name: 'Inverter & Batteries',
    category: 'backup',
    categoryLabel: 'Inverter & Battery Banks',
    badge: 'Homes & Offices',
    plainSummary:
      'Pure sine-wave Inverters paired with long-life Tubular Inverter Batteries and maintenance-free SMF Batteries from India’s top brands.',
    howItHelps:
      'Keeps lights, fans, computers, Wi-Fi, and commercial equipment running quietly during power cuts, with genuine manufacturer-warranty batteries sized to your exact backup hours.',
    capacityLabel: '700 VA – 50 kVA · 7 Ah – 220 Ah',
    image: '/images/product-inverter-batteries.jpg',
    bestFor: ['Homes & Apartments', 'Offices & Clinics', 'Online UPS Racks'],
    brandGroups: [
      {
        label: 'Inverters',
        brands: ['Exide', 'Amaron', 'Microtek', 'Luminous'],
      },
      {
        label: 'Inverter Batteries',
        brands: ['Exide', 'Amaron', 'Microtek', 'Luminous'],
      },
      {
        label: 'SMF Batteries',
        brands: ['Exide', 'Quanta'],
      },
    ],
    specs: [
      'Inverters: Exide, Amaron, Microtek & Luminous (Home & High-KVA)',
      'Inverter Batteries: Exide, Amaron, Microtek & Luminous deep-cycle Tubular',
      'SMF Batteries: Exide & Quanta sealed maintenance-free VRLA',
      'Installation: Clean copper busbar/cable racking with warranty registration',
    ],
  },
];

export const IPS_SERVICES: LifecycleService[] = [
  {
    step: '01',
    title: 'Sales',
    subtitle: 'Genuine Brands • Authorized Supply',
    description:
      'Genuine Online UPS (Elnova, Microtek, Fuji, Emerson, APC), Servo Stabilizers, Solar Systems, Isolation Transformers, CVT, and Inverter & Batteries (Exide, Amaron, Microtek, Luminous, Quanta).',
  },
  {
    step: '02',
    title: 'Installation',
    subtitle: 'Safe & Clean Commissioning',
    description:
      'Proper load calculation, cable & breaker sizing, earthing verification, battery racking, and full load testing by IPS technicians.',
  },
  {
    step: '03',
    title: 'Repair & Service',
    subtitle: 'Rapid Field Diagnostics',
    description:
      'Fast on-site fault diagnostics, battery impedance testing, and genuine spare replacement to eliminate downtime.',
  },
  {
    step: '04',
    title: 'AMC',
    subtitle: 'Annual Maintenance Contract',
    description:
      'Priority breakdown support and scheduled preventive care for hospitals, labs, offices, and factories.',
  },
  {
    step: '05',
    title: 'Preventive Maintenance',
    subtitle: '6-Month Health Audits',
    description:
      'Bi-annual terminal torque checks, voltage calibration, thermal imaging, and battery health reports before faults happen.',
  },
  {
    step: '06',
    title: 'Power Rentals',
    subtitle: 'Flexible Short-Term Backup',
    description:
      'On-demand rental Online UPS and backup capacity for events, shutdowns, projects, and urgent load expansion.',
  },
];

export const HERO_METRICS = [
  { value: '0 ms', label: 'Online UPS zero-flicker transfer' },
  { value: '±1%', label: 'Servo Stabilizer voltage control' },
  { value: '10+', label: 'trusted OEM brands stocked' },
  { value: '24/7', label: 'field service & AMC support' },
];

export const MARQUEE_ITEMS = [
  'Online UPS: Elnova · Microtek · Fuji · Emerson · APC',
  'Inverters & Batteries: Exide · Amaron · Microtek · Luminous',
  'SMF Batteries: Exide & Quanta Sealed Maintenance-Free',
  'Precision Servo Voltage Stabilizers (Air & Oil Cooled)',
  'Ultra-Isolation Transformers & Ferro-Resonant CVT',
  'On-Grid, Off-Grid & Hybrid Rooftop Solar Systems',
  '24/7 Installation, Repair, AMC & Power Rentals',
];

export const HERO_CORE_PILLARS = [
  {
    id: 'online-ups',
    title: 'Online UPS',
    subtitle: '0 ms Critical Backup',
    desc: 'Elnova, Microtek, Fuji, Emerson & APC systems for zero-interruption loads.',
    badge: '0 ms Transfer',
    gradientText: 'linear-gradient(135deg, #1456C8 0%, #0745B4 45%, #021F6D 100%)',
  },
  {
    id: 'solar-systems',
    title: 'Solar Systems',
    subtitle: 'Clean Solar Generation',
    desc: 'On-Grid, Off-Grid & Hybrid PV arrays that lower monthly utility bills.',
    badge: '25-Yr Output',
    gradientText: 'linear-gradient(135deg, #FBB316 0%, #F58F04 50%, #D45F0A 100%)',
  },
  {
    id: 'conditioning',
    title: 'Servo · Iso · CVT',
    subtitle: 'Power Conditioning',
    desc: 'Servo Stabilizers, Isolation Transformers & CVT shield delicate machines.',
    badge: '±1% Precision',
    gradientText: 'linear-gradient(135deg, #D9AE45 0%, #B38728 55%, #8A6410 100%)',
  },
  {
    id: 'inverter-batteries',
    title: 'Inverter & Batteries',
    subtitle: 'Reliable Storage',
    desc: 'Exide, Amaron, Microtek, Luminous & Quanta tubular and SMF battery banks.',
    badge: 'Long-Life Backup',
    gradientText: 'linear-gradient(135deg, #5D1293 0%, #B11F9D 50%, #480478 100%)',
  },
];

export const IPS_SOLUTIONS: SolutionPillar[] = [
  {
    id: 'online-ups-solution',
    title: 'Online UPS & SMF Backup',
    shortTitle: 'Online UPS',
    tagline: '0 ms double-conversion power for hospitals, ICUs & server rooms',
    description:
      'Engineered with Elnova, Microtek, Fuji, Emerson, and APC Online UPS units paired with Exide & Quanta SMF battery racks—ensuring zero-millisecond continuity for life-saving medical devices and IT servers.',
    gradient: 'linear-gradient(170deg, #A8293F 0%, #7F0620 45%, #4F0210 100%)',
    productsUsed: ['Online UPS (Elnova, Microtek, Fuji, Emerson, APC)', 'SMF Batteries (Exide & Quanta)'],
    specs: ['0 ms double-conversion transfer', 'Pure sine-wave output', 'Spill-proof SMF racks'],
    metricLabel: 'Transfer Time',
    metricValue: '0 ms',
    image: '/images/hero-ups-room.jpg',
  },
  {
    id: 'power-conditioning-solution',
    title: 'Servo, Isolation & CVT',
    shortTitle: 'Conditioning',
    tagline: 'Total voltage stabilization & spike isolation for sensitive equipment',
    description:
      'Combines Servo Stabilizers, Ultra-Isolation Transformers, and Constant Voltage Transformers (CVT) to eliminate sags, surges, harmonics, and neutral-to-earth leakage for CNC machines, imaging labs, and PLCs.',
    gradient: 'linear-gradient(170deg, #4484E9 0%, #0745B4 45%, #021F6D 100%)',
    productsUsed: ['Servo Stabilizer', 'Isolation Transformer', 'CVT'],
    specs: ['±1% servo voltage accuracy', 'Galvanic line isolation', 'Instant ferro-resonant CVT'],
    metricLabel: 'Voltage Control',
    metricValue: '±1% Steady',
    image: '/images/product-isolation-transformer.jpg',
  },
  {
    id: 'solar-solution',
    title: 'Solar Systems Integration',
    shortTitle: 'Solar PV',
    tagline: 'On-Grid, Off-Grid & Hybrid rooftop solar tailored to your load',
    description:
      'Clean solar generation designed to cut daytime utility tariffs and feed backup batteries automatically—complete with mounting, net-metering approvals, and seamless inverter pairing.',
    gradient: 'linear-gradient(170deg, #5ED0DB 0%, #0FA6B4 45%, #008896 100%)',
    productsUsed: ['Solar Systems', 'Inverter & Batteries'],
    specs: ['On-Grid & Hybrid ready', '25-year panel output warranty', 'DISCOM net-metering support'],
    metricLabel: 'Panel Warranty',
    metricValue: '25 Years',
    image: '/images/solar-hybrid.jpg',
  },
  {
    id: 'inverter-battery-solution',
    title: 'Inverter & Battery Systems',
    shortTitle: 'Inverter & Battery',
    tagline: 'Dependable daily backup for homes, clinics & commercial offices',
    description:
      'Matched combinations of Exide, Amaron, Microtek, and Luminous inverters with deep-cycle Tubular inverter batteries or Exide & Quanta SMF batteries—sized cleanly for your exact backup hours.',
    gradient: 'linear-gradient(170deg, #ED629D 0%, #D80B50 45%, #9C0035 100%)',
    productsUsed: ['Inverters (Exide, Amaron, Microtek, Luminous)', 'Tubular & SMF Batteries'],
    specs: ['Quiet pure sine-wave backup', 'Authorized OEM warranty', 'Neat rack & cable install'],
    metricLabel: 'Capacity Range',
    metricValue: '700 VA – 50 kVA',
    image: '/images/product-inverter-batteries.jpg',
  },
  {
    id: 'amc-lifecycle-solution',
    title: 'AMC, Service & Rentals',
    shortTitle: '24/7 AMC Care',
    tagline: 'Preventive checks, repairs & rental units under one SLA',
    description:
      'Bi-annual preventive maintenance, thermal & battery health diagnostics, rapid breakdown repair, and temporary rental UPS/backup units to keep every IPS-powered facility running 24/7.',
    gradient: 'linear-gradient(170deg, #A2AB5A 0%, #74852F 45%, #4F6619 100%)',
    productsUsed: ['All Online UPS, Servo, Solar, Isolation, CVT & Battery Systems'],
    specs: ['6-month preventive audits', 'Rapid technician dispatch', 'Flexible power rentals'],
    metricLabel: 'Support Desk',
    metricValue: '24/7 Live',
    image: '/images/engineering-team.jpg',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: '01',
    title: 'Site Load & Voltage Audit',
    description:
      'Our engineers inspect your electrical panel, measure voltage fluctuations, check earthing resistance, and calculate exact kVA and backup-hour needs.',
    footnote:
      'Helps avoid undersized inverters or wrong battery types—matching the exact kVA and Ah rating to your equipment.',
  },
  {
    num: '02',
    title: 'Select the right IPS Products & Brands',
    description:
      'Choose from Online UPS (Elnova, Microtek, Fuji, Emerson, APC), Servo Stabilizers, Solar Systems, Isolation Transformers, CVT, and Inverter & Batteries (Exide, Amaron, Microtek, Luminous, Quanta).',
    footnote:
      'Every unit is 100% genuine OEM-supplied with manufacturer warranty and transparent datasheet specs.',
  },
  {
    num: '03',
    title: 'Clean Installation & Commissioning',
    description:
      'We install neat battery racks, copper busbar interconnects, DC/AC circuit breakers, and test full-load transfer and voltage regulation before handover.',
    footnote:
      'Completed neatly with zero messy wiring—whether a residential home, hospital ICU, or industrial bay.',
  },
  {
    num: '04',
    title: 'Preventive Care & 24/7 AMC Support',
    description:
      'Keep systems healthy year after year with 6-month preventive checks, battery impedance tests, and priority breakdown support.',
    footnote:
      'Need temporary extra power? IPS also provides fast rental Online UPS and backup units on demand.',
  },
];

export const COMPARISON_CHAPTERS: ComparisonChapter[] = [
  {
    chapter: 1,
    title: 'Sudden Power Cut',
    quote: '“Grid drops during an ICU scan, server backup, or office work.”',
    withoutIps: 'Computers reboot, medical monitors blink, and work is lost immediately.',
    withIps: 'Online UPS (Elnova / Microtek / Fuji / Emerson / APC) holds load at 0 ms transfer.',
    impactBadge: '0 ms Seamless Hold',
  },
  {
    chapter: 2,
    title: 'Voltage Spikes & Low Voltage',
    quote: '“Afternoon grid voltage dips to 165V or spikes above 265V.”',
    withoutIps: 'AC compressors, CNC drives, and lab analyzers trip or burn out.',
    withIps: 'Servo Stabilizer & CVT regulate output cleanly while Isolation Transformer blocks spikes.',
    impactBadge: '±1% Steady Voltage',
  },
  {
    chapter: 3,
    title: 'Long Outages at Home or Office',
    quote: '“Frequent 3–5 hour feeder cuts disrupt comfort and billing.”',
    withoutIps: 'Under-sized batteries drain quickly or emit acid fumes indoors.',
    withIps: 'Exide/Amaron/Microtek/Luminous Inverters + Tubular or Quanta SMF racks sustain hours cleanly.',
    impactBadge: 'All-Day Backup',
  },
  {
    chapter: 4,
    title: 'High Daytime Electricity Bills',
    quote: '“Running daytime AC and machinery from utility supply costs a fortune.”',
    withoutIps: 'Monthly utility bills keep climbing with every tariff revision.',
    withIps: 'IPS Solar Systems generate daytime electricity cleanly and recharge batteries from sun.',
    impactBadge: 'Solar Bill Savings',
  },
  {
    chapter: 5,
    title: 'Neutral-to-Earth Noise',
    quote: '“Sensitive analyzers or PLCs show erratic readings and resets.”',
    withoutIps: 'Common-mode electrical noise corrupts data and trips sensitive boards.',
    withIps: 'IPS Ultra-Isolation Transformer provides full galvanic safety & noise attenuation.',
    impactBadge: 'Clean Galvanic Shield',
  },
  {
    chapter: 6,
    title: 'Maintenance & Emergencies',
    quote: '“Who answers when a battery weakens or urgent capacity is needed?”',
    withoutIps: 'Calling multiple unverified vendors with slow response and no spares.',
    withIps: 'One 24/7 IPS team handles Repair, 6-month Preventive AMC, and Rental backup.',
    impactBadge: '24/7 IPS Support',
  },
];

export const FAQS: FaqItem[] = [
  {
    category: 'Online UPS & Inverters',
    question: 'Which Online UPS brands does IPS supply and service?',
    answer:
      'IPS supplies, installs, and maintains genuine Online UPS systems from Elnova, Microtek, Fuji, Emerson, and APC—ranging from 1 kVA compact units to 200+ kVA three-phase hospital and industrial systems.',
  },
  {
    category: 'Online UPS & Inverters',
    question: 'What is the difference between an Online UPS and a Home/Commercial Inverter?',
    answer:
      'An Online UPS (Elnova, Microtek, Fuji, Emerson, APC) has 0 ms transfer time and continuously cleans incoming voltage—essential for hospitals, ICUs, labs, servers, and CNC machines. A pure sine-wave Inverter (Exide, Amaron, Microtek, Luminous) switches in milliseconds and is ideal for lights, fans, offices, and appliances.',
  },
  {
    category: 'Batteries & Solar',
    question: 'Which Inverter and Battery brands are available under Inverter & Batteries?',
    answer:
      'For Inverters and Tubular Inverter Batteries, we supply Exide, Amaron, Microtek, and Luminous. For Sealed Maintenance-Free (SMF / VRLA) batteries used in Online UPS and server racks, we supply genuine Exide and Quanta batteries.',
  },
  {
    category: 'Batteries & Solar',
    question: 'When should I choose SMF Batteries (Exide / Quanta) vs Tubular Batteries?',
    answer:
      'Choose Exide or Quanta SMF batteries for enclosed indoor Online UPS rooms, hospitals, and data racks where zero water topping and spill-proof operation are required. Choose Tubular Inverter Batteries (Exide, Amaron, Microtek, Luminous) for homes, shops, and solar off-grid backups facing frequent, long power cuts.',
  },
  {
    category: 'Batteries & Solar',
    question: 'Can IPS Solar Systems work together with inverters and batteries?',
    answer:
      'Yes. IPS designs On-Grid, Off-Grid, and Hybrid Solar Systems that power daytime loads directly, export surplus power where net-metering applies, and pair cleanly with your inverter and battery banks.',
  },
  {
    category: 'Servo, Isolation & CVT',
    question: 'How do Servo Stabilizer, Isolation Transformer, and CVT differ?',
    answer:
      'A Servo Stabilizer corrects wide high/low grid voltage fluctuations (±1% accuracy) for heavy loads and plants. An Isolation Transformer provides galvanic isolation to block electrical noise, spikes, and earth leakage. A CVT (Constant Voltage Transformer) provides instantaneous solid-state voltage regulation with zero moving parts for delicate instruments and PLCs.',
  },
  {
    category: 'Service & AMC',
    question: 'Does IPS provide installation, AMC, preventive checks, and rentals?',
    answer:
      'Yes. Beyond genuine sales, IPS handles complete site installation, 6-month preventive maintenance checks, Annual Maintenance Contracts (AMC), fast on-site repairs, and short-term Online UPS / backup power rentals.',
  },
];
