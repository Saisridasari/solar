import { ArrowRight, Award, Users, Zap, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            About IPS
          </p>
          <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
            Built to put clean power{' '}
            <span className="text-ips-blue">to work for every site.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
            We are an integrated solar EPC and clean-energy engineering company combining Tier-1
            photovoltaics, lithium iron phosphate storage, power electronics, and 24/7 telemetry
            into one accountable system.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Zap, val: '85+ MWp', label: 'Engineered solar & hybrid capacity' },
            { icon: Globe2, val: '1,200+', label: 'Commercial & residential sites' },
            { icon: Award, val: '99.98%', label: 'Fleet uptime across managed microgrids' },
            { icon: Users, val: '24/7', label: 'Dedicated SCADA monitoring & AMC' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="ips-card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-sky text-ips-blue">
                  <Icon size={20} />
                </span>
                <p className="mt-4 text-3xl font-extrabold text-ips-navy">{stat.val}</p>
                <p className="mt-1 text-xs font-semibold text-ips-muted">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { src: '/images/hero-ups-room.jpg', alt: 'IPS Online UPS Industrial Power Room' },
            { src: '/images/power-conditioning.jpg', alt: 'IPS Servo Voltage Stabilizers & Isolation' },
            { src: '/images/engineering-team.jpg', alt: 'IPS Field Engineering & Commissioning Team' },
          ].map((photo) => (
            <div key={photo.src} className="ips-card overflow-hidden h-56 bg-ips-navy">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="ips-card p-8 space-y-4">
            <h2 className="text-2xl font-extrabold text-ips-navy">Why we built the Unified Power Core</h2>
            <p className="text-sm leading-relaxed text-ips-muted">
              For decades, facility owners had to coordinate four disconnected systems: grid utility
              feeders, diesel generators, legacy lead-acid UPS banks, and standalone rooftop panels
              that stopped working during power cuts.
            </p>
            <p className="text-sm leading-relaxed text-ips-muted">
              IPS replaces that fragmentation with a single engineered architecture—where solar
              generation, LFP storage, DG synchronization, and net metering operate as one living
              grid.
            </p>
          </div>

          <div className="ips-card p-8 bg-ips-navy text-white border-ips-navy flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-gold">
                Our Engineering Promise
              </p>
              <h2 className="mt-3 text-2xl font-extrabold">
                Zero shortcuts on cable sizing, earthing, or structural safety.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Every bolt, MC4 connector, SPD, and battery module in your plant is documented in an
                as-built engineering dossier and backed by real-time performance telemetry.
              </p>
            </div>
            <div className="mt-6">
              <Link to="/contact" className="ips-btn ips-btn-gold text-sm">
                Contact IPS Engineering <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
