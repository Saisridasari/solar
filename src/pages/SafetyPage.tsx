import { ShieldCheck, Zap, BatteryCharging, SunMedium, Cpu, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IPS_CONTACT } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const SAFETY_PILLARS = [
  {
    icon: Zap,
    title: 'Online UPS 0 ms Isolation & Bypass',
    desc: 'Our Elnova, Microtek, Fuji, Emerson, and APC Online UPS systems feature automatic static bypass, overload protection, and pure sine-wave isolation so critical medical and IT equipment stay protected from grid trips.',
    tag: 'Online UPS Safety',
  },
  {
    icon: BatteryCharging,
    title: 'SMF & Tubular Battery Bank Safety',
    desc: 'Sealed maintenance-free Exide & Quanta SMF batteries prevent acid spills in enclosed rooms, while Exide, Amaron, Microtek, and Luminous tubular banks are installed on ventilated steel racks with DC fusing.',
    tag: 'Exide · Amaron · Quanta',
  },
  {
    icon: ShieldCheck,
    title: 'Servo Stabilizer Over/Under-Voltage Cut-Off',
    desc: 'Every IPS Servo Voltage Stabilizer includes high/low voltage cut-off relays, phase-reversal guards, and copper-winding thermal sensors—protecting motors, CNC spindles, and chillers from grid burns.',
    tag: '±1% Voltage Guard',
  },
  {
    icon: Lock,
    title: 'Isolation Transformer Galvanic Shield',
    desc: 'IPS Ultra-Isolation Transformers create complete electrical separation between noisy mains and sensitive loads, eliminating neutral-to-earth leakage and operator shock risk in labs and OTs.',
    tag: 'Galvanic Isolation',
  },
  {
    icon: Cpu,
    title: 'CVT Spike & Short-Circuit Clamping',
    desc: 'Ferro-resonant CVTs absorb high-voltage spikes and survive short-circuits instantaneously with zero moving relays—keeping diagnostic analyzers and PLCs safe 24/7.',
    tag: 'Solid-State CVT Guard',
  },
  {
    icon: SunMedium,
    title: 'Solar Systems Surge, Earthing & Roof Integrity',
    desc: 'IPS Solar Systems use Type-2 AC/DC Surge Protection Devices (SPDs), dedicated chemical earthing pits, IEEE anti-islanding, and leak-proof waterproof mounting across residential and industrial roofs.',
    tag: 'IEC / MNRE Compliant',
  },
];

export function SafetyPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Product &amp; Electrical Safety
          </p>
          <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
            Built-in protection across{' '}
            <span className="text-ips-blue">every IPS product.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
            From Online UPS and Inverter &amp; Battery banks to Servo Stabilizers, Isolation
            Transformers, CVT, and Solar Systems—here is how IPS protects your people, machines,
            and buildings.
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

        <div className="ips-card mt-12 p-7 sm:p-10 bg-ips-navy text-white border-ips-navy flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-gold">
              6-Month Preventive Care
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Need an electrical earthing, UPS, or stabilizer safety check?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Our field engineers inspect battery impedance, neutral-to-earth voltage, cable torque,
              and solar SPD health across existing installations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={IPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] text-sm"
            >
              <WhatsAppIcon size={17} />
              WhatsApp IPS
            </a>
            <Link to="/contact" className="ips-btn ips-btn-gold text-sm">
              Contact Engineering Desk <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
