import { motion } from 'framer-motion';
import {
  SunMedium,
  Zap,
  ArrowLeftRight,
  Banknote,
  BatteryCharging,
  ShieldCheck,
  Award,
} from 'lucide-react';

const CAPABILITY_CARDS = [
  {
    title: 'N-Type TOPCon generation',
    desc: 'High-efficiency bifacial modules capture direct and reflected irradiance from sunrise to dusk.',
    badge: '22.8% Eff.',
    icon: SunMedium,
    accent: 'bg-ips-cream text-ips-gold-deep border-ips-gold/40',
  },
  {
    title: 'Switch in under 10 ms',
    desc: 'Grid disturbances never interrupt CNC lines, medical equipment, servers, or home appliances.',
    badge: '<10 ms UPS',
    icon: Zap,
    accent: 'bg-ips-sky text-ips-blue border-ips-blue/25',
  },
  {
    title: 'Grid & DG synchronization',
    desc: 'Dynamic reverse-power control blends solar with utility supply and diesel generators seamlessly.',
    badge: 'PV ↔ DG ↔ Grid',
    icon: ArrowLeftRight,
    accent: 'bg-slate-100 text-ips-navy border-slate-300',
  },
  {
    title: 'Slash electricity bills up to 75%',
    desc: 'Offset daytime tariffs, cap maximum kVA demand charges, and bank surplus kWh via net metering.',
    badge: '3–4 yr Payback',
    icon: Banknote,
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    title: 'Thermal-safe LFP storage',
    desc: 'Modular LiFePO4 battery racks deliver 6,000+ cycles with multi-level BMS safety and zero fumes.',
    badge: '6,000+ Cycles',
    icon: BatteryCharging,
    accent: 'bg-ips-cream text-ips-gold-deep border-ips-gold/40',
  },
  {
    title: 'Surge, lightning & fire guard',
    desc: 'Type-2 AC/DC SPDs, dedicated chemical earthing pits, and rapid-shutdown isolation built in.',
    badge: 'IEC 62109',
    icon: ShieldCheck,
    accent: 'bg-ips-sky text-ips-blue border-ips-blue/25',
  },
];

export function CapabilitiesBento() {
  return (
    <section className="relative isolate overflow-hidden bg-ips-paper py-20 lg:py-28">
      <div className="frame">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            One Unified Power Core
          </p>
          <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
            Everything your power can do
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="ips-card p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ips-paper border border-ips-line text-ips-blue">
                      <Icon size={20} />
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-extrabold ${card.accent}`}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold text-ips-navy">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ips-muted">{card.desc}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* IPS Engineering Showcase Strip */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              img: '/images/hero-ups-room.jpg',
              tag: '0 ms Double-Conversion',
              title: 'Industrial Online UPS Rooms',
              caption: 'True online double-conversion backup isolating critical medical & IT loads.',
            },
            {
              img: '/images/power-conditioning.jpg',
              tag: 'Voltage Conditioning',
              title: 'Servo Stabilizers & Isolation',
              caption: 'Microprocessor servo regulation and copper-wound galvanic isolation.',
            },
            {
              img: '/images/solar-hybrid.jpg',
              tag: 'Clean Solar & Storage',
              title: 'Solar Hybrid & Battery Banks',
              caption: 'On-grid, off-grid, and hybrid solar systems paired with tubular & SMF racks.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="ips-card group overflow-hidden flex flex-col justify-between"
            >
              <div className="relative h-52 overflow-hidden bg-ips-navy">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-extrabold text-ips-navy shadow-sm backdrop-blur-sm">
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold text-ips-navy">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ips-muted">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Full Ownership Banner Card (7th bento item matching LIMOVI's "Still yours in custody") */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="ips-card mt-5 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gradient-to-r from-white via-white to-ips-sky/60"
        >
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ips-navy text-ips-gold">
              <Award size={22} />
            </span>
            <div>
              <h3 className="text-xl font-extrabold text-ips-navy">
                100% asset ownership, 25-year performance shield
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ips-muted">
                Every solar module, LFP battery rack, and microgrid controller commissioned by IPS
                stays your hard-earning energy asset with full OEM serial traceability and
                SLA-backed preventive maintenance.
              </p>
            </div>
          </div>
          <div className="shrink-0 rounded-2xl border border-ips-line bg-white px-5 py-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ips-muted">
              Asset Owner
            </p>
            <p className="text-lg font-extrabold text-ips-blue">You · 25+ Yrs</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
