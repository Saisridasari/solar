export const IPS_CONTACT = {
  companyName: 'Integrated Power Systems',
  shortName: 'IPS',
  contactPerson: 'Laxman.V',
  website: 'https://upsbatterymart.com',
  email: 'sales@upsbatterymart.com',
  secondaryEmail: 'ipowersys@yahoo.com',
  phoneDisplay: '+91 95336 47797',
  phoneTel: 'tel:+919533647797',
  secondaryPhoneDisplay: '+91 96527 42757',
  secondaryPhoneTel: 'tel:+919652742757',
  whatsappNumber: '919533647797',
  whatsappUrl:
    'https://wa.me/919533647797?text=Hi%20IPS%20Team%2C%20I%20would%20like%20a%20free%20consultation%20for%20power%20%26%20solar%20solutions.',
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
  num: string;
  name: string;
  category: 'solar' | 'ups' | 'stabilizer' | 'inverter-battery' | 'conditioning';
  categoryLabel: string;
  badge: string;
  plainSummary: string;
  howItHelps: string;
  capacityLabel: string;
  image: string;
  listTitle: string;
  listItems: string[];
  brandGroups?: BrandGroup[];
  specs: string[];
}

export interface IndustrySolution {
  id: string;
  title: string;
  description: string;
  solutions: string[];
  gradient: string;
  image: string;
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface ProjectHighlight {
  id: string;
  title: string;
  category: string;
  location: string;
  capacity: string;
  image: string;
  preservePoster?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'General & Solar' | 'Online UPS & Stabilizers' | 'Batteries & Inverters' | 'Service & Quotes';
}

export const HERO_TRUST_INDICATORS = [
  { value: 'Complete', label: 'Power Solutions' },
  { value: 'Home & Ind.', label: 'Residential & Industrial Applications' },
  { value: 'Turnkey', label: 'Professional Installation' },
  { value: '24/7', label: 'Service & Maintenance Support' },
];

export const MARQUEE_ITEMS = [
  'Solar Power Systems (On-Grid · Off-Grid · Hybrid)',
  'Online UPS Systems (1kVA to 120kVA+ · Elnova · Microtek · Fuji · Emerson · APC)',
  'Servo Voltage Stabilizers (Hospitals · CNC · Manufacturing)',
  'Inverters & Home UPS (Pure Sine Wave · Heavy-Duty · Commercial)',
  'Batteries (SMF · Tubular · VRLA · Exide · Amaron · Quanta · Luminous)',
  'Isolation Transformers & CVT (Medical & Precision Protection)',
  'Installation · Commissioning · AMC · Preventive Care · Rentals',
];

export const IPS_PRODUCTS: ProductItem[] = [
  {
    id: 'solar-systems',
    num: '01',
    name: 'Solar Power Systems',
    category: 'solar',
    categoryLabel: 'Solar Energy',
    badge: 'On-Grid · Off-Grid · Hybrid',
    plainSummary:
      'Harness solar energy and reduce your dependence on conventional electricity.',
    howItHelps:
      'We help customers understand system requirements, select suitable equipment and plan solar installations across residential, commercial and industrial rooftops.',
    capacityLabel: 'Residential · Commercial · Industrial',
    image: '/images/solar-hybrid.jpg',
    listTitle: 'Solutions include',
    listItems: [
      'Residential Rooftop Solar Systems',
      'Commercial Solar Systems',
      'Industrial Solar Installations',
      'On-Grid Solar Systems',
      'Off-Grid Solar Systems',
      'Hybrid Solar Solutions',
      'Solar Inverters and Accessories',
    ],
    specs: [
      'System Types: On-Grid, Off-Grid & Hybrid Solar Solutions',
      'Applications: Residential Rooftop, Commercial & Industrial Plants',
      'Scope: Requirement assessment, equipment selection & installation',
      'Includes: Solar inverters, panels, mounting & accessories',
    ],
  },
  {
    id: 'online-ups',
    num: '02',
    name: 'Online UPS Systems',
    category: 'ups',
    categoryLabel: 'Critical Backup',
    badge: '1kVA to 120kVA+',
    plainSummary:
      'Reliable and continuous power protection for critical equipment and sensitive applications.',
    howItHelps:
      'True double-conversion Online UPS systems keep CT scanners, MRI units, labs, data centres and industrial automation running with zero interruption.',
    capacityLabel: '1kVA to 120kVA & Custom',
    image: '/images/hero-ups-room.jpg',
    listTitle: 'Applications',
    listItems: [
      'Hospitals and Diagnostic Centres',
      'CT Scan and MRI Equipment',
      'Laboratories',
      'IT Infrastructure and Data Centres',
      'Offices and Commercial Establishments',
      'Industrial Equipment',
    ],
    brandGroups: [
      {
        label: 'Available Online UPS Brands',
        brands: ['Elnova', 'Microtek', 'Fuji', 'Emerson', 'APC'],
      },
    ],
    specs: [
      'Available Capacities: 1kVA to 120kVA & project-specific configurations',
      'Brands: Elnova, Microtek, Fuji, Emerson, APC & other available makes',
      'Applications: Hospitals, CT/MRI, Labs, IT Data Centres & Industries',
      'Support: Installation, commissioning, AMC & rental availability',
    ],
  },
  {
    id: 'servo-stabilizer',
    num: '03',
    name: 'Servo Voltage Stabilizers',
    category: 'stabilizer',
    categoryLabel: 'Voltage Regulation',
    badge: 'Automatic Regulation',
    plainSummary:
      'Protect electrical equipment against voltage fluctuations with suitable automatic voltage regulation solutions.',
    howItHelps:
      'Available in different capacities and configurations according to load requirements—protecting CNC machines, diagnostic scanners and plant machinery.',
    capacityLabel: 'Load-Matched Capacities',
    image: '/images/power-conditioning.jpg',
    listTitle: 'Applications',
    listItems: [
      'Hospitals',
      'Manufacturing Industries',
      'CNC Machines',
      'Commercial Buildings',
      'Diagnostic Equipment',
      'Industrial Machinery',
    ],
    specs: [
      'Configurations: Single-phase & Three-phase according to load requirements',
      'Applications: Hospitals, Manufacturing, CNC, Commercial & Diagnostics',
      'Protection: Shields machinery against severe sags and surges',
      'Installation: Full site load evaluation & commissioning',
    ],
  },
  {
    id: 'inverters-home-ups',
    num: '04',
    name: 'Inverters & Home UPS',
    category: 'inverter-battery',
    categoryLabel: 'Power Backup',
    badge: 'Home & Commercial',
    plainSummary:
      'Dependable power backup solutions for residential and commercial applications.',
    howItHelps:
      'Clean pure sine-wave and heavy-duty inverters sized accurately for homes, offices, clinics and commercial showrooms.',
    capacityLabel: 'Home to High-Capacity',
    image: '/images/product-inverter-batteries.jpg',
    listTitle: 'Product range',
    listItems: [
      'Home UPS',
      'Pure Sine Wave Inverters',
      'Heavy-Duty Inverters',
      'Commercial Inverters',
      'Higher Capacity Inverters',
    ],
    brandGroups: [
      {
        label: 'Inverter Brands',
        brands: ['Exide', 'Amaron', 'Microtek', 'Luminous'],
      },
    ],
    specs: [
      'Range: Home UPS, Pure Sine Wave, Heavy-Duty & Higher Capacity',
      'Brands: Microtek, Luminous, Exide, Amaron & other available brands',
      'Applications: Residential homes, offices, shops & institutions',
      'Service: Installation, repairs, battery pairing & AMC',
    ],
  },
  {
    id: 'batteries',
    num: '05',
    name: 'Batteries',
    category: 'inverter-battery',
    categoryLabel: 'Energy Storage',
    badge: 'SMF · Tubular · VRLA',
    plainSummary:
      'Explore batteries for UPS systems, inverters and other power backup applications.',
    howItHelps:
      'Genuine OEM batteries across SMF, Tubular, VRLA, Industrial UPS, Inverter and Automotive categories, subject to availability.',
    capacityLabel: 'UPS · Inverter · Industrial',
    image: '/images/battery-banks.jpg',
    listTitle: 'Product categories',
    listItems: [
      'SMF Batteries',
      'Tubular Batteries',
      'VRLA Batteries',
      'Industrial UPS Batteries',
      'Inverter Batteries',
      'Automotive Batteries',
    ],
    brandGroups: [
      {
        label: 'Inverter & Tubular Battery Brands',
        brands: ['Exide', 'Amaron', 'Microtek', 'Luminous'],
      },
      {
        label: 'SMF Battery Brands',
        brands: ['Exide', 'Quanta'],
      },
    ],
    specs: [
      'Categories: SMF, Tubular, VRLA, Industrial UPS, Inverter & Automotive',
      'Brands: Exide, Amaron, Quanta, Luminous & Microtek (subject to availability)',
      'Services: Battery replacement, testing, buyback & scrap purchase',
      'Racking: Safe ventilated steel racks & copper interconnects',
    ],
  },
  {
    id: 'isolation-cvt',
    num: '06',
    name: 'Isolation Transformers & CVT',
    category: 'conditioning',
    categoryLabel: 'Electrical Protection',
    badge: 'Galvanic & Voltage Shield',
    plainSummary:
      'Electrical isolation and voltage conditioning solutions for sensitive electrical and electronic equipment.',
    howItHelps:
      'Isolates medical devices, laboratories and industrial machinery from spikes, common-mode noise and neutral-to-earth voltage issues.',
    capacityLabel: 'Medical & Industrial Grade',
    image: '/images/product-isolation-transformer.jpg',
    listTitle: 'Applications',
    listItems: [
      'Medical Equipment',
      'Diagnostic Centres',
      'Industrial Machinery',
      'Laboratories',
      'Commercial Electrical Systems',
    ],
    specs: [
      'Isolation Transformers: Complete primary-to-secondary galvanic isolation',
      'CVT: Instantaneous solid-state Constant Voltage Transformer conditioning',
      'Applications: Medical devices, diagnostics, labs & industrial systems',
      'Protection: Eliminates electrical spikes, surges & noise disturbances',
    ],
  },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'healthcare',
    title: 'Healthcare & Hospitals',
    description:
      'Reliable power protection for hospitals, diagnostic centres, laboratories and critical medical equipment.',
    solutions: [
      'Online UPS',
      'Isolation Transformers',
      'Servo Voltage Stabilizers',
      'UPS Battery Banks',
      'Preventive Maintenance',
    ],
    gradient: 'linear-gradient(170deg, #A8293F 0%, #7F0620 45%, #4F0210 100%)',
    image: '/images/hero-ups-room.jpg',
  },
  {
    id: 'industries',
    title: 'Industries & Manufacturing',
    description:
      'Power protection and voltage regulation solutions for industrial machinery and manufacturing operations.',
    solutions: [
      'Industrial Online UPS',
      'Three-Phase Servo Stabilizers',
      'Isolation Transformers',
      'Industrial Battery Banks',
      'Power Quality Solutions',
    ],
    gradient: 'linear-gradient(170deg, #4484E9 0%, #0745B4 45%, #021F6D 100%)',
    image: '/images/product-isolation-transformer.jpg',
  },
  {
    id: 'commercial',
    title: 'Commercial Establishments',
    description:
      'Reliable power backup and energy solutions for offices, shops, commercial buildings and business establishments.',
    solutions: [
      'Online UPS',
      'Inverters',
      'Servo Stabilizers',
      'Rooftop Solar Systems',
      'Battery Backup',
    ],
    gradient: 'linear-gradient(170deg, #5ED0DB 0%, #0FA6B4 45%, #008896 100%)',
    image: '/images/solar-hybrid.jpg',
  },
  {
    id: 'residential',
    title: 'Residential Customers',
    description:
      'Practical power backup and renewable energy solutions for homes and apartments.',
    solutions: [
      'Home UPS',
      'Inverters and Batteries',
      'Residential Rooftop Solar',
      'On-Grid Solar Systems',
      'Solar Energy Consultation',
    ],
    gradient: 'linear-gradient(170deg, #ED629D 0%, #D80B50 45%, #9C0035 100%)',
    image: '/images/product-inverter-batteries.jpg',
  },
  {
    id: 'institutional',
    title: 'Educational & Institutional Facilities',
    description:
      'Power backup and electrical protection for schools, colleges, offices and institutions.',
    solutions: [
      'Online UPS',
      'Inverters',
      'Batteries',
      'Voltage Stabilizers',
      'Maintenance Services',
    ],
    gradient: 'linear-gradient(170deg, #A2AB5A 0%, #74852F 45%, #4F6619 100%)',
    image: '/images/engineering-team.jpg',
  },
];

