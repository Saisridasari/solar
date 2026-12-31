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
  mancherialAddress:
    'Opp: Fire Station, D.No: 5-461 to 5-462, near Bpl X Road, Mancherial, Telangana 504208',
  googleMapsUrl: 'https://maps.app.goo.gl/qWAriTjsGQmfHnoV8',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Integrated+Power+Systems,+P+No:+889,+Asbestos+Colony,+Jagathgiri+Gutta,+Hyderabad+500037&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mancherialGoogleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Integrated+Power+Systems+Opp+Fire+Station+D.No+5-461+to+5-462+near+Bpl+X+Road+Mancherial+Telangana+504208',
  mancherialGoogleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Integrated+Power+Systems,+Opp+Fire+Station,+near+Bpl+X+Road,+Mancherial,+Telangana+504208&t=&z=16&ie=UTF8&iwloc=&output=embed',
  instagramUrl:
    'https://www.instagram.com/integratedpowersystems.ips?cnvx=MWpucXgwMnFkZGVweQ==',
  facebookUrl: 'https://www.facebook.com/share/1M8mp4wFc4/',
  hours: 'Call or WhatsApp for Product & Technical Support',
  visitingCardImage: '/images/ips-visiting-card-front.jpg',
  visitingCardBackImage: '/images/ips-visiting-card-back.jpg',
};

export interface BrandGroup {
  label: string;
  brands: string[];
}

export interface ProductSubSection {
  title: string;
  productCategories: string[];
  applications: string[];
  considerations?: string[];
}

