import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Wrench, ShieldCheck } from 'lucide-react';
import { BRAND_CATEGORIES, IPS_SERVICES_LIST } from '../../data/powerSystemData';

export function ServicesAndBrandsSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="frame space-y-20">
        {/* 6. OUR SERVICES */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
                Our Services
              </p>
              <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.1rem)] text-ips-navy">
                Beyond Products –{' '}
                <span className="text-ips-blue">Complete Technical Support</span>
              </h2>
              <p className="mt-3 text-base sm:text-lg text-ips-muted">
                IPS provides technical services to help customers maintain the performance and
                reliability of their power equipment.
              </p>
            </div>
            <Link to="/contact" className="ips-btn ips-btn-blue shrink-0 text-sm">
              Enquire About Our Services <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {IPS_SERVICES_LIST.map((srv, idx) => (
              <div
                key={srv}
                className="ips-card p-5 flex items-center gap-3.5 bg-ips-paper/60"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ips-navy text-xs font-extrabold text-ips-gold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-extrabold text-ips-navy">{srv}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-ips-line bg-ips-sky/60 p-5 flex items-start gap-3.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ips-blue text-white">
              <Wrench size={17} />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue">
                Maintenance Commitment
              </p>
              <p className="mt-1 text-sm text-ips-ink">
                Regular preventive maintenance, including scheduled inspections, helps identify
                potential issues and maintain equipment reliability.
              </p>
            </div>
          </div>
        </div>

        {/* 8. BRANDS WE WORK WITH */}
        <div className="pt-14 border-t border-ips-line">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Brands We Work With
            </p>
            <h2 className="display mt-3 text-[clamp(1.9rem,1.2rem+2.2vw,3rem)] text-ips-navy">
              Trusted Brands.{' '}
              <span className="text-ips-blue">Reliable Power Solutions.</span>
            </h2>
            <p className="mt-3 text-base text-ips-muted">
              We supply and work with established brands across power backup, batteries, solar and
              electrical equipment categories.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {BRAND_CATEGORIES.map((group) => (
              <div key={group.category} className="ips-card p-6 sm:p-7 bg-ips-paper/45">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={18} className="text-ips-blue" />
                  <h3 className="text-lg font-extrabold text-ips-navy">{group.category}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.brands.map((brand) => (
                    <span
                      key={brand}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ips-line bg-white px-3.5 py-1.5 text-xs font-extrabold text-ips-navy shadow-2xs"
                    >
                      <CheckCircle2 size={13} className="text-emerald-600" />
                      {brand}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-ips-muted">{group.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs font-semibold text-ips-muted">
            Note: Brand availability depends on product category and current supply arrangements.
          </p>
        </div>
      </div>
    </section>
  );
}