export const WHY_CHOOSE_ADVANTAGES: AdvantageItem[] = [
  {
    title: 'Complete Power Solutions',
    description: 'Multiple power backup, solar energy and voltage protection products from one provider.',
  },
  {
    title: 'Technical Expertise',
    description: 'Guidance in selecting suitable equipment based on load requirements and applications.',
  },
  {
    title: 'Quality Products',
    description: 'Access to established manufacturers and recognized product brands.',
  },
  {
    title: 'Professional Installation',
    description: 'Installation, commissioning and technical support for applicable systems.',
  },
  {
    title: 'After-Sales Service',
    description: 'Support for troubleshooting, repairs, maintenance and equipment servicing.',
  },
  {
    title: 'AMC & Preventive Maintenance',
    description: 'Maintenance support to help customers maintain equipment performance and reduce unexpected downtime.',
  },
  {
    title: 'Customer-Focused Approach',
    description: 'Practical recommendations based on customer requirements rather than unnecessary equipment specifications.',
  },
];

export const IPS_SERVICES_LIST: string[] = [
  'UPS Installation & Commissioning',
  'Solar System Installation',
  'Servo Stabilizer Installation',
  'UPS Repairs & Troubleshooting',
  'Inverter Repairs & Servicing',
  'Battery Replacement',
  'Comprehensive Annual Maintenance Contracts (AMC)',
  'Preventive Maintenance',
  'Extended Warranty Support',
  'UPS and Inverter Rental Services',
  'Battery Buyback and Scrap Purchase',
];

