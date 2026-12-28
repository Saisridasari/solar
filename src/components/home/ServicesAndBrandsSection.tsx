import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Zap,
  SunMedium,
  SlidersHorizontal,
  ShieldCheck,
  RefreshCw,
  BatteryCharging,
  ClipboardCheck,
  FileCheck2,
} from 'lucide-react';
import { BrandLogosStrip } from '../BrandLogosStrip';

const HOME_SERVICES_HIGHLIGHTS = [
  { icon: Zap, label: 'UPS Installation & Commissioning' },
  { icon: SunMedium, label: 'Solar System Installation' },
  { icon: SlidersHorizontal, label: 'Servo Stabilizer Installation' },
  { icon: ShieldCheck, label: 'UPS Repairs & Troubleshooting' },
  { icon: RefreshCw, label: 'Inverter Repairs & Servicing' },
  { icon: BatteryCharging, label: 'Battery Replacement' },
  { icon: ClipboardCheck, label: 'Preventive Maintenance' },
  { icon: FileCheck2, label: 'Comprehensive AMC' },
];

export function ServicesAndBrandsSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-[#F5F7FA] py-12 sm:py-14 lg:py-18">
      <div className="frame space-y-12 sm:space-y-14">
        {/* Our Technical Expertise */}
        <div className="rounded-[24px] sm:rounded-[28px] border border-slate-200/90 bg-white p-5 sm:p-8 lg:p-10 shadow-xs overflow-hidden">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            {/* Left Heading + CTA */}
            <div className="lg:col-span-3 space-y-3 text-center sm:text-left">
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#0B1B3A] leading-tight">
                Our Technical Expertise
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-[#51607A]">
                Installation, Maintenance &amp; After-Sales Support for long-term reliability.
              </p>
              <div className="pt-1">
                <Link
                  to="/solutions#services"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-[#F36F21] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:bg-[#c94e08] transition-colors"
                >
                  Our Services <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Center Responsive Service Grid:
                - Mobile (<640px): crisp 1-column horizontal rows so labels never overflow
                - Small/Tablet (640px-1023px): 2-col or 4-col stacked
                - Desktop (1024px-1279px): 2-col; (1280px+): 4-col stacked */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3">
              {HOME_SERVICES_HIGHLIGHTS.map((srv) => {
                const Icon = srv.icon;
                return (
                  <div
                    key={srv.label}
                    className="rounded-2xl border border-slate-200 bg-[#F6F9FD] p-3.5 flex flex-row md:flex-col lg:flex-row xl:flex-col items-center md:items-start lg:items-center xl:items-start gap-3 md:gap-2 lg:gap-2.5 xl:gap-2 min-w-0"
                  >
                    <span className="grid h-9 w-9 sm:h-8 sm:w-8 shrink-0 place-items-center rounded-xl bg-white border border-slate-200 text-[#005CB9] shadow-2xs">
                      <Icon size={16} />
                    </span>
                    <span className="min-w-0 text-xs sm:text-[11.5px] font-bold text-[#0B1B3A] leading-snug break-words">
                      {srv.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right Real IPS Installation Photo */}
            <div className="lg:col-span-3">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1B3A] aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-48 shadow-sm">
                <img
                  src="/images/install-elnova-exide-powersafe.jpg"
                  alt="Dual Elnova Online UPS and Exide Powersafe Plus battery installation"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Our Brands */}
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-[2px] flex-1 max-w-[200px] rounded-full bg-[#F36F21]/75" />
            <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#0B1B3A]">
              Our Brands
            </h2>
            <span className="hidden sm:block h-[2px] flex-1 max-w-[200px] rounded-full bg-[#F36F21]/75" />
          </div>

          <BrandLogosStrip showSub />

          <p className="text-center text-xs text-[#51607A]">
            Brand availability depends on product category, model and customer requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
