import {
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Factory,
  Building2,
  Home,
  GraduationCap,
  Zap,
  SunMedium,
  SlidersHorizontal,
  ShieldCheck,
  RefreshCw,
  BatteryCharging,
  ClipboardCheck,
  FileCheck2,
  Award,
  Truck,
  Recycle,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  INDUSTRY_SOLUTIONS,
  IPS_CONTACT,
  IPS_SERVICES_DETAILS,
  WHY_CHOOSE_ADVANTAGES,
} from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const SECTOR_ICONS = [HeartPulse, Factory, Building2, Home, GraduationCap];
const SERVICE_ICONS = [
  Zap,
  SunMedium,
  SlidersHorizontal,
  ShieldCheck,
  RefreshCw,
  BatteryCharging,
  FileCheck2,
  ClipboardCheck,
  Award,
  Truck,
  Recycle,
];

const FEATURED_REAL_INSTALLATIONS = [
  {
    src: '/images/install-elnova-industrial-twin-rack.jpg',
    title: 'Industrial Elnova Online UPS & Twin Racks',
    loc: 'Industrial Power Backup · Telangana',
  },
  {
    src: '/images/install-elnova-exide-powersafe.jpg',
    title: 'Dual Elnova Online UPS + Exide Powersafe Plus',
    loc: 'Critical Backup Setup · Telangana',
  },
  {
    src: '/images/install-quanta-battery-bank.jpg',
    title: 'Amaron Quanta Multi-Tier SMF Battery Bank',
    loc: 'Battery Bank Commissioning · Telangana',
  },
  {
    src: '/images/install-elnova-dual-bay-rack.jpg',
    title: 'Elnova Online UPS with Dual-Bay 4-Tier Rack',
    loc: 'Commercial / Healthcare Site · Telangana',
  },
];