export const PROJECT_CATEGORIES: string[] = [
  'Online UPS Installations',
  'Servo Stabilizer Installations',
  'Isolation Transformer Installations',
  'Solar Rooftop Installations',
  'Industrial Power Solutions',
  'Battery Bank Installations',
];

export const PROJECT_HIGHLIGHTS: ProjectHighlight[] = [
  {
    id: 'proj-littlestar',
    title: '10kVA Online UPS with Isolation Transformer – Hospital Application',
    category: 'Online UPS Installations',
    location: 'Little Star Children Hospital, Kothagudem',
    capacity: '10 kVA Online UPS + Isolation + Exide Safe+ SMF',
    image: '/images/project-littlestar-hospital.jpg',
    preservePoster: true,
  },
  {
    id: 'proj-gowthami',
    title: '20kVA Online UPS System – Hospital Application',
    category: 'Online UPS Installations',
    location: 'Gowthami Multi Speciality Hospital, Armoor',
    capacity: '20 kVA 3-Phase Input / 1-Phase Output',
    image: '/images/project-gowthami-hospital.jpg',
    preservePoster: true,
  },
  {
    id: 'proj-60kva',
    title: '60kVA Online UPS with Isolation Transformer – Diagnostic Application',
    category: 'Isolation Transformer Installations',
    location: 'Diagnostic & Imaging Centre, Hyderabad',
    capacity: '60 kVA Online UPS + Isolation Transformer',
    image: '/images/hero-ups-room.jpg',
  },
  {
    id: 'proj-200kva',
    title: '200kVA Servo Voltage Stabilizer – Hospital Application',
    category: 'Servo Stabilizer Installations',
    location: 'Multi-Speciality Hospital Wing, Telangana',
    capacity: '200 kVA Three-Phase Servo Stabilizer',
    image: '/images/power-conditioning.jpg',
  },
  {
    id: 'proj-3kw-solar',
    title: '3kW On-Grid Solar Installation – Residential Application',
    category: 'Solar Rooftop Installations',
    location: 'Residential Rooftop, Hyderabad',
    capacity: '3 kW On-Grid Solar System',
    image: '/images/solar-hybrid.jpg',
  },
  {
    id: 'proj-battery-bank',
    title: 'Industrial SMF & Tubular Battery Bank Commissioning',
    category: 'Battery Bank Installations',
    location: 'Commercial & Healthcare Facilities',
    capacity: 'Multi-Tier Copper Interconnected Banks',
    image: '/images/battery-banks.jpg',
  },
];

