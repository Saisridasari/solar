import { motion } from 'framer-motion';
import {
  Layers,
  Compass,
  Award,
  Wrench,
  Headphones,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_ADVANTAGES } from '../../data/powerSystemData';

const ICONS = [Layers, Compass, Award, Wrench, Headphones, ShieldCheck, Users];

export function CapabilitiesBento() {
  return (
    <section className="relative isolate overflow-hidden bg-ips-paper py-20 lg:py-28">
      <div className="frame">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Why Choose IPS?
          </p>
          <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
            Why Customers Choose{' '}
            <span className="text-ips-blue">Integrated Power Systems</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ips-muted leading-relaxed">
            Choosing the right power equipment is important for performance, safety and long-term
            reliability. At IPS, we focus on providing suitable products and dependable support
            throughout the equipment lifecycle.
          </p>
        </div>

        {/* First 6 Advantages in a balanced 3x2 grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ADVANTAGES.slice(0, 6).map((adv, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.article
                key={adv.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="ips-card p-6 sm:p-7 flex flex-col justify-between bg-white hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ips-sky text-ips-blue">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold text-ips-navy">{adv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ips-muted">{adv.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 7th Advantage Full-Width Highlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="ips-card mt-5 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gradient-to-r from-white via-white to-ips-sky/60"
        >
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ips-navy text-ips-gold">
              <Users size={22} />
            </span>
            <div>
              <h3 className="text-xl font-extrabold text-ips-navy">
                {WHY_CHOOSE_ADVANTAGES[6].title}
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ips-muted">
                {WHY_CHOOSE_ADVANTAGES[6].description}
              </p>
            </div>
          </div>
          <div className="shrink-0 rounded-2xl border border-ips-line bg-white px-5 py-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ips-muted">
              IPS Promise
            </p>
            <p className="text-base font-extrabold text-ips-blue">Right-Sized Solutions</p>
          </div>
        </motion.div>

        {/* IPS Field Showcase Strip */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              img: '/images/hero-ups-room.jpg',
              tag: '1kVA to 120kVA+',
              title: 'Online UPS Systems',
              caption: 'Continuous double-conversion backup for hospitals, diagnostics & IT.',
            },
            {
              img: '/images/power-conditioning.jpg',
              tag: 'Automatic Regulation',
              title: 'Servo Voltage Stabilizers',
              caption: 'Safeguard CNC machinery, medical equipment and commercial loads.',
            },
            {
              img: '/images/solar-hybrid.jpg',
              tag: 'On-Grid · Off-Grid · Hybrid',
              title: 'Solar Power Systems',
              caption: 'Residential, commercial & industrial rooftop solar energy installations.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="ips-card group overflow-hidden flex flex-col justify-between bg-white"
            >
              <div className="relative h-52 overflow-hidden bg-ips-navy">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-ips-navy shadow-sm">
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
      </div>
    </section>
  );
}
