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
    'https://wa.me/919533647797?text=Hi%20IPS%20Team%2C%20I%20would%20like%20to%20enquire%20about%20your%20power%20and%20solar%20solutions.',
  email: 'ipowersys@yahoo.com',
  address: 'P No: 889, Asbestos Colony, Jagathgiri Gutta, Hyderabad 500 037',
  googleMapsUrl: 'https://maps.app.goo.gl/qWAriTjsGQmfHnoV8',
  hours: 'Support & Emergency Response Available 24/7',
  visitingCardImage: '/images/ips-visiting-card.jpg',
};

export interface ProductItem {
  id: string;
  name: string;
  stage: 'generation' | 'backup' | 'storage' | 'conditioning';
  stageLabel: string;
  badge: string;
  plainSummary: string;
  howItHelps: string;
  capacityLabel: string;
  image: string;
  preservePoster?: boolean;
  bestFor: string[];
  specs: string[];
}

export interface LifecycleService {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const IPS_PRODUCTS: ProductItem[] = [
  {
    id: 'solar-systems',
    name: 'Solar Power Systems (On-Grid / Off-Grid / Hybrid)',
    stage: 'generation',
    stageLabel: '1 · Power Generation',
    badge: 'Clean Renewable Power',
    plainSummary: 'Generate your own clean electricity from rooftop sunlight and slash monthly bills.',
    howItHelps:
      'Captures solar energy all day to run home or factory loads directly, export surplus units to the grid via net metering, or charge backup batteries for night use.',
    capacityLabel: '3 kWp – 2+ MWp',
    image: '/images/solar-hybrid.jpg',
    bestFor: ['Homes & Villas', 'Factories & Warehouses', 'Offices & Schools'],
    specs: [
      'Architectures: On-Grid, Off-Grid & Hybrid Solar',
      'High-efficiency Tier-1 Mono-PERC & N-Type TOPCon modules',
      '25-year linear power output warranty',
      'Turnkey survey, mounting, DISCOM net-metering & commissioning',
    ],
  },
  {
    id: 'solar-ev-canopy',
    name: 'Solar Carports & EV Charging Microgrids',
    stage: 'generation',
    stageLabel: '1 · Power Generation',
    badge: 'Solar + EV Ready',
    plainSummary: 'Turn parking spaces into shaded solar power generators that charge EVs cleanly.',
    howItHelps:
      'Dual-purpose bifacial solar canopies generate clean electricity overhead while powering AC/DC EV fast chargers and buffering storage below.',
    capacityLabel: '10 kWp – 500 kWp',
    image: '/images/ips-ev-microgrid.jpg',
    bestFor: ['Corporate Campuses', 'Commercial Plazas', 'Modern Villas'],
    specs: [
      'Bifacial translucent solar roofing with structural steel canopy',
      'Supports 7.4 kW AC to 120 kW DC fast EV chargers',
      'Smart load-balancing prevents main transformer overload',
      'Seamless daytime solar-to-EV energy routing',
    ],
  },
  {
    id: 'power-rentals',
    name: 'Power Backup & Generation Rentals',
    stage: 'generation',
    stageLabel: '1 · Power Generation',
    badge: 'On-Demand Power',
    plainSummary: 'Rent high-capacity Online UPS and temporary power backup for short-term needs.',
    howItHelps:
      'Ideal when you need immediate power continuity during plant maintenance, medical camps, construction, or seasonal load spikes without upfront purchase.',
    capacityLabel: '5 kVA – 200+ kVA',
    image: '/images/engineering-team.jpg',
    bestFor: ['Events & Medical Camps', 'Factory Shutdowns', 'Temporary Offices'],
    specs: [
      'Flexible daily, weekly & monthly rental plans',
      'Rapid delivery, cabling & load testing by IPS engineers',
      'Includes standby preventive support throughout rental term',
      'Zero capital expenditure for urgent power requirements',
    ],
  },
  {
    id: 'online-ups',
    name: 'Online UPS (Double-Conversion)',
    stage: 'backup',
    stageLabel: '2 · Power Backup',
    badge: '0 ms Transfer Time',
    plainSummary: 'Zero-interruption pure power backup so sensitive machines never even blink.',
    howItHelps:
      'Continuously converts incoming AC to DC and back to pure sine-wave AC—meaning zero milliseconds of switchover delay when power fails.',
    capacityLabel: '1 kVA – 200+ kVA',
    image: '/images/hero-ups-room.jpg',
    bestFor: ['Hospitals & ICUs', 'Server Rooms & IT', 'CNC & Lab Equipment'],
    specs: [
      'Topology: True Online Double-Conversion',
      'Transfer Time: 0 ms (Zero interruption)',
      'Output Waveform: Pure Sine Wave',
      'Supports external SMF & Tubular battery banks',
    ],
  },
  {
    id: 'inverters-home',
    name: 'Home Inverters (Pure Sine Wave)',
    stage: 'backup',
    stageLabel: '2 · Power Backup',
    badge: 'Quiet Home Backup',
    plainSummary: 'Dependable, silent backup for lights, fans, TVs, Wi-Fi, and work-from-home.',
    howItHelps:
      'Delivers clean sine-wave power that keeps home appliances running smoothly without humming noise or voltage spikes.',
    capacityLabel: '700 VA – 5 kVA',
    image: '/images/ips-residential-hybrid.jpg',
    bestFor: ['Apartments & Homes', 'Villas', 'Small Shops'],
    specs: [
      'Pure Sine Wave output safe for LED TVs, routers & laptops',
      'Intelligent multi-stage fast battery recharging',
      'Built-in overload, short-circuit & deep-discharge protection',
      'Pairs with single or double Tall Tubular batteries',
    ],
  },
  {
    id: 'inverters-high-kva',
    name: 'High-KVA Commercial Inverters',
    stage: 'backup',
    stageLabel: '2 · Power Backup',
    badge: 'Heavy Commercial Load',
    plainSummary: 'High-capacity backup built to run multi-desk offices, clinics, and showrooms.',
    howItHelps:
      'Handles heavier inductive loads like dental chairs, printers, shutters, and commercial lighting during long utility outages.',
    capacityLabel: '5 kVA – 50 kVA',
    image: '/images/project-gowthami-hospital.jpg',
    preservePoster: true,
    bestFor: ['Clinics & Diagnostics', 'Offices & Institutes', 'Showrooms'],
    specs: [
      'Rugged DSP-controlled power electronics for commercial duty',
      'Supports multi-battery banks for extended backup hours',
      'Clear LCD load, battery & mains diagnostic display',
      'AMC-ready design with rapid service support',
    ],
  },
  {
    id: 'tubular-batteries',
    name: 'Tubular Batteries (Amaron / Exide & Top Makes)',
    stage: 'storage',
    stageLabel: '3 · Energy Storage',
    badge: 'Long-Life Deep Cycle',
    plainSummary: 'Heavy-duty batteries built to survive frequent power cuts with long backup hours.',
    howItHelps:
      'Thick tubular plates handle deep discharges and recover quickly between outages, giving years of dependable home and solar backup.',
    capacityLabel: '100 Ah – 220 Ah',
    image: '/images/battery-banks.jpg',
    bestFor: ['Homes & Shops', 'Long Outage Areas', 'Solar Off-Grid'],
    specs: [
      'Genuine OEM brands: Amaron, Exide & leading manufacturers',
      'Heavy-duty deep-cycle tubular plate construction',
      'Low water-loss design for minimal maintenance',
      'Factory warranty backed with serial traceability',
    ],
  },
  {
    id: 'smf-batteries',
    name: 'SMF / VRLA Batteries (Maintenance-Free)',
    stage: 'storage',
    stageLabel: '3 · Energy Storage',
    badge: 'Zero Maintenance',
    plainSummary: 'Sealed, spill-proof batteries with zero water topping for clean indoor UPS rooms.',
    howItHelps:
      'Designed for high-rate discharge inside enclosed hospital, server, and commercial Online UPS racks with zero fumes or acid topping.',
    capacityLabel: '7 Ah – 200 Ah (12V)',
    image: '/images/project-littlestar-hospital.jpg',
    preservePoster: true,
    bestFor: ['Online UPS Racks', 'Hospitals & Clinics', 'Data & Server Rooms'],
    specs: [
      'Sealed VRLA / AGM construction — zero water topping ever',
      'Genuine Exide Safe+ & leading OEM series',
      'High-rate discharge optimized for Online UPS backup',
      'Safe, low-emission indoor rack installation',
    ],
  },
  {
    id: 'lfp-storage',
    name: 'Lithium (LiFePO4) Battery Racks',
    stage: 'storage',
    stageLabel: '3 · Energy Storage',
    badge: '6,000+ Deep Cycles',
    plainSummary: 'Modern, compact, fast-charging lithium storage engineered for 10+ years of cycling.',
    howItHelps:
      'Charges 3× faster than lead-acid, takes a fraction of the floor space, and includes active BMS thermal safety for hybrid solar systems.',
    capacityLabel: '5 kWh – 500+ kWh',
    image: '/images/ips-bess-rack.jpg',
    bestFor: ['Hybrid Solar Sites', 'Cold Chains', 'Modern Villas & Offices'],
    specs: [
      'Thermal-safe LiFePO4 chemistry (zero thermal runaway)',
      '6,000+ cycles at 80% depth of discharge',
      'Cell-level Battery Management System (BMS) protection',
      'Modular rack expansion as site loads grow',
    ],
  },
  {
    id: 'servo-stabilizers',
    name: 'Servo Voltage Stabilizers',
    stage: 'conditioning',
    stageLabel: '4 · Power Conditioning',
    badge: '±1% Voltage Accuracy',
    plainSummary: 'Automatically corrects high or low grid voltage before it damages costly machines.',
    howItHelps:
      'Constantly monitors unstable utility supply and regulates voltage smoothly using copper windings—preventing motor burnouts and downtime.',
    capacityLabel: '3 kVA – 500+ kVA',
    image: '/images/power-conditioning.jpg',
    bestFor: ['Manufacturing Plants', 'Medical Imaging (MRI/CT)', 'HVAC & Chillers'],
    specs: [
      'High-precision microprocessor servo motor control',
      'Single-phase & Three-phase (Air-cooled & Oil-cooled)',
      'High/Low voltage cut-off & overload protection built in',
      'Heavy-duty copper winding for continuous industrial duty',
    ],
  },
  {
    id: 'isolation-transformer',
    name: 'Ultra-Isolation Transformers',
    stage: 'conditioning',
    stageLabel: '4 · Power Conditioning',
    badge: 'Safety & Noise Shield',
    plainSummary: 'Blocks electrical spikes, surges, and earth-leakage noise for precision equipment.',
    howItHelps:
      'Creates complete galvanic electrical separation between noisy utility lines and delicate hospital or CNC electronics.',
    capacityLabel: '1 kVA – 250 kVA',
    image: '/images/power-conditioning.jpg',
    bestFor: ['Hospitals & Labs', 'CNC & Robotics', 'Audio / Precision Systems'],
    specs: [
      'Complete galvanic line-to-load electrical isolation',
      'High common-mode noise & spike attenuation',
      'Copper-wound core with electrostatic shielding',
      'Eliminates earth-loop & neutral-to-earth voltage hazards',
    ],
  },
  {
    id: 'cvt',
    name: 'CVT (Constant Voltage Transformer)',
    stage: 'conditioning',
    stageLabel: '4 · Power Conditioning',
    badge: 'Instant Regulation',
    plainSummary: 'Solid-state voltage protection with zero moving parts for instant spike filtering.',
    howItHelps:
      'Delivers cycle-by-cycle constant output voltage without mechanical relays or wear—ideal for billing counters, lab analyzers, and PLCs.',
    capacityLabel: '500 VA – 10 kVA',
    image: '/images/ips-complete-solutions.jpg',
    preservePoster: true,
    bestFor: ['Diagnostic Analyzers', 'Billing & POS Counters', 'Industrial PLCs'],
    specs: [
      'Ferro-resonant regulation with zero moving parts',
      'Instantaneous correction against voltage sags & spikes',
      'Built-in harmonic filtering & short-circuit current limiting',
      'Maintenance-free continuous operation',
    ],
  },
];

export const IPS_SERVICES: LifecycleService[] = [
  {
    step: '01',
    title: 'Sales',
    subtitle: 'Genuine Products • Best Brands',
    description:
      'Authorized supply of genuine Online UPS, Inverters, Tubular, SMF & LFP Batteries, Servo Stabilizers, Isolation Transformers, CVT, and Solar Systems.',
  },
  {
    step: '02',
    title: 'Installation',
    subtitle: 'Professional & Hassle-Free Setup',
    description:
      'Site load audit, proper cable and breaker sizing, earthing checks, neat cabinet/rack installation, and full load commissioning.',
  },
  {
    step: '03',
    title: 'Repair & Service',
    subtitle: 'Expert Technicians • Quick & Reliable',
    description:
      'Fast on-site troubleshooting, fault diagnostics, battery health testing, and genuine spare replacement to minimize downtime.',
  },
  {
    step: '04',
    title: 'AMC',
    subtitle: 'Annual Maintenance Contract',
    description:
      'Priority breakdown response, scheduled inspections, and predictable lifecycle protection for hospitals, offices, and industries.',
  },
  {
    step: '05',
    title: 'Preventive Maintenance',
    subtitle: 'Every 6 Months • Peace of Mind',
    description:
      'Bi-annual terminal cleaning, voltage calibration, thermal checks, and battery impedance verification before faults occur.',
  },
  {
    step: '06',
    title: 'Power Rentals',
    subtitle: 'Flexible • Cost-Effective',
    description:
      'On-demand rental Online UPS and backup capacity for events, shutdowns, projects, and urgent load expansion.',
  },
];

export interface GatewayItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  gradient: string;
  specs: string[];
  metricLabel: string;
  metricValue: string;
}