export interface ProductItem {
  id: string;
  num: string;
  name: string;
  subtitle: string;
  category: 'solar' | 'ups' | 'stabilizer' | 'inverter-battery' | 'conditioning';
  categoryLabel: string;
  badge: string;
  plainSummary: string;
  howItHelps: string;
  capacityLabel: string;
  capacityRanges?: string[];
  image: string;
  listTitle: string;
  listItems: string[];
  applications: string[];
  relatedSolutionsTitle: string;
  relatedSolutions: string[];
  selectionConsiderations?: string[];
  brandGroups?: BrandGroup[];
  subSections?: ProductSubSection[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  whatsappSubject: string;
  specs: string[];
}

export interface IndustrySolution {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  solutions: string[];
  applications: string[];
  approach: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  gradient: string;
  image: string;
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface ServiceDetailItem {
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

export interface SafetySectionItem {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  protectionFeatures: string[];
  safetyConsiderationsTitle: string;
  safetyConsiderations: string[];
}

export const HERO_TRUST_INDICATORS = [
  { value: 'Complete', label: 'Power Solutions' },
  { value: 'Home & Ind.', label: 'Residential & Industrial Applications' },
  { value: 'End-to-End', label: 'Installation & Commissioning Support' },
  { value: 'Dedicated', label: 'Technical & Maintenance Support' },
];

export const HERO_SUPPORTING_SECTORS = [
  'Serving Hospitals',
  'Industries',
  'Commercial Establishments',
  'Institutions',
  'Residential Customers',
];

export const MARQUEE_ITEMS = [
  'Solar Power Systems (On-Grid · Off-Grid · Hybrid)',
  'Online UPS Systems (1kVA–3kVA · 5kVA–10kVA · 10kVA–120kVA+)',
  'Servo Voltage Stabilizers (Single-Phase · Three-Phase · Air & Oil-Cooled)',
  'Inverters & Home UPS (600VA–1100VA · 1400VA–2000VA+)',
  'Batteries (SMF · Tubular · VRLA · Exide · Amaron · Quanta · Luminous)',
  'Isolation Transformers & CVT (Electrical Isolation & Voltage Conditioning)',
  'Installation · Commissioning · AMC · Preventive Maintenance · Rental',
];

export const IPS_PRODUCTS: ProductItem[] = [
  {
    id: 'solar-systems',
    num: '01',
    name: 'Solar Power Systems',
    subtitle: 'Reliable Solar Energy Solutions for Homes, Businesses & Industries',
    category: 'solar',
    categoryLabel: 'Solar Energy',
    badge: 'On-Grid · Off-Grid · Hybrid',
    plainSummary:
      'Harness solar energy with suitable rooftop solar solutions designed to support energy savings and reduce dependence on conventional electricity.',
    howItHelps:
      'IPS provides solar power solutions for residential, commercial and industrial applications, including system selection, installation and commissioning support.',
    capacityLabel: 'Residential · Commercial · Industrial',
    image: '/images/ips-complete-solutions.jpg',
    listTitle: 'Product categories',
    listItems: [
      'Residential Rooftop Solar Systems',
      'Commercial Solar Systems',
      'Industrial Solar Installations',
      'On-Grid Solar Systems',
      'Off-Grid Solar Systems',
      'Hybrid Solar Solutions',
      'Solar Inverters and Accessories',
    ],
    applications: [
      'Independent Houses and Apartments',
      'Commercial Buildings and Offices',
      'Hospitals and Institutions',
      'Manufacturing Units',
      'Industrial Establishments',
    ],
    relatedSolutionsTitle: 'Solar services',
    relatedSolutions: [
      'Solar System Design & Capacity Selection',
      'Solar Installation & Commissioning',
      'On-Grid Solar System Installation',
      'Solar Inverter Solutions',
      'Solar System Maintenance & Support',
    ],
    primaryCtaLabel: 'Explore Solar Solutions',
    secondaryCtaLabel: 'Request Solar Quotation',
    whatsappSubject: 'Solar Power Systems quotation',
    specs: [
      'Categories: Residential, Commercial & Industrial Rooftop (On-Grid, Off-Grid & Hybrid)',
      'Applications: Houses, Apartments, Offices, Hospitals, Institutions & Manufacturing',
      'Services: System design, capacity selection, installation, commissioning & support',
      'Note: Exact specifications and warranty vary by manufacturer and model',
    ],
  },
  {
    id: 'online-ups',
    num: '02',
    name: 'Online UPS Systems',
    subtitle: 'Uninterrupted Power Protection for Critical Applications',
    category: 'ups',
    categoryLabel: 'Critical Backup',
    badge: '1kVA–120kVA+',
    plainSummary:
      'Online UPS systems provide continuous and reliable power backup for critical electrical and electronic equipment.',
    howItHelps:
      'They help protect sensitive loads against power interruptions and supply disturbances across hospitals, diagnostic centres, laboratories, IT infrastructure and industries.',
    capacityLabel: '1kVA–3kVA · 5kVA–10kVA · 10kVA–120kVA+',
    capacityRanges: ['1kVA–3kVA', '5kVA–10kVA', '10kVA–120kVA and higher (based on requirements)'],
    image: '/images/install-elnova-industrial-twin-rack.jpg',
    listTitle: 'Product categories',
    listItems: [
      'Single-Phase Online UPS Systems',
      'Three-Phase Online UPS Systems',
      'High-Capacity Industrial UPS Systems',
      'Tower-Type Online UPS Systems',
      'Rack-Mount Online UPS Systems (where available)',
      'UPS Battery Banks',
      'Online UPS with Isolation Transformer Configurations',
    ],
    applications: [
      'Hospitals and Diagnostic Centres',
      'CT Scan and MRI Equipment',
      'Medical and Laboratory Equipment',
      'IT Infrastructure and Data Centres',
      'Offices and Commercial Establishments',
      'Industrial Machinery and Critical Equipment',
    ],
    relatedSolutionsTitle: 'Technical solutions',
    relatedSolutions: [
      'UPS Capacity Selection',
      'Battery Bank Configuration',
      'Isolation Transformer Integration',
      'Installation & Commissioning',
      'UPS Repairs and Maintenance',
      'Annual Maintenance Contracts (AMC)',
    ],
    brandGroups: [
      {
        label: 'Supplied Online UPS Brands',
        brands: ['Elnova', 'Microtek', 'Fuji', 'APC', 'Emerson'],
      },
    ],
    primaryCtaLabel: 'Explore Online UPS Solutions',
    secondaryCtaLabel: 'Request UPS Quotation',
    whatsappSubject: 'Online UPS Systems quotation',
    specs: [
      'Capacity ranges: 1kVA–3kVA, 5kVA–10kVA, 10kVA–120kVA and higher based on requirements',
      'Brands: Elnova, Microtek, Fuji, APC & Emerson (subject to model availability)',
      'Applications: Hospitals, CT/MRI, Medical Labs, Data Centres, Offices & Industries',
      'Technical solutions: Load selection, battery bank configuration, installation & AMC',
    ],
  },
  {
    id: 'servo-stabilizer',
    num: '03',
    name: 'Servo Voltage Stabilizers',
    subtitle: 'Advanced Voltage Regulation for Electrical Equipment Protection',
    category: 'stabilizer',
    categoryLabel: 'Voltage Regulation',
    badge: 'Single & Three-Phase',
    plainSummary:
      'Voltage fluctuations can affect the performance and reliability of electrical and electronic equipment.',
    howItHelps:
      'Servo Voltage Stabilizers help maintain stable output voltage under varying input supply conditions for healthcare, manufacturing, commercial and industrial sites.',
    capacityLabel: 'Different kVA Capacities',
    capacityRanges: ['Single-Phase & Three-Phase configurations matched to connected load & voltage range'],
    image: '/images/ips-complete-solutions.jpg',
    listTitle: 'Product categories',
    listItems: [
      'Single-Phase Servo Voltage Stabilizers',
      'Three-Phase Servo Voltage Stabilizers',
      'Air-Cooled Servo Stabilizers',
      'Oil-Cooled Servo Stabilizers',
      'Industrial Servo Voltage Stabilizers',
      'Special-Application Voltage Regulation Solutions',
    ],
    applications: [
      'Hospitals and Medical Equipment',
      'Diagnostic Centres',
      'CNC Machines',
      'Manufacturing Industries',
      'Industrial Machinery',
      'Commercial Buildings',
      'Printing and Processing Equipment',
    ],
    relatedSolutionsTitle: 'Selection considerations',
    relatedSolutions: [
      'Connected Load Capacity',
      'Input Voltage Range',
      'Required Output Voltage',
      'Single-Phase or Three-Phase Supply',
      'Load Characteristics',
      'Operating Environment',
    ],
    selectionConsiderations: [
      'Connected Load Capacity',
      'Input Voltage Range',
      'Required Output Voltage',
      'Single-Phase or Three-Phase Supply',
      'Load Characteristics',
      'Operating Environment',
    ],
    primaryCtaLabel: 'Explore Servo Stabilizers',
    secondaryCtaLabel: 'Request Capacity Recommendation',
    whatsappSubject: 'Servo Voltage Stabilizer capacity recommendation',
    specs: [
      'Configurations: Air-Cooled & Oil-Cooled, Single-Phase & Three-Phase',
      'Applications: Hospitals, Diagnostic Centres, CNC, Manufacturing & Commercial Buildings',
      'Selection basis: Connected load, input/output voltage range, phase & environment',
      'Note: Protection features vary by manufacturer, model and configuration',
    ],
  },
  {
    id: 'inverters-home-ups',
    num: '04',
    name: 'Inverters & Home UPS',
    subtitle: 'Dependable Power Backup for Homes & Commercial Applications',
    category: 'inverter-battery',
    categoryLabel: 'Power Backup',
    badge: 'Home & Commercial',
    plainSummary:
      'IPS offers reliable inverter and Home UPS solutions designed to provide backup power during electricity interruptions.',
    howItHelps:
      'We help identify suitable inverter systems based on connected load and required backup duration across homes, offices and retail establishments.',
    capacityLabel: '600VA–2000VA+',
    capacityRanges: [
      '600VA–1100VA Home UPS',
      '1400VA–2000VA Heavy-Duty Home UPS',
      'Higher-Capacity Inverter Systems based on requirements',
    ],
    image: '/images/install-elnova-exide-2tier.jpg',
    listTitle: 'Product categories',
    listItems: [
      'Home UPS Systems',
      'Pure Sine Wave Inverters',
      'Heavy-Duty Home UPS',
      'Residential Inverters',
      'Commercial Inverters',
      'Higher-Capacity Inverter Systems',
    ],
    applications: [
      'Residential Houses and Apartments',
      'Home Offices',
      'Small Commercial Establishments',
      'Shops and Retail Outlets',
      'Essential Household Appliances',
    ],
    relatedSolutionsTitle: 'Related solutions',
    relatedSolutions: [
      'Inverter Selection and Load Assessment',
      'Battery Compatibility and Selection',
      'Inverter Installation',
      'Battery Replacement',
      'Repairs and Servicing',
    ],
    brandGroups: [
      {
        label: 'Supplied Inverter & Home UPS Brands',
        brands: ['Exide', 'Amaron', 'Microtek', 'Luminous'],
      },
    ],
    primaryCtaLabel: 'Explore Inverters & Home UPS',
    secondaryCtaLabel: 'Request Quotation',
    whatsappSubject: 'Inverters & Home UPS quotation',
    specs: [
      'Capacity ranges: 600VA–1100VA, 1400VA–2000VA Heavy-Duty & Higher-Capacity Systems',
      'Brands: Exide, Amaron, Microtek & Luminous (subject to availability)',
      'Applications: Houses, Apartments, Home Offices, Shops & Commercial Establishments',
      'Support: Load assessment, battery pairing, installation, replacement & servicing',
    ],
  },
  {
    id: 'batteries',
    num: '05',
    name: 'Batteries',
    subtitle: 'Reliable Battery Solutions for UPS, Inverters & Automotive Applications',
    category: 'inverter-battery',
    categoryLabel: 'Energy Storage',
    badge: 'SMF · Tubular · VRLA',
    plainSummary:
      'Selecting the right battery capacity and configuration is essential for dependable performance and suitable backup duration.',
    howItHelps:
      'IPS offers batteries for Online UPS systems, Home UPS, inverters and automotive applications across verified OEM brands, subject to availability.',
    capacityLabel: '7Ah–42Ah SMF · 65Ah–200Ah Tubular',
    capacityRanges: [
      'SMF capacities: 7Ah | 12Ah | 18Ah | 26Ah | 42Ah',
      'Tubular and inverter battery capacities: 65Ah | 100Ah | 150Ah | 200Ah',
    ],
    image: '/images/install-quanta-battery-bank.jpg',
    listTitle: 'Product categories',
    listItems: [
      'SMF Batteries',
      'Tubular Batteries',
      'VRLA Batteries',
      'Industrial UPS Batteries',
      'Inverter Batteries',
      'Automotive Batteries',
    ],
    applications: [
      'Online UPS Battery Banks',
      'Home UPS and Inverters',
      'Commercial Power Backup',
      'Industrial UPS Systems',
      'Automotive Applications',
    ],
    relatedSolutionsTitle: 'Battery services',
    relatedSolutions: [
      'Battery Selection and Capacity Recommendation',
      'UPS Battery Bank Configuration',
      'Battery Installation and Replacement',
      'Battery Health Inspection',
      'Battery Buyback and Scrap Purchase',
    ],
    brandGroups: [
      {
        label: 'SMF Battery Brands',
        brands: ['Exide', 'Quanta'],
      },
      {
        label: 'Tubular & Inverter Battery Brands',
        brands: ['Exide', 'Amaron', 'Luminous'],
      },
    ],
    primaryCtaLabel: 'Explore Battery Range',
    secondaryCtaLabel: 'Check Battery Availability',
    whatsappSubject: 'Battery capacity & availability enquiry',
    specs: [
      'SMF Capacities: 7Ah, 12Ah, 18Ah, 26Ah, 42Ah (Exide, Quanta)',
      'Tubular & Inverter Capacities: 65Ah, 100Ah, 150Ah, 200Ah (Exide, Amaron, Luminous)',
      'Services: Selection, UPS bank configuration, installation, health checks & buyback',
      'Note: Capacities, models and warranty terms depend on brand & application',
    ],
  },
  {
    id: 'isolation-cvt',
    num: '06',
    name: 'Isolation Transformers & CVT',
    subtitle: 'Electrical Isolation & Voltage Conditioning Solutions',
    category: 'conditioning',
    categoryLabel: 'Electrical Protection',
    badge: 'Isolation & Conditioning',
    plainSummary:
      'Sensitive electrical and electronic equipment requires appropriate power quality and electrical protection.',
    howItHelps:
      'Isolation Transformers and Constant Voltage Transformers (CVT) are used in medical, laboratory and industrial applications requiring electrical isolation or improved voltage stability.',
    capacityLabel: 'Medical & Industrial Grade',
    image: '/images/project-littlestar-hospital.jpg',
    listTitle: 'Product categories',
    listItems: [
      'Single-Phase Isolation Transformers',
      'Three-Phase Isolation Transformers',
      'Medical & Industrial Isolation Transformers',
      'Single-Phase & Three-Phase CVT',
      'Constant Voltage Solutions for Sensitive Equipment',
    ],
    applications: [
      'CT Scan and MRI Facilities',
      'Hospitals, Diagnostic Centres & Laboratories',
      'Medical & Diagnostic Equipment',
      'Industrial Machinery & Control Systems',
      'Sensitive Electrical & Electronic Equipment',
    ],
    relatedSolutionsTitle: 'Selection considerations',
    relatedSolutions: [
      'Transformer Capacity (kVA)',
      'Input and Output Voltage',
      'Single-Phase or Three-Phase Configuration',
      'Isolation Requirements',
      'Connected Load & Installation Environment',
    ],
    selectionConsiderations: [
      'Transformer Capacity (kVA)',
      'Input and Output Voltage',
      'Single-Phase or Three-Phase Configuration',
      'Isolation Requirements',
      'Connected Load',
      'Installation Environment',
    ],
    subSections: [
      {
        title: 'A. Isolation Transformers',
        productCategories: [
          'Single-Phase Isolation Transformers',
          'Three-Phase Isolation Transformers',
          'Medical Isolation Transformers',
          'Industrial Isolation Transformers',
          'Special-Application Isolation Transformers',
        ],
        applications: [
          'CT Scan and MRI Facilities',
          'Hospitals and Diagnostic Centres',
          'Medical Equipment',
          'Laboratories',
          'Industrial Machinery',
          'Sensitive Electrical and Electronic Equipment',
        ],
        considerations: [
          'Transformer Capacity (kVA)',
          'Input and Output Voltage',
          'Single-Phase or Three-Phase Configuration',
          'Isolation Requirements',
          'Connected Load',
          'Installation Environment',
        ],
      },
      {
        title: 'B. Constant Voltage Transformers (CVT)',
        productCategories: [
          'Single-Phase CVT',
          'Three-Phase CVT',
          'Constant Voltage Solutions for Sensitive Equipment',
        ],
        applications: [
          'Diagnostic Equipment',
          'Laboratory Instruments',
          'Sensitive Electronic Equipment',
          'Industrial Control Systems',
          'Specialised Electrical Applications',
        ],
      },
    ],
    primaryCtaLabel: 'Explore Isolation Transformers & CVT',
    secondaryCtaLabel: 'Request Technical Consultation',
    whatsappSubject: 'Isolation Transformers & CVT technical consultation',
    specs: [
      'Isolation Transformers: Single-Phase, Three-Phase, Medical & Industrial models',
      'CVT Range: Single-Phase & Three-Phase Constant Voltage Transformers',
      'Selection basis: kVA capacity, input/output voltage, phase, load & environment',
      'Note: Exact features vary by manufacturer, model and site configuration',
    ],
  },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'healthcare',
    num: '01',
    title: 'Healthcare & Hospitals',
    subtitle: 'Reliable Power Protection for Critical Healthcare Applications',
    description:
      'Hospitals and healthcare facilities depend on reliable power systems to support critical medical equipment, diagnostic facilities and essential hospital operations. IPS provides suitable power backup and electrical protection solutions for hospitals, diagnostic centres, laboratories and healthcare establishments.',
    solutions: [
      'Online UPS Systems',
      'Isolation Transformers',
      'Servo Voltage Stabilizers',
      'UPS Battery Banks',
      'Electrical Power Protection Solutions',
      'Preventive Maintenance & AMC',
    ],
    applications: [
      'CT Scan and MRI Facilities',
      'Diagnostic Centres and Laboratories',
      'Operation Theatres',
      'Critical Medical Equipment',
      'Hospital IT Infrastructure',
      'Healthcare Electrical Systems',
    ],
    approach:
      'We help healthcare customers identify suitable UPS capacities, battery bank configurations, isolation transformer requirements and voltage regulation solutions based on equipment specifications and electrical load requirements. Our installation, commissioning and maintenance support helps customers maintain dependable power systems.',
    primaryCtaLabel: 'Explore Healthcare Solutions',
    secondaryCtaLabel: 'Get a Free Consultation',
    gradient: 'linear-gradient(170deg, #1E6FE8 0%, #0B1B3A 100%)',
    image: '/images/install-elnova-exide-powersafe.jpg',
  },
  {
    id: 'industries',
    num: '02',
    title: 'Industries & Manufacturing',
    subtitle: 'Reliable Power & Voltage Protection for Industrial Operations',
    description:
      'Industrial operations require stable voltage and dependable power backup to support machinery, production equipment and essential electrical systems. IPS offers industrial power backup and voltage regulation solutions designed around machinery loads, operating conditions and specific industrial requirements.',
    solutions: [
      'Industrial Online UPS Systems',
      'Three-Phase Servo Voltage Stabilizers',
      'Isolation Transformers',
      'Industrial Battery Banks',
      'Voltage Regulation Solutions',
      'Electrical Power Protection Systems',
    ],
    applications: [
      'Manufacturing Industries',
      'CNC Machines',
      'Industrial Automation',
      'Production Lines',
      'Electrical Control Systems',
      'Industrial Machinery',
      'Processing and Manufacturing Equipment',
    ],
    approach:
      'We assist industrial customers in selecting appropriate UPS systems, Servo Voltage Stabilizers, Isolation Transformers and battery configurations according to connected loads and electrical requirements. Our support includes product selection, installation, commissioning, troubleshooting and preventive maintenance.',
    primaryCtaLabel: 'Explore Industrial Solutions',
    secondaryCtaLabel: 'Request Technical Consultation',
    gradient: 'linear-gradient(170deg, #13254A 0%, #0745B4 100%)',
    image: '/images/install-elnova-industrial-twin-rack.jpg',
  },
  {
    id: 'commercial',
    num: '03',
    title: 'Commercial Establishments',
    subtitle: 'Dependable Power Solutions for Business Continuity',
    description:
      'Commercial establishments require reliable power backup and voltage protection to support daily business operations, electronic equipment and essential infrastructure. IPS provides practical power backup, voltage regulation and solar energy solutions for commercial buildings and business facilities.',
    solutions: [
      'Online UPS Systems',
      'Home UPS & Inverters',
      'Servo Voltage Stabilizers',
      'SMF & Tubular Batteries',
      'Commercial Rooftop Solar Systems',
      'Isolation Transformers',
    ],
    applications: [
      'Corporate Offices',
      'Shopping Complexes',
      'Hotels and Restaurants',
      'Retail Establishments',
      'Commercial Buildings',
      'Business IT Infrastructure',
      'Small and Medium Enterprises',
    ],
    approach:
      'We help businesses identify suitable power backup systems, battery configurations, voltage stabilizers and solar solutions based on operational requirements. Our focus is to provide practical solutions supported by installation assistance, commissioning and maintenance services.',
    primaryCtaLabel: 'Explore Commercial Solutions',
    secondaryCtaLabel: 'Get a Free Consultation',
    gradient: 'linear-gradient(170deg, #005CB9 0%, #0B1B3A 100%)',
    image: '/images/install-elnova-4tier-bank.jpg',
  },
  {
    id: 'residential',
    num: '04',
    title: 'Residential Customers',
    subtitle: 'Reliable Power Backup & Solar Solutions for Your Home',
    description:
      'Homes and apartments require dependable power backup for essential appliances, lighting, fans, electronic devices and everyday household requirements. IPS offers residential power backup and solar energy solutions designed to meet different household loads and backup expectations.',
    solutions: [
      'Home UPS Systems',
      'Pure Sine Wave Inverters',
      'Tubular Batteries',
      'SMF Batteries',
      'Residential Rooftop Solar Systems',
      'On-Grid Solar Systems',
      'Off-Grid Solar Solutions',
    ],
    applications: [
      'Independent Houses',
      'Apartments and Residential Complexes',
      'Home Offices',
      'Essential Household Appliances',
      'Residential Rooftop Solar Installations',
      'Battery Replacement Requirements',
    ],
    approach:
      'We help homeowners select suitable inverter capacities, battery combinations and rooftop solar configurations based on household electricity consumption, connected load and backup requirements. From product selection to installation and after-sales support, IPS aims to provide dependable residential power solutions.',
    primaryCtaLabel: 'Explore Home Solutions',
    secondaryCtaLabel: 'WhatsApp IPS',
    gradient: 'linear-gradient(170deg, #F36F21 0%, #B94104 100%)',
    image: '/images/install-elnova-exide-2tier.jpg',
  },
  {
    id: 'institutional',
    num: '05',
    title: 'Educational & Institutional Facilities',
    subtitle: 'Dependable Power Protection for Educational & Institutional Infrastructure',
    description:
      'Schools, colleges and institutions depend on reliable electricity to support computer laboratories, administrative operations, electronic equipment and essential infrastructure. IPS offers suitable power backup, voltage regulation and battery solutions for educational and institutional establishments.',
    solutions: [
      'Online UPS Systems',
      'Home UPS & Inverters',
      'SMF & Tubular Batteries',
      'Servo Voltage Stabilizers',
      'Isolation Transformers',
      'Preventive Maintenance & AMC',
    ],
    applications: [
      'Schools and Colleges',
      'Computer Laboratories',
      'Educational Campuses',
      'Administrative Offices',
      'Institutional Buildings',
      'Laboratory Equipment',
      'IT Infrastructure',
    ],
    approach:
      'We assist educational and institutional customers in identifying suitable power backup capacities, battery configurations and voltage protection equipment based on their electrical requirements. Our services include product supply, installation, commissioning, repairs and maintenance support.',
    primaryCtaLabel: 'Explore Institutional Solutions',
    secondaryCtaLabel: 'Get a Free Consultation',
    gradient: 'linear-gradient(170deg, #334155 0%, #0B1B3A 100%)',
    image: '/images/install-elnova-dual-bay-rack.jpg',
  },
];

export const WHY_CHOOSE_ADVANTAGES: AdvantageItem[] = [
  {
    title: 'Complete Power Solutions',
    description:
      'A comprehensive range of UPS systems, stabilizers, batteries, inverters, solar systems and electrical protection equipment under one roof.',
  },
  {
    title: 'Application-Based Recommendations',
    description:
      'We understand electrical load, equipment requirements and operating conditions before suggesting suitable products and configurations.',
  },
  {
    title: 'Products from Established Brands',
    description:
      'We offer products from recognised manufacturers across UPS, inverter, battery, stabilizer and solar categories.',
  },
  {
    title: 'Installation & Commissioning Support',
    description:
      'Assistance with equipment installation, system integration, commissioning and operational requirements.',
  },
  {
    title: 'Technical & Maintenance Support',
    description:
      'Repair services, preventive maintenance, Comprehensive AMC and extended warranty support.',
  },
  {
    title: 'Customer-Focused Approach',
    description:
      'We aim to build long-term relationships through transparent communication, practical recommendations and dependable support.',
  },
];

export const IPS_SERVICES_DETAILS: ServiceDetailItem[] = [
  {
    title: 'UPS Installation & Commissioning',
    description: 'Installation, system configuration and commissioning support for different Online UPS applications.',
  },
  {
    title: 'Solar System Installation',
    description: 'Installation and commissioning support for suitable residential, commercial and industrial solar systems.',
  },
  {
    title: 'Servo Stabilizer Installation',
    description: 'Installation and commissioning of voltage stabilizers based on connected loads and electrical requirements.',
  },
  {
    title: 'UPS Repairs & Troubleshooting',
    description: 'Technical inspection, fault identification and repair support for UPS systems.',
  },
  {
    title: 'Inverter Repairs & Servicing',
    description: 'Troubleshooting and maintenance support for residential and commercial inverter systems.',
  },
  {
    title: 'Battery Replacement',
    description: 'Battery inspection, selection, replacement and installation for UPS and inverter applications.',
  },
  {
    title: 'Comprehensive Annual Maintenance Contracts (AMC)',
    description: 'Maintenance agreements providing scheduled technical support and servicing according to agreed AMC terms.',
  },
  {
    title: 'Preventive Maintenance',
    description: 'Scheduled equipment inspections to assess system condition, battery health, electrical connections and operating parameters.',
  },
  {
    title: 'Extended Warranty Support',
    description: 'Additional warranty coverage and support according to applicable product and service terms.',
  },
  {
    title: 'UPS & Inverter Rental Services',
    description: 'Rental power backup solutions for suitable temporary and operational requirements.',
  },
  {
    title: 'Battery Buyback & Scrap Purchase',
    description: 'Battery buyback and scrap purchasing services subject to applicable conditions.',
  },
];

export const IPS_SERVICES_LIST: string[] = IPS_SERVICES_DETAILS.map((s) => s.title);

export const PROJECT_CATEGORIES: string[] = [
  'Online UPS Installations',
  'Servo Voltage Stabilizer Installations',
  'Isolation Transformer Installations',
  'Solar Rooftop Installations',
  'UPS Battery Bank Installations',
];

export const PROJECT_CATEGORY_SUMMARIES = [
  {
    title: 'Online UPS Installations',
    description:
      'Power backup installations for hospitals, diagnostic centres, commercial establishments and industrial applications.',
  },
  {
    title: 'Servo Voltage Stabilizer Installations',
    description:
      'Voltage regulation solutions for hospitals, manufacturing units and industrial machinery.',
  },
  {
    title: 'Isolation Transformer Installations',
    description:
      'Electrical isolation solutions for selected medical, diagnostic and industrial applications.',
  },
  {
    title: 'Solar Rooftop Installations',
    description:
      'Residential and commercial rooftop solar projects designed to customer requirements.',
  },
  {
    title: 'UPS Battery Bank Installations',
    description:
      'Battery bank supply, configuration, installation and replacement for different UPS and inverter applications.',
  },
];

export const PROJECT_HIGHLIGHTS: ProjectHighlight[] = [
  {
    id: 'install-elnova-industrial-twin',
    title: 'Industrial Elnova Online UPS & Twin Multi-Tier SMF Battery Racks',
    category: 'Online UPS Installations',
    location: 'Industrial Facility · Telangana',
    capacity: 'Elnova Online UPS + Twin SMF Racks',
    image: '/images/install-elnova-industrial-twin-rack.jpg',
  },
  {
    id: 'install-elnova-exide-powersafe',
    title: 'Dual Elnova Online UPS with Exide Powersafe Plus SMF Bank',
    category: 'Online UPS Installations',
    location: 'Commercial / Healthcare Site · Telangana',
    capacity: 'Elnova Online UPS + Exide Powersafe Plus',
    image: '/images/install-elnova-exide-powersafe.jpg',
  },
  {
    id: 'install-quanta-bank',
    title: 'Heavy-Duty Amaron Quanta SMF Battery Bank Installation',
    category: 'UPS Battery Bank Installations',
    location: 'Industrial Battery Room · Telangana',
    capacity: 'Amaron Quanta SMF Rack',
    image: '/images/install-quanta-battery-bank.jpg',
  },
  {
    id: 'install-elnova-4tier',
    title: 'Elnova Online UPS with 4-Tier SMF Battery Rack & Switchgear',
    category: 'Online UPS Installations',
    location: 'Healthcare / Commercial Site · Telangana',
    capacity: 'Elnova Online UPS + 4-Tier Rack',
    image: '/images/install-elnova-4tier-bank.jpg',
  },
  {
    id: 'install-elnova-exide-2tier',
    title: 'Elnova Online UPS & 2-Tier Exide SMF Battery Bank',
    category: 'Online UPS Installations',
    location: 'Diagnostic / Office Room · Telangana',
    capacity: 'Elnova Online UPS + Exide SMF Rack',
    image: '/images/install-elnova-exide-2tier.jpg',
  },
  {
    id: 'install-elnova-dual-bay',
    title: 'Elnova Online UPS with Dual-Bay 4-Tier SMF Battery Bank & DB',
    category: 'UPS Battery Bank Installations',
    location: 'Critical Load Room · Telangana',
    capacity: 'Elnova UPS + Dual-Bay SMF Rack',
    image: '/images/install-elnova-dual-bay-rack.jpg',
  },
  {
    id: 'install-elnova-exide-4tier',
    title: 'Elnova Online UPS Paired with 4-Tier Exide Battery Bank',
    category: 'UPS Battery Bank Installations',
    location: 'Installed Backup Site · Telangana',
    capacity: 'Elnova Online UPS + 4-Tier Exide Bank',
    image: '/images/install-elnova-exide-4tier.jpg',
  },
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
];

export const BRAND_CATEGORIES = [
  {
    category: 'Online UPS Systems',
    brands: ['Elnova', 'Microtek', 'Fuji', 'APC', 'Emerson'],
    note: 'Available in 1kVA–3kVA, 5kVA–10kVA, and 10kVA–120kVA+ configurations, subject to model availability.',
  },
  {
    category: 'Inverters & Home UPS',
    brands: ['Exide', 'Amaron', 'Microtek', 'Luminous'],
    note: 'Home UPS, Pure Sine Wave Inverters, Heavy-Duty Home UPS and higher-capacity inverter systems.',
  },
  {
    category: 'Batteries',
    brands: ['Exide', 'Amaron', 'Quanta', 'Luminous'],
    note: 'SMF Batteries (Exide, Quanta) and Tubular & Inverter Batteries (Exide, Amaron, Luminous), subject to availability.',
  },
];

export const SAFETY_SECTIONS: SafetySectionItem[] = [
  {
    num: '01',
    title: 'Online UPS Protection & Bypass Safety',
    subtitle: 'Reliable Power Backup with Appropriate Protection Features',
    description:
      'Online UPS systems provide continuous power to connected critical equipment during normal operation and mains power interruptions. Depending on the manufacturer, model and configuration, protection features may include overload protection, short-circuit protection, static bypass, battery monitoring and input/output voltage protection.',
    protectionFeatures: [
      'Overload Protection',
      'Short-Circuit Protection',
      'Input Voltage Protection',
      'Output Voltage Protection',
      'Battery Protection and Monitoring',
      'Static Bypass Protection',
      'Overtemperature Protection',
      'Low Battery and Battery Fault Indications',
    ],
    safetyConsiderationsTitle: 'Safety Considerations / Applications',
    safetyConsiderations: [
      'Select the appropriate UPS capacity for the connected load.',
      'Maintain suitable battery bank configurations.',
      'Use correctly rated input and output protection devices.',
      'Ensure proper earthing and electrical connections.',
      'Maintain adequate ventilation around UPS equipment.',
      'Follow manufacturer operating and maintenance instructions.',
    ],
  },
  {
    num: '02',
    title: 'Battery Bank Safety & Installation Practices',
    subtitle: 'Safe Battery Installation for Reliable Power Backup',
    description:
      'Proper battery selection, installation and maintenance are essential for safe and dependable UPS and inverter operation. IPS focuses on appropriate battery sizing, correct polarity, suitable DC protection, secure interconnections, adequate ventilation where required and proper installation practices.',
    protectionFeatures: [
      'Correct Battery Capacity and Configuration',
      'Suitable DC Fuses or Circuit Breakers',
      'Proper Cable Sizing and Termination',
      'Correct Battery Polarity',
      'Adequate Ventilation According to Battery Type',
      'Protection Against Accidental Short Circuits',
      'Secure Battery Connections',
      'Regular Battery Inspection',
    ],
    safetyConsiderationsTitle: 'Safety Considerations / Applications',
    safetyConsiderations: [
      'Inspect battery terminals and connections.',
      'Monitor battery condition and performance.',
      'Check for swelling, leakage or physical damage.',
      'Maintain appropriate charging parameters.',
      'Follow manufacturer-recommended maintenance procedures.',
      'Replace batteries according to condition and manufacturer guidelines.',
    ],
  },
  {
    num: '03',
    title: 'Servo Voltage Stabilizer Protection',
    subtitle: 'Voltage Regulation for Electrical Equipment Protection',
    description:
      'Servo Voltage Stabilizers help maintain stable output voltage when the incoming power supply fluctuates. Depending on the model and configuration, protection features may include high-voltage cut-off, low-voltage cut-off, overload protection, short-circuit protection, thermal protection and phase-failure protection for applicable three-phase models.',
    protectionFeatures: [
      'High-Voltage Protection',
      'Low-Voltage Protection',
      'Overload Protection',
      'Short-Circuit Protection',
      'Thermal Protection',
      'Phase-Failure Protection, where applicable',
      'Input and Output Voltage Monitoring',
    ],
    safetyConsiderationsTitle: 'Safety Considerations / Applications',
    safetyConsiderations: [
      'Select suitable stabilizer capacity based on connected load.',
      'Check input and output voltage requirements.',
      'Ensure correct cable sizing.',
      'Maintain proper earthing.',
      'Provide adequate ventilation.',
      'Follow manufacturer installation and operating instructions.',
    ],
  },
  {
    num: '04',
    title: 'Isolation Transformer Safety',
    subtitle: 'Electrical Isolation & Installation Safety',
    description:
      'Isolation Transformers provide electrical separation between the input supply and connected equipment through transformer isolation. They are used in suitable electrical installations to support equipment protection and electrical safety.',
    protectionFeatures: [
      'Correct Transformer Capacity Selection',
      'Appropriate Insulation Rating',
      'Proper Earthing and Bonding',
      'Suitable Input and Output Protection',
      'Correct Neutral and Earth Arrangement',
      'Proper Cable Selection',
      'Safe Equipment Installation',
      'Compliance with Applicable Electrical Installation Requirements',
    ],
    safetyConsiderationsTitle: 'Safety Considerations / Applications',
    safetyConsiderations: [
      'Hospitals and Healthcare Facilities',
      'CT Scan and MRI Facilities',
      'Diagnostic Centres',
      'Laboratories',
      'Medical Equipment',
      'Industrial Machinery',
      'Sensitive Electrical and Electronic Equipment',
    ],
  },
  {
    num: '05',
    title: 'Constant Voltage Transformer (CVT) Protection',
    subtitle: 'Voltage Stability for Sensitive Electrical Equipment',
    description:
      'Constant Voltage Transformers help provide a more stable output voltage under specified input and load conditions. They are used in selected applications where voltage stability is important for sensitive electrical and electronic equipment.',
    protectionFeatures: [
      'Input and Output Voltage Limits',
      'Overload Protection',
      'Short-Circuit Protection',
      'Proper Earthing',
      'Suitable Load Selection',
      'Thermal Operating Limits',
      'Correct Equipment Capacity Selection',
    ],
    safetyConsiderationsTitle: 'Safety Considerations / Applications',
    safetyConsiderations: [
      'Diagnostic Equipment',
      'Laboratory Instruments',
      'Sensitive Electronic Equipment',
      'Industrial Control Systems',
      'Specialised Electrical Applications',
    ],
  },
  {
    num: '06',
    title: 'Solar System Surge Protection, Earthing & Installation Safety',
    subtitle: 'Safe and Reliable Solar Power Installations',
    description:
      'Safe solar installations require appropriate electrical protection, correct system design and proper installation practices. IPS considers relevant safety requirements for solar installations, including DC and AC protection, proper earthing, suitable cable selection and installation according to equipment specifications.',
    protectionFeatures: [
      'Suitable DC and AC Surge Protection Devices (SPDs)',
      'Correct DC and AC Isolators',
      'Proper Earthing and Bonding',
      'Suitable DC and AC Cable Selection',
      'Protection Against Electrical Faults',
      'Weather-Resistant Mounting and Cable Connections',
      'Appropriate Inverter Protection',
      'Anti-Islanding Functionality for Applicable Grid-Connected Systems',
    ],
    safetyConsiderationsTitle: 'Safety Considerations / Applications',
    safetyConsiderations: [
      'Correct solar system capacity selection.',
      'Proper panel mounting and structural support.',
      'Suitable cable routing and protection.',
      'Safe electrical connections.',
      'Proper inverter installation.',
      'Inspection and testing before commissioning.',
    ],
  },
];

export const SAFE_INSTALLATION_PRACTICES = [
  'Application-Based Equipment Selection',
  'Correct Cable Sizing and Protection Devices',
  'Proper Earthing and Bonding',
  'Correct Input and Output Connections',
  'Suitable Ventilation and Equipment Placement',
  'Installation According to Manufacturer Guidelines',
  'Inspection and Testing Before Commissioning',
  'Safe Battery Bank Installation and DC Protection',
];

export const PREVENTIVE_MAINTENANCE_ACTIVITIES = [
  'UPS Operating Parameter Checks',
  'Battery Condition Inspection',
  'Battery Terminal and Connection Checks',
  'Electrical Cable and Connection Inspection',
  'Input and Output Voltage Checks',
  'Protection Device Inspection',
  'Cooling and Ventilation Checks',
  'Equipment Condition Assessment',
  'Identification of Abnormal Operating Conditions',
  'Maintenance Recommendations',
];

export const CUSTOMER_SAFETY_GUIDELINES = [
  'Do not overload UPS or inverter systems.',
  'Do not obstruct equipment ventilation.',
  'Avoid unauthorised electrical modifications.',
  'Use suitable battery protection devices.',
  'Keep battery terminals and connections properly maintained.',
  'Avoid handling exposed electrical connections.',
  'Arrange periodic inspections by qualified personnel.',
  'Keep equipment away from unsuitable environmental conditions.',
  'Follow manufacturer operating and maintenance instructions.',
  'Contact qualified technical personnel when equipment shows abnormal operation.',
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
      'Yes. IPS provides Online UPS (including 1kVA–3kVA, 5kVA–10kVA and 10kVA–120kVA+ configurations across Elnova, Microtek, Fuji, APC and Emerson where available) and associated Isolation Transformer & battery protection solutions for hospitals, diagnostic centres, CT/MRI rooms and other critical applications.',
  },
  {
    category: 'Online UPS & Stabilizers',
    question: 'Does IPS provide industrial Servo Stabilizers?',
    answer:
      'Yes. IPS offers Servo Voltage Stabilizers (Single-Phase, Three-Phase, Air-Cooled and Oil-Cooled) for industrial and commercial applications—including CNC machines, manufacturing plants, diagnostic equipment and hospitals—based on electrical load requirements.',
  },
  {
    category: 'Batteries & Inverters',
    question: 'Which inverter and battery brands does IPS work with?',
    answer:
      'For Inverters & Home UPS, IPS supplies Exide, Amaron, Microtek and Luminous. For SMF Batteries, IPS supplies Exide and Quanta, and for Tubular & Inverter Batteries, Exide, Amaron and Luminous—subject to model and supply availability.',
  },
  {
    category: 'Service & Quotes',
    question: 'Does IPS provide UPS repair and maintenance?',
    answer:
      'Yes. IPS provides UPS troubleshooting, repair, preventive maintenance, battery replacement, extended warranty support, UPS/inverter rentals, battery buyback and AMC services, subject to equipment and agreed service terms.',
  },
  {
    category: 'Service & Quotes',
    question: 'How can I get a quotation?',
    answer:
      'Contact IPS through phone (+91 95336 47797 / +91 96527 42757), email (sales@upsbatterymart.com) or WhatsApp and share your product requirement, capacity and application details. Our team will assist with suitable options and quotations.',
  },
];
