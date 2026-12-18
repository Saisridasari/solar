import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, Factory, Building2, Home, GraduationCap, CheckCircle2 } from 'lucide-react';
import { INDUSTRY_SOLUTIONS } from '../../data/powerSystemData';

const ICONS = [HeartPulse, Factory, Building2, Home, GraduationCap];

export function HomeIndustriesSection() {
  return (
    <section id="solutions" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="frame">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Solutions For Every Industry
            </p>
            <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
              Power Solutions Designed{' '}
              <span className="text-ips-blue">Around Your Needs</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ips-muted">
              Different applications require different power solutions. IPS helps customers identify
              suitable equipment based on electrical requirements, operating conditions and
              application needs.
            </p>
          </div>
          <Link to="/solutions" className="ips-btn ips-btn-blue shrink-0 text-sm">
            Explore Our Solutions <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_SOLUTIONS.map((ind, idx) => {
            const Icon = ICONS[idx];
            return (
              <article
                key={ind.id}
                className="ips-card p-6 sm:p-7 flex flex-col justify-between bg-ips-paper/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      style={{ background: ind.gradient }}
                      className="grid h-11 w-11 place-items-center rounded-2xl text-white shadow-sm"
                    >
                      <Icon size={20} />
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-ips-blue">
                      Sector 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-ips-navy">{ind.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ips-muted">{ind.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {ind.solutions.map((sol) => (
                      <li key={sol} className="flex items-center gap-2 text-xs font-bold text-ips-ink">
                        <CheckCircle2 size={14} className="shrink-0 text-ips-blue" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}

          {/* CTA Filler Card for balanced 3x2 grid */}
          <div className="ips-card p-6 sm:p-7 flex flex-col justify-between bg-ips-navy text-white border-ips-navy">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                Custom Load Sizing
              </p>
              <h3 className="mt-3 text-xl font-extrabold">
                Not sure which kVA or Solar size fits your site?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Share your connected appliances, machinery or monthly electricity bill and our
                engineers will recommend the right setup.
              </p>
            </div>
            <div className="mt-6">
              <Link to="/solutions" className="ips-btn ips-btn-gold !min-h-[44px] w-full text-sm">
                Explore Our Solutions <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
