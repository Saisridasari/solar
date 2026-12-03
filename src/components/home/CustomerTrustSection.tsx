import { motion } from 'framer-motion';
import {
  Star,
  Quote,
  CheckCircle2,
  Factory,
  Building2,
  Home,
  HeartPulse,
  Truck,
  GraduationCap,
  Phone,
} from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { IPS_CONTACT } from '../../data/powerSystemData';

const STATS = [
  { value: '0 ms', label: 'Online UPS Transfer Time' },
  { value: '1,200+', label: 'Hospitals, Plants & Homes Powered' },
  { value: '24/7', label: 'Emergency Field Support & AMC' },
  { value: '99.98%', label: 'Continuous Uptime Across Sites' },
];

const TESTIMONIALS = [
  {
    name: 'Gowthami Multi Speciality Hospital',
    role: 'Armoor · 20 kVA 3-Phase Input / 1-Phase Output Online UPS',
    impact: 'Zero medical equipment interruption',
    quote:
      'IPS commissioned our 20 kVA Online UPS and battery bank cleanly on schedule. Critical ICU, diagnostic, and OT equipment stay completely protected from power cuts and voltage surges.',
    site: '20 kVA Online UPS Commissioned',
  },
  {
    name: 'Little Star Children Hospital',
    role: 'Kothagudem · 10 kVA Online UPS & Isolation Transformer',
    impact: 'Galvanic safety + SMF backup',
    quote:
      'With an Isolation Transformer and Exide Safe+ SMF battery bank engineered by IPS, our neonatal and pediatric monitors receive pure, noise-free power 24 hours a day.',
    site: '10 kVA Online UPS + Isolation',
  },
  {
    name: 'Precision Industrial & Solar Clients',
    role: 'Hyderabad Industrial Corridor · Servo + Solar Hybrid',
    impact: 'Voltage stability & clean solar yield',
    quote:
      'Combining precision Servo Voltage Stabilizers with rooftop Solar Hybrid systems stabilized our plant voltage while sharply cutting monthly utility and generator running costs.',
    site: 'Servo + Solar Hybrid Core',
  },
];

const SECTORS = [
  { name: 'Hospitals & ICU Labs', icon: HeartPulse },
  { name: 'Manufacturing & CNC', icon: Factory },
  { name: 'Cold Chains & Warehouses', icon: Truck },
  { name: 'Corporate Offices', icon: Building2 },
  { name: 'Schools & Institutes', icon: GraduationCap },
  { name: 'Homes & Villas', icon: Home },
];

export function CustomerTrustSection() {
  return (
    <section className="bg-ips-paper py-24 lg:py-32">
      <div className="frame">
        {/* Header + Stats */}
        <div className="grid gap-10 lg:grid-cols-12 items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Proven Customer Impact
            </p>
            <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
              Trusted by hospitals, factories,{' '}
              <span className="text-ips-blue">and modern homes</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ips-muted">
              Led by <strong className="text-ips-navy">{IPS_CONTACT.contactPerson}</strong> and our
              24/7 field engineering team in Hyderabad, IPS delivers dependable sales,
              installation, AMC, and rental power solutions.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            {STATS.map((st) => (
              <div
                key={st.label}
                className="rounded-2xl border border-ips-line bg-white p-4 sm:p-5 shadow-xs"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-ips-navy">{st.value}</p>
                <p className="mt-1 text-xs font-semibold text-ips-muted">{st.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sector Chips */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {SECTORS.map((s) => {
            const Icon = s.icon;
            return (
              <span
                key={s.name}
                className="inline-flex items-center gap-2 rounded-full border border-ips-line bg-white px-4 py-2 text-xs font-extrabold text-ips-navy"
              >
                <Icon size={14} className="text-ips-blue" />
                {s.name}
              </span>
            );
          })}
        </div>

        {/* 3 Customer Stories */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="ips-card p-7 flex flex-col justify-between bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1 text-ips-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={18} className="text-ips-blue/40" />
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-extrabold text-emerald-700">
                  <CheckCircle2 size={12} /> {t.impact}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-ips-ink">“{t.quote}”</p>
              </div>

              <div className="mt-6 pt-4 border-t border-ips-line">
                <p className="text-sm font-extrabold text-ips-navy">{t.name}</p>
                <p className="text-xs text-ips-muted">{t.role}</p>
                <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-ips-blue">
                  {t.site}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Direct WhatsApp & Call Banner */}
        <div className="mt-10 rounded-[28px] bg-ips-navy p-7 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-gold">
              Sales · Installation · AMC · Power Rentals
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Need immediate power sizing or emergency UPS support?
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Reach <strong className="text-white">{IPS_CONTACT.contactPerson}</strong> directly on
              WhatsApp or phone for rapid response.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={IPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] !min-h-[48px] text-sm shadow-lg"
            >
              <WhatsAppIcon size={18} />
              WhatsApp {IPS_CONTACT.phoneDisplay}
            </a>
            <a
              href={IPS_CONTACT.secondaryPhoneTel}
              className="ips-btn ips-btn-gold !min-h-[48px] text-sm"
            >
              <Phone size={16} />
              Call {IPS_CONTACT.secondaryPhoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
