import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, ShieldCheck, HelpCircle, Cpu, Building2 } from 'lucide-react';

const EXPLORE_CARDS = [
  {
    to: '/products',
    eyebrow: 'Products',
    title: 'From solar generation to 0 ms power backup',
    items: ['Solar PV & EV Canopies', 'Online UPS & Inverters', 'Tubular, SMF & LFP Batteries', 'Servo Stabilizers & CVT'],
    icon: Cpu,
  },
  {
    to: '/#how-it-works',
    eyebrow: 'How it works',
    title: 'From high bills to living power, in four steps',
    items: ['1. Site & Load Audit', '2. Pick an architecture', '3. Commission Power Core', '4. Monitor & save'],
    icon: Compass,
  },
  {
    to: '/solutions',
    eyebrow: 'Solutions',
    title: 'Five gateways to energy independence',
    items: ['Solar PV Arrays', 'LFP Battery Storage', 'Grid & Net Metering', 'Smart Microgrid Control', '24/7 Telemetry'],
    icon: Cpu,
  },
  {
    to: '/architectures',
    eyebrow: 'Architectures',
    title: 'Four engineered starting points',
    items: ['On-Grid Solar', 'Hybrid Solar + BESS', 'Industrial Microgrid', 'Smart Backup & EV'],
    icon: Layers,
  },
  {
    to: '/safety',
    eyebrow: 'Safety & Standards',
    title: 'How we protect your roof, equipment & grid',
    items: ['IEC 61215 / 62109', 'Type-2 AC/DC SPDs', 'CEIG & DISCOM sign-off', 'BMS thermal safety'],
    icon: ShieldCheck,
  },
  {
    to: '/faq',
    eyebrow: 'FAQs',
    title: 'Engineering & ROI questions, answered',
    items: ['Payback & subsidies', 'Roof waterproofing', 'PV-DG synchronization', 'Preventive AMC'],
    icon: HelpCircle,
  },
];

export function ExploreDirectory() {
  return (
    <section className="bg-ips-paper py-24 lg:py-32">
      <div className="frame">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Explore IPS
          </p>
          <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
            Everything about your power, one tap away
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ips-muted">
            Start wherever you like. Each page goes deeper into one layer of our clean power
            architecture.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.eyebrow}
                to={card.to}
                className="ips-card group p-6 sm:p-7 flex flex-col justify-between hover:border-ips-blue/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-blue">
                      {card.eyebrow}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ips-sky text-ips-blue group-hover:bg-ips-blue group-hover:text-white transition-colors">
                      <Icon size={17} />
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold text-ips-navy group-hover:text-ips-blue transition-colors">
                    {card.title}
                  </h3>
                  <ul className="mt-4 space-y-1.5 text-sm text-ips-muted">
                    {card.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-ips-gold" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-ips-blue">
                  Open {card.eyebrow} <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}

          {/* About CTA Full-Width Card */}
          <div className="ips-card lg:col-span-3 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-ips-navy text-white border-ips-navy">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-ips-gold">
                  <Building2 size={16} />
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                  About IPS
                </span>
              </div>
              <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-white">
                Built to put clean power to work
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                A 360° power engineering ecosystem uniting solar photovoltaics, Online UPS, lithium
                &amp; tubular storage, voltage conditioning, and 24/7 support for homes, hospitals,
                and industries.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/products" className="ips-btn ips-btn-gold !min-h-[44px] text-sm">
                Explore Products <ArrowRight size={15} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-white/90 hover:text-ips-gold transition-colors"
              >
                Read story →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