export interface ArchitectureItem {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  badge: string;
  gradientText: string;
  idealFor: string;
  highlights: string[];
  capacityRange: string;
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
  category: 'Architecture' | 'Financial & ROI' | 'Installation & Safety' | 'Operations';
}

export const HERO_METRICS = [
  { value: '99.98%', label: 'grid & backup uptime' },
  { value: '<10 ms', label: 'hybrid switchover speed' },
  { value: '25 yrs', label: 'Tier-1 solar output warranty' },
  { value: '65%', label: 'average monthly bill reduction' },
];

export const MARQUEE_ITEMS = [
  'MNRE & IEC Certified Solar Engineering',
  'Zero-Downtime Hybrid Transfer Switching',
  'Tier-1 N-Type TOPCon Bifacial Modules',
  'LiFePO4 Thermal-Safe Energy Storage',
  '25-Year Linear Power Output Warranty',
  'Real-Time SCADA & Mobile Telemetry',
  'Turnkey EPC & Utility Net-Metering',
  'Industrial Peak-Shaving & Power Quality',
  'Slash Diesel Generator Fuel Spend by 80%',
];

export const ARCHITECTURES: ArchitectureItem[] = [
  {
    id: 'on-grid',
    title: 'On-Grid Solar',
    subtitle: 'Utility Net-Metering',
    desc: 'Generate daytime solar & export surplus units directly to the grid.',
    badge: 'Lowest Payback · 3–4 Years',
    gradientText: 'linear-gradient(135deg, #1456C8 0%, #0745B4 45%, #021F6D 100%)',
    idealFor: 'Homes, schools, warehouses & daytime commercial facilities with stable grid supply.',
    highlights: [
      'Bi-directional net-metering coordination with local DISCOM',
      'N-Type TOPCon / Mono-PERC panels up to 22.8% module efficiency',
      'String-level MPPT optimization for partial shade resilience',
      'Zero battery maintenance with real-time kWh export tracking',
    ],
    capacityRange: '3 kWp – 2 MWp',
  },
  {
    id: 'hybrid-bess',
    title: 'Hybrid Solar + BESS',
    subtitle: 'Solar + Lithium Storage',
    desc: 'Store daytime solar in LFP racks for seamless 24/7 power.',
    badge: 'Zero Blackout · <10ms Switch',
    gradientText: 'linear-gradient(135deg, #FBB316 0%, #F58F04 50%, #D45F0A 100%)',
    idealFor: 'Villas, clinics, cold chains, and offices needing clean uninterrupted backup.',
    highlights: [
      'IP65 modular LiFePO4 battery packs with 6,000+ cycle life',
      'Sub-10ms UPS-grade automatic transfer during grid drops',
      'Time-of-Use tariff arbitrage: charge cheap, discharge at peak',
      'Silent, fume-free replacement for noisy diesel backup',
    ],
    capacityRange: '5 kWp / 10 kWh – 500 kWh',
  },
  {
    id: 'microgrid',
    title: 'Industrial Microgrid',
    subtitle: 'C&I Captive Power',
    desc: 'Synchronize solar, grid, BESS & DG sets for heavy industrial loads.',
    badge: 'MW-Scale · Peak Shaving',
    gradientText: 'linear-gradient(135deg, #D9AE45 0%, #B38728 55%, #8A6410 100%)',
    idealFor: 'Manufacturing plants, textile mills, hospitals & IT parks with high kVA demand.',
    highlights: [
      'Active DG-PV synchronization controller prevents reverse power',
      'Automated power factor correction (APFC) & harmonic filtering',
      'Peak-demand capping avoids utility maximum-demand penalties',
      'OPEX / RESCO or CAPEX turnkey engineering delivery',
    ],
    capacityRange: '100 kWp – 10+ MWp',
  },
  {
    id: 'smart-backup',
    title: 'Smart Backup & EV',
    subtitle: 'Clean Mobility & Critical Loads',
    desc: 'Power critical circuits & fast EV chargers from one Power Core.',
    badge: 'Smart Load Priority',
    gradientText: 'linear-gradient(135deg, #5D1293 0%, #B11F9D 50%, #480478 100%)',
    idealFor: 'Modern campuses, EV charging hubs, retail plazas & net-zero estates.',
    highlights: [
      'Dynamic load-shedding prioritizes medical, IT & security loads',
      'Solar-first EV AC/DC fast-charger integration (7.4 kW – 120 kW)',
      'Automated cloud weather-aware reserve pre-charging',
      'Over-the-air firmware updates & mobile load control',
    ],
    capacityRange: '7.4 kW – 500 kW',
  },
];

