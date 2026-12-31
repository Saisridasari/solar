import {
  FAQS,
  INDUSTRY_SOLUTIONS,
  IPS_CONTACT,
  IPS_PRODUCTS,
  IPS_SERVICES_LIST,
} from './powerSystemData';

export const SITE_URL = 'https://upsbatterymart.com';

export const TELANGANA_AREA_SERVED = [
  { '@type': 'State', name: 'Telangana' },
  { '@type': 'City', name: 'Hyderabad' },
  { '@type': 'City', name: 'Secunderabad' },
  { '@type': 'City', name: 'Warangal' },
  { '@type': 'City', name: 'Karimnagar' },
  { '@type': 'City', name: 'Nizamabad' },
  { '@type': 'City', name: 'Khammam' },
  { '@type': 'City', name: 'Nalgonda' },
  { '@type': 'City', name: 'Mahabubnagar' },
  { '@type': 'City', name: 'Kothagudem' },
  { '@type': 'City', name: 'Armoor' },
  { '@type': 'City', name: 'Siddipet' },
  { '@type': 'City', name: 'Sangareddy' },
  { '@type': 'City', name: 'Medchal' },
  { '@type': 'City', name: 'Suryapet' },
  { '@type': 'City', name: 'Adilabad' },
  { '@type': 'City', name: 'Mancherial' },
];

