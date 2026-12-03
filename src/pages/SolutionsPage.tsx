import { ArrowRight, CheckCircle2, SunMedium, BatteryCharging, Gauge, ShieldCheck, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FIVE_GATEWAYS } from '../data/powerSystemData';

const ICONS = [SunMedium, BatteryCharging, Gauge, ShieldCheck, Activity];

const GATEWAY_IMAGES: Record<string, string> = {
  'solar-pv': '/images/solar-hybrid.jpg',
  bess: '/images/battery-banks.jpg',
  'net-metering': '/images/hero-ups-room.jpg',
  'microgrid-control': '/images/power-conditioning.jpg',
  telemetry: '/images/engineering-team.jpg',
};

export function SolutionsPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Five Powerful Gateways
          </p>
          <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
            One Unified Power Core,{' '}
            <span className="text-ips-blue">five integrated energy gateways.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
            Instead of piecing together separate vendors for panels, batteries, switchgear, and
            monitoring, IPS engineers every layer as one unified architecture.
          </p>
        </div>

        <div className="mt-14 space-y-6">
          {FIVE_GATEWAYS.map((gw, idx) => {
            const Icon = ICONS[idx];
            return (
              <section
                key={gw.id}
                id={gw.id}
                className="scroll-mt-28 ips-card overflow-hidden grid lg:grid-cols-12"
              >
                <div
                  style={{ background: gw.gradient }}
                  className="lg:col-span-4 p-8 text-white flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ips-gold-deep shadow-md border border-ips-gold">
                      <Icon size={26} />
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                      Gateway 0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h2 className="text-2xl font-extrabold">{gw.title}</h2>
                    <p className="mt-1 text-sm text-white/85">{gw.tagline}</p>
                    <div className="mt-5 inline-flex items-baseline gap-2 rounded-2xl bg-black/20 px-4 py-2">
                      <span className="text-xs text-white/75">{gw.metricLabel}:</span>
                      <span className="text-base font-extrabold text-ips-gold">{gw.metricValue}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="mb-5 h-48 sm:h-56 overflow-hidden rounded-2xl border border-ips-line bg-ips-navy">
                      <img
                        src={GATEWAY_IMAGES[gw.id]}
                        alt={gw.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-base leading-relaxed text-ips-ink">{gw.description}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                      {gw.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 rounded-2xl border border-ips-line bg-ips-paper/70 p-3.5 text-xs font-bold text-ips-navy"
                        >
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-5 border-t border-ips-line flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-ips-muted">
                      Available for residential, commercial &amp; industrial sites
                    </span>
                    <Link
                      to="/contact"
                      className="ips-btn ips-btn-blue !min-h-[44px] text-sm"
                    >
                      Configure {gw.shortTitle} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
