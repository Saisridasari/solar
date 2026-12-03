import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  SunMedium,
  BatteryCharging,
  Cpu,
  PlugZap,
  Gauge,
  ShieldCheck,
  Activity,
  ArrowUpRight,
} from 'lucide-react';
import { ARCHITECTURES, FIVE_GATEWAYS, JOURNEY_STEPS } from '../../data/powerSystemData';

export function HowItWorksSection() {
  const [selectedArch, setSelectedArch] = useState(ARCHITECTURES[1].id);
  const [systemKw, setSystemKw] = useState(50);

  const solarAlloc = (systemKw * 0.55).toFixed(1);
  const bessAlloc = (systemKw * 0.25).toFixed(1);
  const criticalAlloc = (systemKw * 0.12).toFixed(1);
  const exportAlloc = (systemKw * 0.08).toFixed(1);

  return (
    <>
      {/* Header Band */}
      <section id="how-it-works" className="scroll-mt-24 bg-ips-paper pt-20 lg:pt-28">
        <div className="frame text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            How it works
          </p>
          <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.5vw,3.35rem)] text-ips-navy">
            From high bills to living power,{' '}
            <span className="text-ips-blue">in four steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-ips-muted">
            IPS turns fragmented rooftops, utility meters, and backup batteries into a single
            engineered Power Core you can monitor, expand, and profit from. Here&apos;s the journey.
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
                      Site Engineering Audit
                    </h4>
                    <p className="text-xs text-ips-muted">
                      Verify roof, load &amp; utility readiness for Power Core sizing
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-600">
                    <CheckCircle2 size={14} /> Audit complete
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {[
                    { n: 1, title: 'Roof & Shadow LiDAR Scan', sub: '3D irradiance map & tilt angle design' },
                    { n: 2, title: 'Sanctioned Load & Tariff Audit', sub: '12-month kWh, kVAh & MD penalty review' },
                    { n: 3, title: 'Structural & Earthing Check', sub: 'Wind-load safety & soil resistivity test' },
                    { n: 4, title: 'Net-Metering Feasibility', sub: 'DISCOM transformer capacity verification' },
                    { n: 5, title: '25-Year Financial ROI Model', sub: 'Payback, IRR & Accelerated Depreciation' },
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
                    Choose an architecture
                  </h4>
                  <p className="text-xs text-ips-muted">
                    Click to preview each system configuration &amp; capacity tier
                  </p>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {ARCHITECTURES.map((arch, idx) => {
                    const active = selectedArch === arch.id;
                    const Icons = [SunMedium, BatteryCharging, Cpu, PlugZap];
                    const Icon = Icons[idx];
                    return (
                      <button
                        type="button"
                        key={arch.id}
                        onClick={() => setSelectedArch(arch.id)}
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
                            {arch.capacityRange}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-extrabold text-ips-navy">{arch.title}</p>
                        <p className="text-xs font-semibold text-ips-blue">{arch.subtitle}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ips-muted">
                          {arch.badge}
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
                      Unified Power Core Capacity
                    </p>
                    <p className="mt-0.5 text-3xl font-extrabold text-ips-navy">
                      {systemKw.toFixed(1)} <span className="text-lg text-ips-blue">kWp</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {['N-Type TOPCon', 'LFP 48V/400V', 'IP65'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-ips-cream border border-ips-gold/40 px-2.5 py-1 text-[11px] font-extrabold text-ips-gold-deep"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Slider */}
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-bold text-ips-muted mb-1">
                    <span>Scale plant capacity</span>
                    <span className="text-ips-navy">5 kWp – 250 kWp</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={250}
                    step={5}
                    value={systemKw}
                    onChange={(e) => setSystemKw(Number(e.target.value))}
                    aria-label="Scale plant capacity in kWp"
                    className="ips-range"
                    style={{ ['--fill' as string]: `${((systemKw - 5) / 245) * 100}%` }}
                  />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: 'Daytime Loads', val: `${solarAlloc} kW`, color: 'bg-ips-sky text-ips-blue' },
                    { label: 'BESS Charge', val: `${bessAlloc} kW`, color: 'bg-ips-cream text-ips-gold-deep' },
                    { label: 'Critical UPS', val: `${criticalAlloc} kW`, color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Grid Export', val: `${exportAlloc} kW`, color: 'bg-slate-100 text-ips-navy' },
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
                  Solar · LFP Storage · DG Sync · Utility Net Metering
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
                    <h4 className="text-lg font-extrabold text-ips-navy">Your live gateways</h4>
                    <p className="text-xs text-ips-muted">
                      Active Power Core telemetry &amp; dispatch orchestration
                    </p>
                  </div>
                  <span className="rounded-full bg-ips-sky px-3.5 py-1 text-xs font-extrabold text-ips-blue">
                    Generation today: {(systemKw * 4.6).toFixed(0)} kWh
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {FIVE_GATEWAYS.map((gw, idx) => {
                    const Icons = [SunMedium, BatteryCharging, Gauge, ShieldCheck, Activity];
                    const Icon = Icons[idx];
                    return (
                      <div
                        key={gw.id}
                        className="flex items-center justify-between rounded-2xl border border-ips-line bg-ips-paper/50 p-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                            style={{ background: gw.gradient }}
                          >
                            <Icon size={18} />
                          </span>
                          <div>
                            <p className="text-sm font-extrabold text-ips-navy">{gw.title}</p>
                            <p className="text-[11px] font-semibold text-ips-muted">
                              {gw.metricLabel}: <span className="text-ips-navy">{gw.metricValue}</span>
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
