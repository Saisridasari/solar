import {
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  SunMedium,
  BatteryCharging,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { IPS_CONTACT, IPS_SERVICES, IPS_SOLUTIONS } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const ICONS = [Zap, ShieldCheck, SunMedium, BatteryCharging, Wrench];

export function SolutionsPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              IPS Integrated Solutions
            </p>
            <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
              Built from our 6 core products,{' '}
              <span className="text-ips-blue">engineered end to end.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
              IPS combines <strong className="text-ips-navy">Online UPS</strong>,{' '}
              <strong className="text-ips-navy">Servo Stabilizers</strong>,{' '}
              <strong className="text-ips-navy">Solar Systems</strong>,{' '}
              <strong className="text-ips-navy">Isolation Transformers</strong>,{' '}
              <strong className="text-ips-navy">CVT</strong>, and{' '}
              <strong className="text-ips-navy">Inverter &amp; Batteries</strong> into complete,
              worry-free solutions for homes, hospitals, offices, and industries.
            </p>
          </div>
          <a
            href={IPS_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] shrink-0 text-sm"
          >
            <WhatsAppIcon size={17} />
            Discuss on WhatsApp
          </a>
        </div>

        {/* 5 Product-Backed Solutions */}
        <div className="mt-14 space-y-6">
          {IPS_SOLUTIONS.map((sol, idx) => {
            const Icon = ICONS[idx];
            return (
              <section
                key={sol.id}
                id={sol.id}
                className="scroll-mt-28 ips-card overflow-hidden grid lg:grid-cols-12"
              >
                <div
                  style={{ background: sol.gradient }}
                  className="lg:col-span-4 p-8 text-white flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ips-gold-deep shadow-md border border-ips-gold">
                      <Icon size={26} />
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                      Solution 0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h2 className="text-2xl font-extrabold">{sol.title}</h2>
                    <p className="mt-1 text-sm text-white/85">{sol.tagline}</p>
                    <div className="mt-5 inline-flex items-baseline gap-2 rounded-2xl bg-black/20 px-4 py-2">
                      <span className="text-xs text-white/75">{sol.metricLabel}:</span>
                      <span className="text-base font-extrabold text-ips-gold">{sol.metricValue}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="mb-5 h-52 overflow-hidden rounded-2xl border border-ips-line bg-ips-navy">
                      <img
                        src={sol.image}
                        alt={sol.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-base leading-relaxed text-ips-ink">{sol.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {sol.productsUsed.map((prod) => (
                        <span
                          key={prod}
                          className="rounded-full bg-ips-sky px-3 py-1 text-xs font-extrabold text-ips-blue"
                        >
                          {prod}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                      {sol.specs.map((spec) => (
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
                    <Link
                      to="/products"
                      className="text-xs font-extrabold text-ips-blue hover:underline"
                    >
                      View included products →
                    </Link>
                    <Link to="/contact" className="ips-btn ips-btn-blue !min-h-[44px] text-sm">
                      Request {sol.shortTitle} Quote <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Lifecycle Services */}
        <div className="mt-20 pt-14 border-t border-ips-line">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              End-to-End Lifecycle Services
            </p>
            <h2 className="display mt-2 text-2xl sm:text-3xl text-ips-navy">
              Sales, Installation, Repair, AMC &amp; Power Rentals
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IPS_SERVICES.map((srv) => (
              <div key={srv.step} className="ips-card p-6 bg-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-ips-navy px-3 py-1 text-xs font-extrabold text-ips-gold">
                    {srv.step}
                  </span>
                  <Wrench size={16} className="text-ips-blue" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-ips-navy">{srv.title}</h3>
                <p className="text-xs font-bold text-ips-blue">{srv.subtitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-ips-muted">{srv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