export function SolutionsPage() {
  return (
    <div className="bg-[#F5F7FA] pt-[96px] pb-20">
      {/* Top Diagonal Hero Banner matching client mockup */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#EEF4FB] via-white to-[#EEF4FB] border-b border-slate-200">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 py-10 sm:py-12 space-y-3.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#005CB9]">
                Solutions For Every Industry
              </p>
              <h1 className="font-extrabold tracking-tight text-[#0B1B3A] leading-[1.06] text-[clamp(2.1rem,1.4rem+2.6vw,3.35rem)]">
                Power Solutions Designed{' '}
                <span className="block text-[#F36F21]">Around Your Needs</span>
              </h1>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#475569]">
                Every application has unique power requirements. At Integrated Power Systems (IPS),
                we help hospitals, industries, commercial establishments, institutions and
                residential customers identify suitable power backup, voltage protection and solar
                energy solutions based on their electrical requirements and operating conditions.
              </p>
            </div>

            <div className="hidden lg:block lg:col-span-5 relative h-64">
              <div
                className="absolute inset-0 bg-[#F36F21]"
                style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
              />
              <div
                className="absolute inset-0 overflow-hidden bg-[#0B1B3A]"
                style={{ clipPath: 'polygon(17% 0, 100% 0, 100% 100%, 3% 100%)' }}
              >
                <img
                  src="/images/install-elnova-exide-powersafe.jpg"
                  alt="Dual Elnova Online UPS and Exide battery bank"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="frame mt-10 space-y-16">
        {/* Sector Cards: Top Row 3 Columns + Second Row 2 Columns matching mockup */}
        <section className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SOLUTIONS.slice(0, 3).map((ind, idx) => {
              const Icon = SECTOR_ICONS[idx];
              return <SectorCard key={ind.id} ind={ind} Icon={Icon} />;
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {INDUSTRY_SOLUTIONS.slice(3).map((ind, idx) => {
              const Icon = SECTOR_ICONS[idx + 3];
              return <SectorCard key={ind.id} ind={ind} Icon={Icon} />;
            })}
          </div>
        </section>

        {/* 06. Our Projects & Installations (4-Column Real Photo Showcase) */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-[2px] flex-1 max-w-[160px] rounded-full bg-[#F36F21]/75" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B3A]">
                Our Projects &amp; Installations
              </h2>
              <span className="hidden sm:block h-[2px] flex-1 max-w-[160px] rounded-full bg-[#F36F21]/75" />
            </div>
            <p className="text-sm text-[#51607A]">
              Selected power backup, battery bank, voltage regulation and solar installations
              completed by Integrated Power Systems.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_REAL_INSTALLATIONS.map((proj) => (
              <Link
                key={proj.src}
                to="/#project-highlights"
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1B3A] text-white shadow-sm hover:-translate-y-1 transition-all"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={proj.src}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-extrabold leading-snug text-white">{proj.title}</h3>
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#F36F21] font-bold">
                    <MapPin size={12} />
                    {proj.loc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 07. Technical & Maintenance Services (4-Col Icon Tile Grid) */}
        <section id="services" className="scroll-mt-28 space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-[2px] flex-1 max-w-[160px] rounded-full bg-[#F36F21]/75" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B3A]">
                Our Technical &amp; Maintenance Services
              </h2>
              <span className="hidden sm:block h-[2px] flex-1 max-w-[160px] rounded-full bg-[#F36F21]/75" />
            </div>
            <p className="text-sm text-[#51607A]">
              Complete support from installation and commissioning to preventive maintenance, repairs
              and Comprehensive AMC.
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {IPS_SERVICES_DETAILS.map((srv, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const isAmc = srv.title.includes('AMC');
              return (
                <div
                  key={srv.title}
                  className={`rounded-2xl border p-4 flex items-start gap-3 ${
                    isAmc
                      ? 'border-[#F36F21]/40 bg-[#FFF3EB]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                      isAmc ? 'bg-[#F36F21] text-white' : 'bg-ips-sky text-[#005CB9]'
                    }`}
                  >
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1B3A] leading-snug">
                      {srv.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#51607A]">
                      {srv.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 08. Why Choose IPS */}
        <section className="space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#005CB9]">
              Why Choose Integrated Power Systems?
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B1B3A]">
              Practical Guidance, Genuine Products &amp; Technical Support
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ADVANTAGES.map((adv) => (
              <div key={adv.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-extrabold text-[#0B1B3A]">{adv.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#51607A]">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 09. Bottom Dark Navy CTA Banner with Real Photo matching mockup */}
        <section className="overflow-hidden rounded-[26px] bg-[#0B1B3A] text-white shadow-xl grid lg:grid-cols-12 items-center">
          <div className="hidden lg:block lg:col-span-3 h-full min-h-[190px]">
            <img
              src="/images/install-elnova-4tier-bank.jpg"
              alt="Elnova Online UPS and 4-Tier Battery Rack"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Need a Reliable <span className="text-[#F36F21]">Power Solution?</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Get expert guidance from the IPS team for product selection, system design,
              installation, AMC and after-sales support.
            </p>
          </div>
          <div className="lg:col-span-4 px-6 pb-6 lg:py-8 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F36F21] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#c94e08] transition-colors"
            >
              Get a Free Consultation <ArrowRight size={15} />
            </Link>
            <a
              href={IPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#22B55D] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#1b9e50] transition-colors"
            >
              <WhatsAppIcon size={16} />
              WhatsApp IPS Now
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

function SectorCard({
  ind,
  Icon,
}: {
  ind: (typeof INDUSTRY_SOLUTIONS)[number];
  Icon: typeof HeartPulse;
}) {
  return (
    <article
      id={ind.id}
      className="scroll-mt-28 rounded-[24px] border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col justify-between"
    >
      <div>
        {/* Navy Sector Header Strip with thumbnail */}
        <div className="bg-[#0B1B3A] p-4 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[#F36F21]">
              <Icon size={20} />
            </span>
            <h2 className="text-base sm:text-lg font-extrabold leading-tight truncate">
              {ind.title}
            </h2>
          </div>
          <div className="h-12 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15">
            <img
              src={ind.image}
              alt={ind.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">{ind.description}</p>

          <div>
            <p className="text-xs font-extrabold text-[#005CB9] mb-2">Recommended Solutions:</p>
            <ul className="space-y-1.5">
              {ind.solutions.map((sol) => (
                <li key={sol} className="flex items-start gap-2 text-xs font-semibold text-[#1E293B]">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#F6F9FD] border border-slate-200/80 p-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#005CB9] mb-1">
              Applications &amp; Approach
            </p>
            <p className="text-[11px] leading-relaxed text-[#51607A]">
              {ind.applications.slice(0, 4).join(' · ')}. {ind.approach}
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
        <Link
          to="/products"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B1B3A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#005CB9] transition-colors"
        >
          {ind.primaryCtaLabel} <ArrowRight size={13} />
        </Link>
        <a
          href={`https://wa.me/${IPS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
            `Hi IPS Team, I would like consultation for ${ind.title}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp IPS for ${ind.title}`}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#22B55D] text-white hover:bg-[#1b9e50] transition-colors shadow-sm"
        >
          <WhatsAppIcon size={17} />
        </a>
      </div>
    </article>
  );
}
