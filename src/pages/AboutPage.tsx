import {
  ArrowRight,
  Target,
  Eye,
  CheckCircle2,
  Wrench,
  ShieldCheck,
  Award,
  Compass,
  Layers,
  Headphones,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BRAND_CATEGORIES,
  IPS_CONTACT,
  IPS_SERVICES_LIST,
  WHY_CHOOSE_ADVANTAGES,
} from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const WHAT_SETS_APART_ITEMS = [
  'Online UPS Systems for critical equipment and uninterrupted power requirements.',
  'Servo Voltage Stabilizers for voltage regulation and electrical equipment protection.',
  'Home UPS & Inverters for residential and commercial backup applications.',
  'SMF, Tubular and VRLA Batteries for UPS, inverter and backup systems.',
  'Solar Rooftop Systems for residential, commercial and industrial applications.',
  'Isolation Transformers and CVT for electrical isolation and voltage conditioning.',
];

const ABOUT_PRODUCT_SUMMARY = [
  {
    id: 'online-ups',
    title: 'Online UPS Systems',
    desc: 'Reliable and continuous power backup for hospitals, diagnostic centres, laboratories, IT infrastructure, offices and critical equipment.',
  },
  {
    id: 'servo-stabilizer',
    title: 'Servo Voltage Stabilizers',
    desc: 'Automatic voltage regulation solutions to help protect electrical and electronic equipment against voltage fluctuations.',
  },
  {
    id: 'inverters-home-ups',
    title: 'Home UPS & Inverters',
    desc: 'Dependable backup power for homes, offices and small commercial establishments.',
  },
  {
    id: 'batteries',
    title: 'Batteries',
    desc: 'SMF, Tubular and VRLA batteries for Online UPS systems, inverters and other power backup applications.',
  },
  {
    id: 'solar-systems',
    title: 'Solar Rooftop Systems',
    desc: 'Solar energy solutions for residential, commercial and industrial customers, including suitable On-Grid and Off-Grid configurations.',
  },
  {
    id: 'isolation-cvt',
    title: 'Isolation Transformers & CVT',
    desc: 'Electrical isolation and voltage conditioning solutions for selected medical, diagnostic, laboratory and industrial applications.',
  },
];

const CUSTOMER_COMMITMENTS = [
  'Understanding individual customer requirements.',
  'Recommending suitable power backup and protection solutions.',
  'Supplying quality products from established manufacturers.',
  'Supporting proper installation and commissioning.',
  'Providing repair and preventive maintenance services.',
  'Building long-term customer relationships through dependable support.',
];

const WHY_ICONS = [Layers, Compass, Award, Wrench, Headphones, Users];

