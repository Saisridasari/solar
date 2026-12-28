import { Award, Compass, Wrench, Headphones, Users } from 'lucide-react';

const NAVY_STRIP_ADVANTAGES = [
  { icon: Award, title: 'Quality Products\nfrom Leading Brands' },
  { icon: Compass, title: 'Application-Based\nRecommendations' },
  { icon: Wrench, title: 'Expert Installation\n& Commissioning' },
  { icon: Headphones, title: 'AMC & Maintenance\nSupport' },
  { icon: Users, title: 'Customer-Focused\nService' },
];

export function CapabilitiesBento() {
  return (
    <section aria-label="Why Choose IPS" className="bg-[#0B1B3A] text-white py-11 lg:py-14">
      <div className="frame">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3 space-y-1.5 border-b border-white/10 pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
            <h2 className="text-2xl sm:text-[26px] font-extrabold leading-tight text-white">
              Why Choose IPS?
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-300 leading-relaxed">
              More Than Products – Complete Power Solutions
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4">
            {NAVY_STRIP_ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex flex-col items-center text-center px-2 ${
                    idx > 0 ? 'lg:border-l lg:border-white/10' : ''
                  }`}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-[#F36F21] mb-3">
                    <Icon size={22} />
                  </span>
                  <p className="whitespace-pre-line text-xs font-bold leading-snug text-slate-100">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