export const BRAND_CATEGORIES = [
  {
    category: 'UPS & Inverters',
    brands: ['Microtek', 'Luminous', 'Exide', 'Amaron'],
    note: 'Home UPS, Pure Sine Wave, Heavy-Duty & Commercial Inverters, plus other available brands.',
  },
  {
    category: 'Batteries',
    brands: ['Exide', 'Amaron', 'Quanta', 'Luminous', 'Microtek'],
    note: 'SMF Batteries (Exide, Quanta), Tubular & Inverter Batteries (Exide, Amaron, Microtek, Luminous).',
  },
  {
    category: 'Online UPS',
    brands: ['Elnova', 'Microtek', 'Fuji', 'Emerson', 'APC'],
    note: '1kVA to 120kVA+ Online UPS and other available project configurations.',
  },
];

export const FAQS: FaqItem[] = [
  {
    category: 'General & Solar',
    question: 'What products does Integrated Power Systems offer?',
    answer:
      'IPS offers Online UPS, Servo Voltage Stabilizers, Solar Systems, Inverters, Batteries, Isolation Transformers and CVT solutions.',
  },
  {
    category: 'General & Solar',
    question: 'Does IPS provide solar installation services?',
    answer:
      'Yes. IPS provides solar system consultation, equipment supply and installation services for suitable residential and commercial applications—covering On-Grid, Off-Grid and Hybrid Solar solutions.',
  },
  {
    category: 'Online UPS & Stabilizers',
    question: 'Does IPS supply Online UPS for hospitals?',
    answer:
      'Yes. IPS provides Online UPS (1kVA to 120kVA+ including Elnova, Microtek, Fuji, Emerson and APC) and associated Isolation Transformer & battery protection solutions for hospitals, diagnostic centres, CT/MRI rooms and other critical applications.',
  },
  {
    category: 'Online UPS & Stabilizers',
    question: 'Does IPS provide industrial Servo Stabilizers?',
    answer:
      'Yes. IPS offers Servo Voltage Stabilizers for industrial and commercial applications—including CNC machines, manufacturing plants, diagnostic equipment and hospitals—based on electrical load requirements.',
  },
  {
    category: 'Batteries & Inverters',
    question: 'Which inverter and battery brands does IPS work with?',
    answer:
      'For Inverters and Inverter Batteries, IPS supplies Exide, Amaron, Microtek and Luminous. For SMF Batteries used in Online UPS systems and racks, we supply Exide and Quanta, subject to availability.',
  },
  {
    category: 'Service & Quotes',
    question: 'Does IPS provide UPS repair and maintenance?',
    answer:
      'Yes. IPS provides UPS troubleshooting, repair, preventive maintenance, battery replacement, extended warranty support, UPS/inverter rentals, battery buyback and AMC services, subject to equipment and service requirements.',
  },
  {
    category: 'Service & Quotes',
    question: 'How can I get a quotation?',
    answer:
      'Contact IPS through phone (+91 95336 47797 / +91 96527 42757), email (sales@upsbatterymart.com) or WhatsApp and share your product requirement, capacity and application details. Our team will assist with suitable options and quotations.',
  },
];
