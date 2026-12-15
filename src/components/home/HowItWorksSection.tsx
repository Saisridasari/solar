import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  SunMedium,
  BatteryCharging,
  Cpu,
  Zap,
  ShieldCheck,
  Activity,
  ArrowUpRight,
} from 'lucide-react';
import { HERO_CORE_PILLARS, IPS_SOLUTIONS, JOURNEY_STEPS } from '../../data/powerSystemData';

export function HowItWorksSection() {
  const [selectedPillar, setSelectedPillar] = useState(HERO_CORE_PILLARS[0].id);
  const [systemKva, setSystemKva] = useState(25);

  const upsAlloc = (systemKva * 0.45).toFixed(1);
  const solarAlloc = (systemKva * 0.25).toFixed(1);
  const servoAlloc = (systemKva * 0.18).toFixed(1);
  const inverterAlloc = (systemKva * 0.12).toFixed(1);

  return (
    <>
      {/* Header Band */}
      <section id="how-it-works" className="scroll-mt-24 bg-ips-paper pt-20 lg:pt-28">
        <div className="frame text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            How it works
          </p>
          <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.5vw,3.35rem)] text-ips-navy">
            From power worries to reliable uptime,{' '}
            <span className="text-ips-blue">in four steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-ips-muted">
            IPS brings together Online UPS, Servo Stabilizers, Solar Systems, Isolation
            Transformers, CVT, and Inverter &amp; Batteries under one dependable service roof.
          </p>
        </div>
      </section>

      {/* 4 Interactive Step Rows */}
      <section className="relative bg-ips-paper pb-24 pt-10 lg:pb-32 lg:pt-14">
        <div className="frame space-y-16 lg:space-y-24">
          {/* STEP 01 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-ips-sky px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-ips-blue">
                <span>Step</span>
                <span className="rounded-full bg-ips-blue px-2 py-0.5 text-white">
                  {JOURNEY_STEPS[0].num}
                </span>
              </div>
              <h3 className="display text-2xl sm:text-3xl text-ips-navy">
                {JOURNEY_STEPS[0].title}
              </h3>
              <p className="text-base leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[0].description}
              </p>
              <p className="rounded-2xl border border-ips-line bg-white/75 px-4 py-3 text-xs leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[0].footnote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="ips-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ips-line pb-4">
                  <div>
                    <h4 className="text-lg font-extrabold text-ips-navy">
                      Site Load &amp; Voltage Check
                    </h4>
                    <p className="text-xs text-ips-muted">
                      Verify exact kVA, backup hours &amp; voltage stability on site
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-600">
                    <CheckCircle2 size={14} /> Audit ready
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {[
                    { n: 1, title: 'Connected Load Audit', sub: 'Measure running kVA & surge starting loads' },
                    { n: 2, title: 'Voltage & Neutral Check', sub: 'Detect sags, spikes & neutral-to-earth voltage' },
                    { n: 3, title: 'Backup Runtime Sizing', sub: 'Match Exide / Amaron / Microtek / Luminous / Quanta Ah' },
                    { n: 4, title: 'Solar & Earthing Survey', sub: 'Check rooftop area & chemical earthing resistance' },
                    { n: 5, title: 'Brand & Model Recommendation', sub: 'Clear OEM quote with installation & AMC options' },
                  ].map((row) => (
                    <li
                      key={row.n}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-ips-line bg-ips-paper/60 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ips-navy text-xs font-extrabold text-white">
                          {row.n}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-ips-navy">{row.title}</p>
                          <p className="text-xs text-ips-muted">{row.sub}</p>
                        </div>
                      </div>
                      <CheckCircle2 size={18} className="shrink-0 text-emerald-500" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* STEP 02 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5 lg:order-2 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-ips-sky px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-ips-blue">
                <span>Step</span>
                <span className="rounded-full bg-ips-blue px-2 py-0.5 text-white">
                  {JOURNEY_STEPS[1].num}
                </span>
              </div>
              <h3 className="display text-2xl sm:text-3xl text-ips-navy">
                {JOURNEY_STEPS[1].title}
              </h3>
              <p className="text-base leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[1].description}
              </p>
              <p className="rounded-2xl border border-ips-line bg-white/75 px-4 py-3 text-xs leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[1].footnote}
              </p>
            </div>

            <div className="lg:col-span-7 lg:order-1">
              <div className="ips-card p-6 sm:p-8">
                <div className="border-b border-ips-line pb-4">
                  <h4 className="text-lg font-extrabold text-ips-navy">
                    Choose your IPS Solution
                  </h4>
                  <p className="text-xs text-ips-muted">
                    Click to preview our core hardware categories &amp; OEM brands
                  </p>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {HERO_CORE_PILLARS.map((pillar, idx) => {
                    const active = selectedPillar === pillar.id;
                    const Icons = [Zap, SunMedium, Cpu, BatteryCharging];
                    const Icon = Icons[idx];
                    return (
                      <button
                        type="button"
                        key={pillar.id}
                        onClick={() => setSelectedPillar(pillar.id)}
                        className={`text-left rounded-2xl border p-4 transition-all ${
                          active
                            ? 'border-ips-blue bg-ips-sky/70 shadow-sm ring-2 ring-ips-blue/20'
                            : 'border-ips-line bg-white hover:border-ips-blue/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-white border border-ips-line text-ips-blue">
                            <Icon size={16} />
                          </span>
                          <span className="rounded-full bg-ips-cream px-2.5 py-0.5 text-[10px] font-extrabold text-ips-gold-deep">
                            {pillar.badge}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-extrabold text-ips-navy">{pillar.title}</p>
                        <p className="text-xs font-semibold text-ips-blue">{pillar.subtitle}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ips-muted">
                          {pillar.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* STEP 03 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-ips-sky px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-ips-blue">
                <span>Step</span>
                <span className="rounded-full bg-ips-blue px-2 py-0.5 text-white">
                  {JOURNEY_STEPS[2].num}
                </span>
              </div>
              <h3 className="display text-2xl sm:text-3xl text-ips-navy">
                {JOURNEY_STEPS[2].title}
              </h3>
              <p className="text-base leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[2].description}
              </p>
              <p className="rounded-2xl border border-ips-line bg-white/75 px-4 py-3 text-xs leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[2].footnote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="ips-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ips-line pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-ips-muted">
                      Facility Load Allocation
                    </p>
                    <p className="mt-0.5 text-3xl font-extrabold text-ips-navy">
                      {systemKva.toFixed(0)} <span className="text-lg text-ips-blue">kVA</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {['Online UPS', 'Servo', 'Isolation'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-ips-cream border border-ips-gold/40 px-2.5 py-1 text-[11px] font-extrabold text-ips-gold-deep"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive kVA Slider */}
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-bold text-ips-muted mb-1">
                    <span>Scale plant capacity</span>
                    <span className="text-ips-navy">5 kVA – 200 kVA</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={200}
                    step={5}
                    value={systemKva}
                    onChange={(e) => setSystemKva(Number(e.target.value))}
                    aria-label="Scale plant capacity in kVA"
                    className="ips-range"
                    style={{ ['--fill' as string]: `${((systemKva - 5) / 195) * 100}%` }}
                  />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: 'Online UPS', val: `${upsAlloc} kVA`, color: 'bg-ips-sky text-ips-blue' },
                    { label: 'Solar PV', val: `${solarAlloc} kWp`, color: 'bg-ips-cream text-ips-gold-deep' },
                    { label: 'Servo + Iso', val: `${servoAlloc} kVA`, color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Inverter Bank', val: `${inverterAlloc} kVA`, color: 'bg-slate-100 text-ips-navy' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-ips-line p-3 text-center"
                    >
                      <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${item.color}`}>
                        {item.label}
                      </span>
                      <p className="mt-2 text-lg font-extrabold text-ips-navy">{item.val}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-xs font-semibold text-ips-muted">
                  Online UPS · Servo Stabilizer · Isolation Transformer · CVT · Solar &amp; Batteries
                </p>
              </div>
            </div>
          </motion.div>

          {/* STEP 04 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5 lg:order-2 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-ips-sky px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-ips-blue">
                <span>Step</span>
                <span className="rounded-full bg-ips-blue px-2 py-0.5 text-white">
                  {JOURNEY_STEPS[3].num}
                </span>
              </div>
              <h3 className="display text-2xl sm:text-3xl text-ips-navy">
                {JOURNEY_STEPS[3].title}
              </h3>
              <p className="text-base leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[3].description}
              </p>
              <p className="rounded-2xl border border-ips-line bg-white/75 px-4 py-3 text-xs leading-relaxed text-ips-muted">
                {JOURNEY_STEPS[3].footnote}
              </p>
            </div>

            <div className="lg:col-span-7 lg:order-1">
              <div className="ips-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ips-line pb-4">
                  <div>
                    <h4 className="text-lg font-extrabold text-ips-navy">Complete IPS Coverage</h4>
                    <p className="text-xs text-ips-muted">
                      Active backup, voltage safety &amp; 24/7 service protection
                    </p>
                  </div>
                  <span className="rounded-full bg-ips-sky px-3.5 py-1 text-xs font-extrabold text-ips-blue">
                    Uptime SLA: 99.98%
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {IPS_SOLUTIONS.map((sol, idx) => {
                    const Icons = [Zap, ShieldCheck, SunMedium, BatteryCharging, Activity];
                    const Icon = Icons[idx];
                    return (
                      <div
                        key={sol.id}
                        className="flex items-center justify-between rounded-2xl border border-ips-line bg-ips-paper/50 p-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                            style={{ background: sol.gradient }}
                          >
                            <Icon size={18} />
                          </span>
                          <div>
                            <p className="text-sm font-extrabold text-ips-navy">{sol.title}</p>
                            <p className="text-[11px] font-semibold text-ips-muted">
                              {sol.metricLabel}: <span className="text-ips-navy">{sol.metricValue}</span>
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight size={16} className="text-ips-blue shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