export interface RouteSeoMeta {
  path: string;
  label: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'IPS — Online UPS, Servo Stabilizers, Solar Systems & Batteries Across Telangana',
    description:
      'Integrated Power Systems (IPS) supplies & services Online UPS (1kVA–120kVA), Servo Voltage Stabilizers, On-Grid/Hybrid Solar Systems, Inverters, SMF & Tubular Batteries, Isolation Transformers & CVT across Hyderabad, Warangal, Karimnagar, Nizamabad, Khammam, Nalgonda & all of Telangana.',
    keywords:
      'Integrated Power Systems, IPS Telangana, Online UPS Telangana, Online UPS Hyderabad, Servo Voltage Stabilizer Telangana, Solar Power Systems Telangana, Solar Rooftop Hyderabad, Inverter and Batteries Hyderabad, Exide Batteries Telangana, Amaron Batteries Telangana, Quanta SMF Batteries Hyderabad, Luminous Inverter Telangana, Isolation Transformer Telangana, CVT Hyderabad, UPS AMC Telangana, UPS Rental Hyderabad, Warangal, Karimnagar, Nizamabad, Khammam, Nalgonda',
    ogImage: `${SITE_URL}/images/install-elnova-industrial-twin-rack.jpg`,
  },
  '/about': {
    path: '/about',
    label: 'About IPS',
    title: 'About IPS | Complete Power Solutions Partner in Telangana',
    description:
      'Learn about Integrated Power Systems (IPS) — trusted supplier and service partner for Online UPS, Solar Systems, Servo Voltage Stabilizers, Inverters, Batteries & AMC across Hyderabad and Telangana.',
    keywords:
      'About Integrated Power Systems, IPS Hyderabad, IPS Telangana, UPS Company Hyderabad, Solar & Power Protection Partner Telangana, Technical Power Services Hyderabad',
    ogImage: `${SITE_URL}/images/ips-complete-solutions.jpg`,
  },
  '/products': {
    path: '/products',
    label: 'Products',
    title:
      'Products | Online UPS, Servo Stabilizer, Solar, Isolation Transformer, CVT & Batteries — IPS Telangana',
    description:
      'Browse IPS products across Telangana: Online UPS (Elnova, Microtek, Fuji, Emerson, APC), Servo Stabilizers, Solar Systems, Isolation Transformers, CVT & Exide, Amaron, Quanta, Luminous Inverters & Batteries.',
    keywords:
      'Online UPS Hyderabad Telangana, Elnova Online UPS, Microtek Online UPS, Fuji UPS, Emerson UPS, APC Online UPS, Servo Voltage Stabilizer Telangana, Solar Rooftop Systems Telangana, Isolation Transformer Telangana, CVT Constant Voltage Transformer, Exide Quanta SMF Batteries, Amaron Luminous Tubular Batteries',
    ogImage: `${SITE_URL}/images/ips-complete-solutions.jpg`,
  },
  '/solutions': {
    path: '/solutions',
    label: 'Solutions',
    title: 'Industry Power Solutions & Services Across Telangana | IPS',
    description:
      'Tailored power protection, UPS installation, solar commissioning, repairs, preventive maintenance, AMC & rental services for hospitals, industries, offices, institutions & homes across Telangana.',
    keywords:
      'Hospital Online UPS Telangana, Diagnostic CT MRI UPS Isolation Transformer, Industrial Three-Phase Servo Stabilizer Telangana, CNC Voltage Stabilizer Hyderabad, Commercial UPS Solar Telangana, UPS Repair & AMC Hyderabad, UPS Rental Telangana',
    ogImage: `${SITE_URL}/images/install-elnova-exide-powersafe.jpg`,
  },
  '/safety': {
    path: '/safety',
    label: 'Safety',
    title: 'Electrical & Product Safety Standards | IPS Telangana',
    description:
      'Power protection features, battery bank safety, servo voltage stabilizer cut-off protection, isolation transformers, CVT, and solar SPD safety practices across Telangana.',
    keywords:
      'Electrical Power Safety Telangana, Isolation Transformer Medical Safety, Online UPS Overload & Bypass Safety, Battery Bank Safety Hyderabad, Solar SPD DC AC Protection Telangana',
    ogImage: `${SITE_URL}/images/install-elnova-4tier-bank.jpg`,
  },
  '/faq': {
    path: '/faq',
    label: 'FAQs',
    title: 'Frequently Asked Questions | IPS Telangana Power & Solar Solutions',
    description:
      'Answers to common questions about IPS Online UPS, Servo Voltage Stabilizers, Solar installations, Inverter & Battery brands, UPS AMC, repairs, and quotations across Telangana.',
    keywords:
      'IPS FAQs, Online UPS Hospital FAQ, Servo Stabilizer FAQ Telangana, Solar Installation FAQ Hyderabad, Exide Quanta SMF Battery FAQ, UPS AMC Quotation Telangana',
    ogImage: `${SITE_URL}/images/install-quanta-battery-bank.jpg`,
  },
  '/contact': {
    path: '/contact',
    label: 'Contact Us',
    title: 'Contact IPS Hyderabad & Telangana | Free Power Consultation',
    description:
      'Contact Integrated Power Systems (IPS) at +91 95336 47797 or sales@upsbatterymart.com for Online UPS, Solar Systems, Servo Stabilizer & Battery quotes across Hyderabad and Telangana.',
    keywords:
      'Contact Integrated Power Systems, IPS Hyderabad Phone Number, IPS Jagathgiri Gutta Address, IPS Mancherial Address, Bpl X Road Mancherial UPS, UPS Quotation Telangana, Solar Consultation Hyderabad, IPS WhatsApp Support',
    ogImage: `${SITE_URL}/images/ips-visiting-card-front.jpg`,
  },
  '/legal': {
    path: '/legal',
    label: 'Service SLA & Warranties',
    title: 'Service SLA & Warranties | IPS Integrated Power Systems',
    description:
      'IPS service SLA, OEM warranty coverage, preventive maintenance standards, and customer data privacy policy across Telangana.',
    keywords: 'IPS Warranty Policy, UPS AMC SLA Telangana, Integrated Power Systems Legal',
    ogImage: `${SITE_URL}/images/ips-logo.png`,
  },
};

export function getRouteSeo(pathname: string): RouteSeoMeta {
  return ROUTE_SEO[pathname] ?? ROUTE_SEO['/'];
}

function getLocalBusinessBase() {
  return {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'Integrated Power Systems (IPS)',
    url: SITE_URL,
    telephone: '+919533647797',
    email: IPS_CONTACT.email,
    image: `${SITE_URL}/images/install-elnova-industrial-twin-rack.jpg`,
    logo: `${SITE_URL}/images/ips-logo.png`,
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'P No: 889, Asbestos Colony, Jagathgiri Gutta',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        postalCode: '500037',
        addressCountry: 'IN',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Opp: Fire Station, D.No: 5-461 to 5-462, near Bpl X Road',
        addressLocality: 'Mancherial',
        addressRegion: 'Telangana',
        postalCode: '504208',
        addressCountry: 'IN',
      },
    ],
    areaServed: TELANGANA_AREA_SERVED,
    sameAs: [
      IPS_CONTACT.googleMapsUrl,
      IPS_CONTACT.mancherialGoogleMapsUrl,
      IPS_CONTACT.instagramUrl,
      IPS_CONTACT.facebookUrl,
    ],
  };
}