export const FIVE_GATEWAYS: GatewayItem[] = [
  {
    id: 'solar-pv',
    title: 'Solar PV Arrays',
    shortTitle: 'Solar PV',
    tagline: 'High-yield rooftop, carport & ground-mount generation',
    description:
      'Engineered with Tier-1 N-Type TOPCon bifacial modules, hot-dip galvanized or anodized aluminum structures rated for 180 km/h wind loads, and zero-leak roof mounting.',
    gradient: 'linear-gradient(170deg, #A8293F 0%, #7F0620 45%, #4F0210 100%)',
    specs: ['Up to 22.8% cell efficiency', '25-year linear output warranty', '180 km/h wind-load tested'],
    metricLabel: 'Annual Yield',
    metricValue: '1,550+ kWh/kWp',
  },
  {
    id: 'bess',
    title: 'LFP Battery Storage',
    shortTitle: 'LFP Storage',
    tagline: 'Thermal-safe lithium iron phosphate energy banks',
    description:
      'Multi-tier BMS-protected LiFePO4 racks store excess daytime solar and off-peak grid energy, delivering 6,000+ deep cycles with active thermal and cell-balancing safety.',
    gradient: 'linear-gradient(170deg, #4484E9 0%, #0745B4 45%, #021F6D 100%)',
    specs: ['6,000+ cycles @ 80% DoD', 'Cell-level BMS protection', 'Zero thermal runaway chemistry'],
    metricLabel: 'Round-Trip Eff.',
    metricValue: '95.4%',
  },
  {
    id: 'net-metering',
    title: 'Grid & Net Metering',
    shortTitle: 'Grid Export',
    tagline: 'Seamless DISCOM synchronization & tariff credit',
    description:
      'Complete regulatory filing, CEIG inspection, bi-directional meter installation, and anti-islanding protection so every surplus kilowatt-hour offsets your utility bill.',
    gradient: 'linear-gradient(170deg, #5ED0DB 0%, #0FA6B4 45%, #008896 100%)',
    specs: ['IEEE 1547 anti-islanding', 'End-to-end DISCOM liaison', 'Automated export billing'],
    metricLabel: 'Export Credit',
    metricValue: '100% Tracked',
  },
  {
    id: 'microgrid-control',
    title: 'Smart Microgrid Control',
    shortTitle: 'Microgrid',
    tagline: 'Intelligent switching across solar, battery, grid & DG',
    description:
      'Our Power Core controller orchestrates power flow in real time—blending solar with diesel generators during outages, capping peak kVA draw, and protecting sensitive CNC or IT loads.',
    gradient: 'linear-gradient(170deg, #ED629D 0%, #D80B50 45%, #9C0035 100%)',
    specs: ['<10 ms seamless transfer', 'DG reverse-power guard', 'Dynamic load prioritization'],
    metricLabel: 'Transfer Time',
    metricValue: '<10 ms',
  },
  {
    id: 'telemetry',
    title: '24/7 Power Telemetry',
    shortTitle: 'Telemetry',
    tagline: 'SCADA cloud analytics & predictive fault alerts',
    description:
      'Live per-string generation, battery state-of-charge, power factor, CO₂ offset, and monthly savings visible from your mobile or plant control room—backed by proactive AMC dispatch.',
    gradient: 'linear-gradient(170deg, #A2AB5A 0%, #74852F 45%, #4F6619 100%)',
    specs: ['1-minute telemetry interval', 'Automated anomaly alerts', 'Preventive AMC scheduling'],
    metricLabel: 'Visibility',
    metricValue: '24/7 Live',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: '01',
    title: 'Site Survey & Load Audit',
    description:
      'Our engineers run a drone/LiDAR shade analysis, inspect roof & electrical panel health, and audit 12 months of utility & diesel bills to size your system precisely.',
    footnote:
      'Every engineering report includes structural load verification, earthing resistance checks, and a transparent 25-year ROI cashflow model.',
  },
  {
    num: '02',
    title: 'Pick the architecture that fits you',
    description:
      'Choose from On-Grid Solar, Hybrid Solar + BESS, Industrial Microgrid, or Smart Backup & EV. Each system comes with clear SLA guarantees, component datasheets, and warranty terms.',
    footnote:
      'Zero hidden EPC exclusions—modules, inverters, DC cabling, lightning arrestors, and earthing pits are specified upfront.',
  },
  {
    num: '03',
    title: 'Engineer & Commission your Power Core',
    description:
      'We fabricate non-penetrating or structural mounts, wire IEC-compliant DC/AC protection, integrate your LFP storage or DG sync controller, and complete CEIG & DISCOM net-metering approvals.',
    footnote:
      'Residential installs complete in 5–7 days; commercial and industrial plants are commissioned with zero disruption to live operations.',
  },
  {
    num: '04',
    title: 'Monitor, Save & Scale',
    description:
      'Once commissioned, your Unified Power Core automatically routes the cheapest, cleanest electron to every load—delivering instant tariff savings, blackout immunity, and live telemetry.',
    footnote:
      'Full generation logs, carbon certificates, and preventive maintenance reports stay accessible in your portal.',
  },
];

