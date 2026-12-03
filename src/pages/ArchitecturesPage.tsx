import { ArrowRight, CheckCircle2, SunMedium, BatteryCharging, Cpu, PlugZap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ARCHITECTURES, IPS_CONTACT } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const ICONS = [SunMedium, BatteryCharging, Cpu, PlugZap];

const ARCH_IMAGES: Record<string, string> = {
  'on-grid': '/images/solar-hybrid.jpg',
  'hybrid-bess': '/images/hero-ups-room.jpg',
  microgrid: '/images/power-conditioning.jpg',
  'smart-backup': '/images/battery-banks.jpg',
};

export function ArchitecturesPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              IPS Power Architectures
            </p>
            <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
              Four engineered starting points,{' '}
              <span className="text-ips-blue">tailored to your load.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
              Whether you need rooftop solar, zero-transfer Online UPS + battery backup, servo
              voltage conditioning, or industrial microgrids, pick the IPS architecture built for
              your facility.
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

        {/* 4 Architecture Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {ARCHITECTURES.map((arch, idx) => {
            const Icon = ICONS[idx];
            return (
              <article key={arch.id} className="ips-card p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="mb-5 h-52 overflow-hidden rounded-2xl border border-ips-line bg-ips-navy">
                    <img
                      src={ARCH_IMAGES[arch.id]}
                      alt={arch.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ips-sky text-ips-blue">
                      <Icon size={22} />
                    </span>
                    <span className="rounded-full bg-ips-cream border border-ips-gold/40 px-3 py-1 text-xs font-extrabold text-ips-gold-deep">
                      {arch.badge}
                    </span>
                  </div>

                  <h2
                    className="mt-5 text-2xl sm:text-3xl font-extrabold"
                    style={{
                      background: arch.gradientText,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {arch.title}
                  </h2>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.14em] text-ips-muted">
                    {arch.subtitle} · {arch.capacityRange}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ips-ink">{arch.idealFor}</p>

                  <ul className="mt-5 space-y-2.5">
                    {arch.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-ips-muted">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-ips-blue" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-ips-line">
                  <Link
                    to="/contact"
                    className="ips-btn ips-btn-blue w-full !min-h-[46px] text-sm"
                  >
                    Explore {arch.title} <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