function getBreadcrumb(meta: RouteSeoMeta) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];
  if (meta.path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.label,
      item: `${SITE_URL}${meta.path}`,
    });
  }
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

export function getRouteSchemas(pathname: string): Record<string, unknown> {
  const meta = getRouteSeo(pathname);
  const pageUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  const baseBusiness = getLocalBusinessBase();
  const breadcrumb = getBreadcrumb(meta);

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Integrated Power Systems (IPS)',
    description: ROUTE_SEO['/'].description,
    inLanguage: 'en-IN',
  };

  if (meta.path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        websiteSchema,
        {
          ...baseBusiness,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'IPS Power Backup, Voltage Protection & Solar Solutions',
            itemListElement: IPS_PRODUCTS.map((p) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Product',
                name: p.name,
                description: p.plainSummary,
                image: `${SITE_URL}${p.image}`,
                url: `${SITE_URL}/products#${p.id}`,
              },
            })),
          },
        },
      ],
    };
  }

  if (meta.path === '/products') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        websiteSchema,
        baseBusiness,
        breadcrumb,
        {
          '@type': 'CollectionPage',
          url: pageUrl,
          name: meta.title,
          description: meta.description,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: IPS_PRODUCTS.length,
            itemListElement: IPS_PRODUCTS.map((p, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'Product',
                name: p.name,
                category: p.categoryLabel,
                description: `${p.plainSummary} ${p.howItHelps}`,
                image: `${SITE_URL}${p.image}`,
                url: `${SITE_URL}/products#${p.id}`,
                ...(p.brandGroups && p.brandGroups.length > 0
                  ? {
                      brand: p.brandGroups
                        .flatMap((g) => g.brands)
                        .map((b) => ({ '@type': 'Brand', name: b })),
                    }
                  : {}),
              },
            })),
          },
        },
      ],
    };
  }

  if (meta.path === '/solutions') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        websiteSchema,
        baseBusiness,
        breadcrumb,
        {
          '@type': 'WebPage',
          url: pageUrl,
          name: meta.title,
          description: meta.description,
        },
        {
          '@type': 'ItemList',
          name: 'Industry Power Solutions & Technical Services Across Telangana',
          itemListElement: [
            ...INDUSTRY_SOLUTIONS.map((ind, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'Service',
                name: `${ind.title} Power Solutions`,
                description: `${ind.description} Solutions: ${ind.solutions.join(', ')}.`,
                provider: { '@id': `${SITE_URL}/#localbusiness` },
                areaServed: { '@type': 'State', name: 'Telangana' },
              },
            })),
            ...IPS_SERVICES_LIST.map((srv, idx) => ({
              '@type': 'ListItem',
              position: INDUSTRY_SOLUTIONS.length + idx + 1,
              item: {
                '@type': 'Service',
                name: srv,
                provider: { '@id': `${SITE_URL}/#localbusiness` },
                areaServed: { '@type': 'State', name: 'Telangana' },
              },
            })),
          ],
        },
      ],
    };
  }

  if (meta.path === '/faq') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        websiteSchema,
        breadcrumb,
        {
          '@type': 'FAQPage',
          url: pageUrl,
          name: meta.title,
          mainEntity: FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };
  }

  if (meta.path === '/about') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        websiteSchema,
        baseBusiness,
        breadcrumb,
        {
          '@type': 'AboutPage',
          url: pageUrl,
          name: meta.title,
          description: meta.description,
          mainEntity: { '@id': `${SITE_URL}/#localbusiness` },
        },
      ],
    };
  }

  if (meta.path === '/contact') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        websiteSchema,
        {
          ...baseBusiness,
          contactPoint: [
            {
              '@type': 'ContactPoint',
              telephone: '+919533647797',
              contactType: 'sales',
              areaServed: 'IN-TG',
              availableLanguage: ['English', 'Telugu', 'Hindi'],
            },
            {
              '@type': 'ContactPoint',
              telephone: '+919652742757',
              contactType: 'customer support',
              areaServed: 'IN-TG',
              availableLanguage: ['English', 'Telugu', 'Hindi'],
            },
          ],
        },
        breadcrumb,
        {
          '@type': 'ContactPage',
          url: pageUrl,
          name: meta.title,
          description: meta.description,
        },
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      websiteSchema,
      breadcrumb,
      {
        '@type': 'WebPage',
        url: pageUrl,
        name: meta.title,
        description: meta.description,
      },
    ],
  };
}