export const COMPARISON_CHAPTERS: ComparisonChapter[] = [
  {
    chapter: 1,
    title: 'Peak Summer Afternoon',
    quote: '“Air conditioning and chillers run at full blast while utility tariffs spike.”',
    withoutIps: 'You pay top-slab commercial or domestic grid rates all afternoon.',
    withIps: 'Your Solar PV Array powers 100% of daytime cooling and exports surplus units.',
    impactBadge: '100% Daytime Solar Coverage',
  },
  {
    chapter: 2,
    title: 'Grid Outage & Voltage Sag',
    quote: '“Feeder trips during peak production or an important evening at home.”',
    withoutIps: 'Machines stall for 30–60 seconds, UPS beeps, and smoky diesel gensets roar on.',
    withIps: 'Power Core transfers to LFP Storage in under 10 ms—zero flicker, zero noise.',
    impactBadge: '<10 ms Zero-Flicker Switch',
  },
  {
    chapter: 3,
    title: 'Monthly Utility Bill Shock',
    quote: '“Fuel surcharge adjustments and maximum-demand penalties eat into margins.”',
    withoutIps: 'Bills climb 8–12% year-on-year with zero protection against tariff hikes.',
    withIps: 'Peak-shaving caps your grid draw and net-metering credits slash bills by up to 75%.',
    impactBadge: 'Up to 75% Bill Reduction',
  },
  {
    chapter: 4,
    title: 'Diesel Generator Run-Hours',
    quote: '“Every outage drains diesel budgets and demands heavy genset maintenance.”',
    withoutIps: 'High ₹28–₹34/kWh diesel generation costs plus frequent oil & filter servicing.',
    withIps: 'LFP storage + PV-DG sync slashes diesel consumption by up to 80% annually.',
    impactBadge: '80% Lower Diesel Spend',
  },
  {
    chapter: 5,
    title: 'EV & Expansion Loads',
    quote: '“Adding EV chargers or new machinery pushes your sanctioned load over the limit.”',
    withoutIps: 'Expensive transformer upgrades and months of utility enhancement paperwork.',
    withIps: 'Modular Power Core expansion absorbs EV & new loads locally from solar + BESS.',
    impactBadge: 'Modular kW & kWh Scaling',
  },
  {
    chapter: 6,
    title: 'Every Single Year',
    quote: '“Where does your power budget go over the next two decades?”',
    withoutIps: 'Sunk electricity expenses that buy zero asset value—gone forever every month.',
    withIps: 'Payback in 3–4 years, followed by 20+ years of near-free clean asset generation.',
    impactBadge: '25-Year Asset ROI',
  },
];

