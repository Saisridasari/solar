import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, Factory, Building2, Home } from 'lucide-react';
import { INDUSTRY_SOLUTIONS } from '../../data/powerSystemData';

const FEATURED_SECTORS = INDUSTRY_SOLUTIONS.slice(0, 4);
const ICONS = [HeartPulse, Factory, Building2, Home];
const SHORT_DESCS: Record<string, string> = {
  healthcare: 'Critical power backup for medical equipment.',
  industries: 'Industrial UPS and voltage regulation.',
  commercial: 'Reliable power for businesses and offices.',
  residential: 'Home UPS, batteries and solar solutions.',
};

export function HomeIndustriesSection() {
  return (
    <section id="solutions" className="scroll-mt-24 bg-[#F7F9FC] py-10 lg:py-14">
      <div className="frame">
        <div className="rounded-[28px] border border-slate-200/80 bg-[#EEF4FB] p-6 sm:p-9 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B3A]">
              Trusted Power Solutions for Every Application
            </h2>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#005CB9] hover:underline shrink-0"
            >
              Explore All 5 Sectors <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SECTORS.map((ind, idx) => {
              const Icon = ICONS[idx];
              return (
                <Link
                  key={ind.id}
                  to={`/solutions#${ind.id}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs hover:-translate-y-1 hover:shadow-md transition-all"
                >
                  <div className="relative h-36 overflow-hidden bg-slate-100">
                    <img
                      src={ind.image}
                      alt={ind.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-xl bg-[#0B1B3A]/90 text-[#F36F21] shadow">
                      <Icon size={16} />
                    </span>
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#0B1B3A] group-hover:text-[#005CB9] transition-colors">
                      {ind.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#51607A] leading-snug">
                      {SHORT_DESCS[ind.id] ?? ind.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