export function AboutPage() {
  return (
    <div className="bg-ips-paper pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="frame space-y-16">
        {/* 1. About Integrated Power Systems */}
        <section>
          <div className="max-w-4xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              About Us · Integrated Power Systems
            </p>
            <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
              Your Trusted Partner for{' '}
              <span className="text-ips-blue">Complete Power Solutions</span>
            </h1>
            <div className="mt-5 space-y-3.5 text-sm sm:text-base leading-relaxed text-ips-muted">
              <p>
                Integrated Power Systems (IPS) is a power solutions provider specialising in
                reliable power backup, voltage regulation, battery systems and solar energy
                solutions for residential, commercial, healthcare, industrial and institutional
                applications.
              </p>
              <p>
                We offer a comprehensive range of products, including Online UPS Systems, Servo
                Voltage Stabilizers, Home UPS &amp; Inverters, Batteries, Solar Rooftop Systems,
                Isolation Transformers, Constant Voltage Transformers (CVT) and other electrical
                power protection equipment.
              </p>
              <p>
                At IPS, we understand that uninterrupted power and stable voltage are essential for
                the smooth operation of homes, businesses and industries. Our approach goes beyond
                supplying equipment. We help customers identify suitable solutions based on their
                electrical requirements, application needs and operating conditions.
              </p>
              <p>
                From product selection and supply to installation, commissioning, repairs,
                preventive maintenance and after-sales support, we focus on delivering dependable
                solutions and professional customer service. Our objective is to build long-term
                customer relationships through quality products, technical expertise and reliable
                support.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { src: '/images/install-elnova-industrial-twin-rack.jpg', alt: 'Elnova Online UPS & Twin SMF Battery Racks' },
              { src: '/images/install-elnova-exide-powersafe.jpg', alt: 'Dual Elnova Online UPS & Exide Powersafe Plus Bank' },
              { src: '/images/install-quanta-battery-bank.jpg', alt: 'Amaron Quanta Multi-Tier SMF Battery Bank' },
            ].map((photo) => (
              <div key={photo.src} className="ips-card overflow-hidden h-56 bg-ips-navy">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 2. What Sets IPS Apart + 3. Mission & 4. Vision */}
        <section className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 ips-card p-7 sm:p-9 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-blue">
              What Sets Integrated Power Systems Apart
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ips-navy">
              Complete Power Protection Under One Roof
            </h2>
            <p className="text-sm leading-relaxed text-ips-muted">
              At Integrated Power Systems, we bring together a wide range of power backup, voltage
              protection and renewable energy solutions to meet different customer requirements. We
              serve residential, commercial, healthcare, industrial and institutional sectors.
            </p>
            <ul className="space-y-2 pt-1">
              {WHAT_SETS_APART_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-ips-ink">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="pt-2 text-sm leading-relaxed text-ips-muted">
              What sets IPS apart is our focus on understanding customer requirements before
              recommending products. We consider connected loads, backup requirements, equipment
              specifications and operating conditions. Our commitment extends beyond equipment
              supply through installation, commissioning, troubleshooting, repairs, preventive
              maintenance and after-sales support.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="ips-card p-7 bg-white">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-blue text-white">
                  <Target size={18} />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-ips-blue">
                    Our Mission
                  </p>
                  <h2 className="text-lg font-extrabold text-ips-navy">
                    Delivering Reliable Power Solutions with Customer Commitment
                  </h2>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ips-muted">
                Our mission is to provide reliable, efficient and practical power solutions through
                quality products, technical expertise and customer-focused service. We aim to help
                homes, businesses, hospitals and industries maintain dependable power backup,
                protect sensitive electrical equipment and improve operational reliability. Through
                proper product selection, professional installation and continued maintenance
                support, we strive to deliver solutions that meet customer requirements and build
                lasting relationships.
              </p>
            </div>

            <div className="ips-card p-7 bg-ips-navy text-white border-ips-navy">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-gold text-white">
                  <Eye size={18} />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-ips-gold">
                    Our Vision
                  </p>
                  <h2 className="text-lg font-extrabold text-white">
                    Becoming a Trusted Name in Power Solutions
                  </h2>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Our vision is to become a trusted power solutions partner by providing dependable
                products, innovative energy solutions and professional technical support. We aim to
                continuously improve our product portfolio, technical capabilities and customer
                service to meet changing power requirements. We believe in building long-term
                relationships through transparency, reliability, quality and customer
                satisfaction.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Why Choose Integrated Power Systems? */}
        <section>
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Why Choose Integrated Power Systems?
            </p>
            <h2 className="display mt-2 text-2xl sm:text-3xl text-ips-navy">
              More Than Products – Complete Power Solutions
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ADVANTAGES.map((adv, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <article key={adv.title} className="ips-card p-6 bg-white">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-sky text-ips-blue">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-ips-navy">{adv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ips-muted">{adv.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 6. Our Products & Solutions */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
                Our Products &amp; Solutions
              </p>
              <h2 className="display mt-2 text-2xl sm:text-3xl text-ips-navy">
                Comprehensive Power Backup, Protection &amp; Energy Solutions
              </h2>
            </div>
            <Link to="/products" className="ips-btn ips-btn-blue shrink-0 text-sm">
              Explore All Products <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PRODUCT_SUMMARY.map((item, idx) => (
              <Link
                key={item.id}
                to={`/products#${item.id}`}
                className="ips-card p-6 bg-white hover:border-ips-blue/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-ips-sky px-3 py-1 text-[11px] font-extrabold text-ips-blue">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-ips-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ips-muted">{item.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-ips-blue">
                  View category <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-ips-muted">
            Our focus is to help customers identify suitable products and configurations according
            to their actual requirements.
          </p>
        </section>

        {/* 7. Our Technical Expertise */}
        <section className="ips-card p-5 sm:p-10 bg-white">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Our Technical Expertise
            </p>
            <h2 className="display mt-2 text-2xl sm:text-3xl text-ips-navy">
              Installation, Maintenance &amp; After-Sales Support
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ips-muted">
              Reliable equipment performance depends not only on product quality but also on proper
              installation, commissioning and maintenance. Our technical services cover different
              stages of the equipment lifecycle.
            </p>
          </div>

          <div className="mt-6 sm:mt-7 grid gap-2.5 sm:gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {IPS_SERVICES_LIST.map((srv, idx) => (
              <div
                key={srv}
                className="rounded-2xl border border-ips-line bg-ips-paper/60 px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center gap-3 min-w-0"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-ips-navy text-xs font-extrabold text-ips-gold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 text-xs sm:text-sm font-bold text-ips-navy break-words">
                  {srv}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-ips-line bg-ips-sky/60 p-4 flex items-start gap-3">
            <Wrench size={18} className="mt-0.5 shrink-0 text-ips-blue" />
            <p className="text-sm text-ips-ink">
              We provide scheduled preventive maintenance support to help identify potential
              equipment issues, assess system conditions and maintain operational reliability.
            </p>
          </div>
        </section>

        {/* 8. Our Brands + 9. Our Commitment to Customers */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 ips-card p-7 sm:p-8 bg-white">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={20} className="text-ips-blue" />
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-blue">
                Our Brands
              </p>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-ips-navy">
              Products from Established Manufacturers
            </h2>
            <p className="mt-2 text-sm text-ips-muted">
              IPS supplies and supports genuine equipment from recognised OEM manufacturers:
            </p>

            <div className="mt-5 space-y-4">
              {BRAND_CATEGORIES.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-ips-line bg-ips-paper/60 p-4"
                >
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue">
                    {group.category}
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold text-ips-navy">
                    {group.brands.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-ips-muted">
              Brand availability may vary depending on product category, model and customer
              requirements.
            </p>
          </div>

          <div className="lg:col-span-6 ips-card p-7 sm:p-8 bg-white flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-blue">
                Our Commitment to Customers
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-ips-navy">
                Powering Homes &amp; Industries with Confidence
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ips-muted">
                At Integrated Power Systems, our relationship with customers does not end with the
                supply of equipment. We believe in continued support through product guidance,
                installation assistance and after-sales support. Whether it is a residential
                inverter requirement, a hospital&apos;s critical power backup system, an industrial
                voltage regulation application or a commercial solar installation, we aim to
                understand the requirement and provide a practical solution.
              </p>
              <ul className="mt-5 space-y-2">
                {CUSTOMER_COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-ips-ink">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="rounded-[32px] bg-ips-navy p-8 sm:p-11 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-gold">
              Integrated Power Systems (IPS) | Powering Homes &amp; Industries
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Your trusted partner for Online UPS, Servo Voltage Stabilizers, Inverters, Batteries,
              Solar Systems and Complete Power Protection Solutions.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/contact" className="ips-btn ips-btn-gold text-sm">
              Get a Free Consultation <ArrowRight size={15} />
            </Link>
            <a
              href={IPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] text-sm"
            >
              <WhatsAppIcon size={17} />
              WhatsApp IPS
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
