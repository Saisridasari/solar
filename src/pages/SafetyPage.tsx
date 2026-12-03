import { ShieldCheck, Flame, Zap, FileCheck2, Droplets, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SAFETY_PILLARS = [
  {
    icon: Zap,
    title: 'Surge, Earthing & Lightning Defense',
    desc: 'Every DC string and AC distribution board is guarded with Type-2 Surge Protection Devices (SPDs), dedicated chemical/copper earthing pits (< 1 Ω resistance), and ESE/Franklin Lightning Arrestors.',
    tag: 'IEC 62305 / IS 3043',
  },
  {
    icon: Flame,
    title: 'Thermal-Safe LiFePO4 Battery Chemistry',
    desc: 'We deploy exclusively Lithium Iron Phosphate (LFP) racks with active cell-level BMS monitoring, over-current breakers, and automatic thermal cut-offs—eliminating thermal runaway risks.',
    tag: 'UL 9540A / IEC 62619',
  },
  {
    icon: Droplets,
    title: 'Zero-Leak Structural & Roof Integrity',
    desc: 'Standing-seam metal roofs receive clamp-lock aluminum rails with zero drilling. RCC rooftops use elevated structures sealed with multi-coat elastomeric waterproofing and 180 km/h wind-load certification.',
    tag: 'IS 875 Wind-Load Tested',
  },
  {
    icon: Lock,
    title: 'Anti-Islanding & Rapid Shutdown',
    desc: 'IEEE 1547 compliant anti-islanding immediately isolates grid back-feed during utility line maintenance, protecting linemen and downstream equipment.',
    tag: 'IEEE 1547 / IEC 62109',
  },
  {
    icon: FileCheck2,
    title: 'CEIG, DISCOM & MNRE Compliance Desk',
    desc: 'Our regulatory engineering team manages single-line diagrams (SLDs), Chief Electrical Inspector (CEIG) inspections, bi-directional net-metering commissioning, and subsidy paperwork.',
    tag: 'End-to-End Turnkey Sign-Off',
  },
  {
    icon: ShieldCheck,
    title: 'Encrypted Telemetry & Role-Based Access',
    desc: 'SCADA gateways use TLS-encrypted telemetry channels isolated from your corporate LAN so operational power data stays private and tamper-evident.',
    tag: 'TLS 1.3 Telemetry',
  },
];

export function SafetyPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Safety &amp; Engineering Compliance
          </p>
          <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
            How we protect your roof,{' '}
            <span className="text-ips-blue">switchgear &amp; grid.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
            High-voltage DC arrays and industrial battery racks demand zero-compromise engineering.
            Here are the electrical, structural, and regulatory safeguards built into every IPS
            installation.
          </p>
        </div>

        <div id="ceig" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SAFETY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="ips-card p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ips-sky text-ips-blue">
                      <Icon size={20} />
                    </span>
                    <span className="rounded-full bg-ips-cream border border-ips-gold/40 px-3 py-1 text-[11px] font-extrabold text-ips-gold-deep">
                      {item.tag}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-extrabold text-ips-navy">{item.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ips-muted">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="ips-card mt-12 p-7 sm:p-10 bg-ips-navy text-white border-ips-navy flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-gold">
              Inspection Ready
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Need a structural &amp; electrical safety audit for an existing solar site?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              We perform thermal imaging, earthing impedance verification, and inverter health
              diagnostics across commercial and residential plants.
            </p>
          </div>
          <Link to="/contact" className="ips-btn ips-btn-gold shrink-0 text-sm">
            Contact Engineering Desk <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
