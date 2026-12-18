import {
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Factory,
  Building2,
  Home,
  GraduationCap,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { INDUSTRY_SOLUTIONS, IPS_CONTACT, IPS_SERVICES_LIST } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const ICONS = [HeartPulse, Factory, Building2, Home, GraduationCap];

export function SolutionsPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Solutions For Every Industry
            </p>
            <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
              Power Solutions Designed{' '}
              <span className="text-ips-blue">Around Your Needs</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
              Different applications require different power solutions. IPS helps customers identify
              suitable equipment based on their electrical requirements, operating conditions and
              application needs.
            </p>
          </div>
          <a
            href={IPS_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] shrink-0 text-sm"
          >
            <WhatsAppIcon size={17} />
            WhatsApp IPS
          </a>
        </div>

        {/* 5 Industry Solution Cards */}
        <div className="mt-14 space-y-6">
          {INDUSTRY_SOLUTIONS.map((ind, idx) => {
            const Icon = ICONS[idx];
            return (
              <section
                key={ind.id}
                id={ind.id}
                className="scroll-mt-28 ips-card overflow-hidden grid lg:grid-cols-12"
              >
                <div
                  style={{ background: ind.gradient }}
                  className="lg:col-span-4 p-8 text-white flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ips-gold-deep shadow-md border border-ips-gold">
                      <Icon size={26} />
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                      Sector 0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h2 className="text-2xl font-extrabold">{ind.title}</h2>
                    <p className="mt-2 text-sm text-white/90 leading-relaxed">{ind.description}</p>
                  </div>
                </div>

                <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="mb-5 h-52 overflow-hidden rounded-2xl border border-ips-line bg-ips-navy">
                      <img
                        src={ind.image}
                        alt={ind.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue mb-3">
                      Recommended IPS Solutions
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {ind.solutions.map((sol) => (
                        <li
                          key={sol}
                          className="flex items-start gap-2 rounded-2xl border border-ips-line bg-ips-paper/70 p-3.5 text-xs font-bold text-ips-navy"
                        >
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-ips-line flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to="/products"
                      className="text-xs font-extrabold text-ips-blue hover:underline"
                    >
                      Explore product range →
                    </Link>
                    <Link to="/contact" className="ips-btn ips-btn-blue !min-h-[44px] text-sm">
                      Get a Free Consultation <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Our Services (11 services) */}
        <div className="mt-20 pt-14 border-t border-ips-line">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
                Beyond Products – Complete Technical Support
              </p>
              <h2 className="display mt-2 text-2xl sm:text-3xl text-ips-navy">
                Our Technical &amp; Maintenance Services
              </h2>
            </div>
            <Link to="/contact" className="ips-btn ips-btn-blue shrink-0 text-sm">
              Enquire About Our Services <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {IPS_SERVICES_LIST.map((srv, idx) => (
              <div key={srv} className="ips-card p-5 flex items-center gap-3.5 bg-white">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ips-navy text-xs font-extrabold text-ips-gold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-extrabold text-ips-navy">{srv}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-ips-line bg-white p-5 flex items-start gap-3">
            <Wrench size={18} className="mt-0.5 shrink-0 text-ips-blue" />
            <p className="text-sm text-ips-muted">
              <strong className="text-ips-navy">Maintenance Commitment:</strong> Regular preventive
              maintenance, including scheduled inspections, helps identify potential issues and
              maintain equipment reliability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