export const FAQS: FaqItem[] = [
  {
    category: 'Architecture',
    question: 'What makes IPS different from a standard solar installer?',
    answer:
      'Most installers bolt panels onto a roof and walk away. IPS engineers a complete Unified Power Core—combining Tier-1 Solar PV, LiFePO4 battery storage, sub-10ms hybrid switching, DG synchronization, surge/lightning protection, and 24/7 SCADA telemetry under one accountable engineering SLA.',
  },
  {
    category: 'Architecture',
    question: 'Can I start with On-Grid Solar today and add LFP Battery Storage later?',
    answer:
      'Yes. We can design your installation with a hybrid-ready inverter and pre-wired AC/DC busbar architecture so adding modular 5 kWh to 100 kWh LiFePO4 battery racks later takes a single afternoon with zero rewiring.',
  },
  {
    category: 'Financial & ROI',
    question: 'How fast does an IPS installation pay for itself?',
    answer:
      'Commercial & industrial on-grid systems typically achieve full payback in 2.8 to 3.8 years (faster with 40% Accelerated Depreciation tax benefits). Residential rooftop and hybrid systems typically recover costs in 3.5 to 5 years, followed by 20+ years of clean power.',
  },
  {
    category: 'Financial & ROI',
    question: 'Do you handle DISCOM Net Metering, CEIG approvals, and subsidies?',
    answer:
      'Yes. Our regulatory desk manages end-to-end technical feasibility, net-metering registration, PM Surya Ghar residential subsidy documentation (where applicable), and Chief Electrical Inspector to Government (CEIG) safety sign-offs for C&I plants.',
  },
  {
    category: 'Installation & Safety',
    question: 'Will solar mounting damage or cause leaks on my RCC or metal sheet roof?',
    answer:
      'Never. For metal industrial sheds we use non-penetrating standing-seam or clamp-lock aluminum rails. For RCC roofs we use engineered elevated ballast or chemical-anchored pedestals sealed with multi-layer elastomeric waterproofing.',
  },
  {
    category: 'Installation & Safety',
    question: 'What electrical and fire safety protections are built into the system?',
    answer:
      'Every installation includes Type-2 AC & DC Surge Protection Devices (SPDs), dedicated chemical/copper earthing pits for DC, AC, and Lightning Arrestors (LA), rapid-shutdown compliant wiring, IP65/IP67 enclosures, and BMS thermal cut-offs on all battery racks.',
  },
  {
    category: 'Operations',
    question: 'How does the PV-DG synchronization work for factories with diesel generators?',
    answer:
      'During a grid outage when a diesel generator runs, our microgrid controller dynamically throttles solar inverter output so solar carries the maximum safe share of the load (up to 70%) while keeping the DG above its minimum loading threshold—preventing reverse power trips.',
  },
  {
    category: 'Operations',
    question: 'What happens if a panel or inverter underperforms after commissioning?',
    answer:
      'Our 24/7 SCADA telemetry detects string voltage drops or inverter alerts within minutes. Preventive AMC teams perform scheduled module cleaning, thermographic inspections, and torque checks, backed by direct OEM warranty replacement.',
  },
];
