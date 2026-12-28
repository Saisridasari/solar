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
  { icon: Zap, label: 'UPS Installation &\nCommissioning' },
  { icon: SunMedium, label: 'Solar System\nInstallation' },
  { icon: SlidersHorizontal, label: 'Servo Stabilizer\nInstallation' },
  { icon: ShieldCheck, label: 'UPS Repairs &\nTroubleshooting' },
  { icon: RefreshCw, label: 'Inverter Repairs &\nServicing' },
  { icon: BatteryCharging, label: 'Battery\nReplacement' },
  { icon: ClipboardCheck, label: 'Preventive\nMaintenance' },
  { icon: FileCheck2, label: 'Comprehensive\nAMC' },
];

export function ServicesAndBrandsSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-[#F5F7FA] py-14 lg:py-18">
      <div className="frame space-y-14">
        {/* Our Technical Expertise */}
        <div className="rounded-[28px] border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10 shadow-xs">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Heading + CTA */}
            <div className="lg:col-span-3 space-y-3">
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#0B1B3A] leading-tight">
                Our Technical Expertise
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-[#51607A]">
                Installation, Maintenance &amp; After-Sales Support for long-term reliability.
              </p>
              <Link
                to="/solutions#services"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F36F21] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:bg-[#c94e08] transition-colors"
              >
                Our Services <ArrowRight size={14} />
              </Link>
            </div>

            {/* Center 2x4 Service Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {HOME_SERVICES_HIGHLIGHTS.map((srv) => {
                const Icon = srv.icon;
                return (
                  <div
                    key={srv.label}
                    className="rounded-2xl border border-slate-200 bg-[#F6F9FD] p-3.5 flex items-center gap-2.5"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white border border-slate-200 text-[#005CB9]">
                      <Icon size={15} />
                    </span>
                    <span className="whitespace-pre-line text-[11px] font-bold text-[#0B1B3A] leading-tight">
                      {srv.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right Real IPS Installation Photo */}
            <div className="lg:col-span-3">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1B3A] h-48 lg:h-44 shadow-sm">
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
