import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPARISON_CHAPTERS } from '../../data/powerSystemData';

const POWER_CHIPS = ['Solar PV', 'LFP BESS', 'Hybrid Inverter', 'DG Sync', 'EV Charger', 'Net Meter'];

export function TwoYearsComparison() {
  const [withIps, setWithIps] = useState(false);

  return (
    <section
      className={`relative overflow-hidden py-24 transition-colors duration-700 lg:py-32 ${
        withIps ? 'bg-[#EEF5FF]' : 'bg-[#F1F2F5]'
      }`}
    >
      <div className="frame">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Why IPS
          </p>
          <h2 className="display mt-3 text-[clamp(1.9rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
            Your power.{' '}
            <span className="relative inline-block">
              Two different years.
              <motion.svg
                viewBox="0 0 300 14"
                className="absolute -bottom-2 left-0 w-full"
                aria-hidden="true"
              >
                <motion.path
                  d="M3 9 C 80 2, 180 2, 297 8"
                  fill="none"
                  stroke="#F2B92B"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.25 }}
                />
              </motion.svg>
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ips-muted">
            Your rooftop, chillers, production lines, EV chargers, and utility meter followed
            through one year. First the way it goes on unstable grid &amp; diesel, then the way it
            runs with <strong className="text-ips-navy">IPS</strong>.
          </p>

          {/* Animated Pill Switch */}
          <div
            className="mt-8 inline-flex rounded-full bg-white p-1.5 shadow-[0_10px_30px_-18px_rgba(11,27,58,0.5)] ring-1 ring-ips-line"
            role="tablist"
            aria-label="Choose a year scenario"
          >
            {[
              { val: false, label: 'Unplanned Grid & Gensets', icon: AlertTriangle },
              { val: true, label: 'With IPS', icon: Sparkles },
            ].map((tab) => {
              const active = withIps === tab.val;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.label}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setWithIps(tab.val)}
                  className={`relative flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-colors ${
                    active
                      ? tab.val
                        ? 'text-ips-navy'
                        : 'text-white'
                      : 'text-ips-muted hover:text-ips-navy'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="why-switch"
                      className={`absolute inset-0 rounded-full ${
                        tab.val ? 'bg-ips-gold' : 'bg-slate-600'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={15} />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Asset Chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            {POWER_CHIPS.map((chip) => (
              <span
                key={chip}
                className={`rounded-full px-3 py-1 text-xs font-bold border transition-colors ${
                  withIps
                    ? 'bg-white border-ips-blue/30 text-ips-blue'
                    : 'bg-white/70 border-slate-300 text-slate-500'
                }`}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* 6 Chronological Chapters */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COMPARISON_CHAPTERS.map((ch) => (
            <motion.div
              key={ch.chapter}
              layout
              className={`rounded-[24px] border p-6 transition-all duration-300 ${
                withIps
                  ? 'border-ips-blue/25 bg-white shadow-[0_12px_30px_-18px_rgba(30,111,232,0.35)]'
                  : 'border-slate-200 bg-white/85'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ips-muted">
                  Chapter {ch.chapter}
                </span>
                {withIps && (
                  <span className="rounded-full bg-ips-cream border border-ips-gold/50 px-2.5 py-0.5 text-[10px] font-extrabold text-ips-gold-deep">
                    {ch.impactBadge}
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-lg font-extrabold text-ips-navy">{ch.title}</h3>
              <p className="mt-2 text-xs italic text-ips-muted">{ch.quote}</p>
              <div
                className={`mt-4 rounded-2xl p-3.5 text-sm font-semibold leading-snug ${
                  withIps
                    ? 'bg-ips-sky text-ips-navy'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {withIps ? ch.withIps : ch.withoutIps}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Summary Strip */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[28px] border border-ips-line bg-white p-6 sm:p-8 shadow-sm">
          <div>
            <p className="text-lg sm:text-xl font-extrabold text-ips-navy">
              {withIps ? (
                <>
                  A year with IPS:{' '}
                  <span className="text-ips-blue">predictable, resilient, and cash-positive.</span>
                </>
              ) : (
                <>
                  A year on raw grid &amp; diesel:{' '}
                  <span className="text-slate-500">expensive, reactive, and rising every tariff cycle.</span>
                </>
              )}
            </p>
          </div>
          {!withIps ? (
            <button
              onClick={() => setWithIps(true)}
              className="ips-btn ips-btn-gold shrink-0 text-sm"
            >
              See it with IPS <ArrowRight size={16} />
            </button>
          ) : (
            <Link to="/architectures" className="ips-btn ips-btn-blue shrink-0 text-sm">
              Explore IPS Architectures <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
