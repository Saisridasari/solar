import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SunMedium,
  BatteryCharging,
  Building2,
  Zap,
  Moon,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { IPS_CONTACT } from '../../data/powerSystemData';

type FlowMode = 'sunny' | 'night' | 'outage';

const FLOW_MODES: Record<
  FlowMode,
  {
    label: string;
    icon: typeof SunMedium;
    headline: string;
    detail: string;
    solarOut: string;
    batteryState: string;
    gridState: string;
    loadServed: string;
    solarActive: boolean;
    batteryActive: boolean;
    gridExporting: boolean;
    gridOutage: boolean;
  }
> = {
  sunny: {
    label: 'Peak Solar Day',
    icon: SunMedium,
    headline: 'Solar powers 100% of loads + charges batteries & exports surplus',
    detail:
      'Daytime solar PV feeds critical machinery and appliances first, charges battery banks, and exports surplus units via net metering.',
    solarOut: '48.2 kW',
    batteryState: 'Charging · 94%',
    gridState: 'Exporting +14.6 kW',
    loadServed: '33.6 kW',
    solarActive: true,
    batteryActive: true,
    gridExporting: true,
    gridOutage: false,
  },
  night: {
    label: 'Evening Peak Tariff',
    icon: Moon,
    headline: 'Stored battery energy shaves expensive evening utility slabs',
    detail:
      'When sunlight fades and grid tariffs peak, IPS hybrid inverters seamlessly discharge stored solar power for uninterrupted comfort.',
    solarOut: '0.0 kW',
    batteryState: 'Discharging · 68%',
    gridState: 'Standby · 1.2 kW',
    loadServed: '24.8 kW',
    solarActive: false,
    batteryActive: true,
    gridExporting: false,
    gridOutage: false,
  },
  outage: {
    label: 'Grid Outage (0 ms UPS)',
    icon: ShieldAlert,
    headline: 'True double-conversion Online UPS keeps hospitals & plants running',
    detail:
      'Zero transfer interruption isolates mains anomalies instantly—protecting medical diagnostics, CNC lines, and servers silently.',
    solarOut: '31.5 kW',
    batteryState: 'Online UPS · 88%',
    gridState: 'Isolated (Mains Trip)',
    loadServed: '28.0 kW Protected',
    solarActive: true,
    batteryActive: true,
    gridExporting: false,
    gridOutage: true,
  },
};

export function LivePowerFlowSection() {
  const [flowMode, setFlowMode] = useState<FlowMode>('sunny');
  const flow = FLOW_MODES[flowMode];

  return (
    <section id="power-flow" className="scroll-mt-24 bg-ips-paper py-20 lg:py-24">
      <div className="frame">
        <div className="ips-card p-6 sm:p-10 bg-gradient-to-br from-white via-white to-ips-sky/60">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-ips-line pb-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
                Interactive Power Simulator
              </p>
              <h2 className="display mt-2 text-[clamp(1.7rem,1.1rem+1.9vw,2.5rem)] text-ips-navy">
                Watch how IPS routes clean power in real time
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(FLOW_MODES) as FlowMode[]).map((modeKey) => {
                const m = FLOW_MODES[modeKey];
                const Icon = m.icon;
                const active = flowMode === modeKey;
                return (
                  <button
                    key={modeKey}
                    type="button"
                    onClick={() => setFlowMode(modeKey)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
                      active
                        ? 'bg-ips-navy text-white shadow-sm'
                        : 'bg-white border border-ips-line text-ips-ink hover:bg-ips-sky'
                    }`}
                  >
                    <Icon size={14} className={active ? 'text-ips-gold' : 'text-ips-blue'} />
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 items-center">
            {/* Visual Node Flow */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 items-stretch">
              {[
                {
                  title: 'Solar PV',
                  val: flow.solarOut,
                  active: flow.solarActive,
                  icon: SunMedium,
                  tone: 'border-amber-300 bg-ips-cream text-ips-gold-deep',
                },
                {
                  title: 'IPS Power Core',
                  val: flow.loadServed,
                  active: true,
                  icon: Zap,
                  tone: 'border-ips-blue bg-ips-sky text-ips-blue',
                },
                {
                  title: 'Battery Bank',
                  val: flow.batteryState,
                  active: flow.batteryActive,
                  icon: BatteryCharging,
                  tone: 'border-emerald-300 bg-emerald-50 text-emerald-700',
                },
                {
                  title: 'Utility Grid',
                  val: flow.gridState,
                  active: !flow.gridOutage,
                  icon: Building2,
                  tone: flow.gridOutage
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : flow.gridExporting
                      ? 'border-sky-300 bg-sky-50 text-ips-blue'
                      : 'border-slate-200 bg-slate-50 text-slate-600',
                },
              ].map((node) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.title}
                    layout
                    className={`rounded-2xl border p-4 flex flex-col justify-between transition-opacity ${
                      node.active ? 'opacity-100' : 'opacity-65'
                    } ${node.tone}`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={20} />
                      <span
                        className={`h-2 w-2 rounded-full ${
                          node.active ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
                        }`}
                      />
                    </div>
                    <div className="mt-5">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-80">
                        {node.title}
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-extrabold text-ips-navy">
                        {node.val}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Mode Explanation + Direct WhatsApp */}
            <div className="lg:col-span-5 rounded-2xl bg-ips-navy text-white p-6 space-y-4">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold text-ips-gold">
                {flow.label}
              </span>
              <h3 className="text-lg font-extrabold">{flow.headline}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{flow.detail}</p>
              <a
                href={IPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-[#1ebe5d] transition-colors"
              >
                <WhatsAppIcon size={16} />
                Ask IPS on WhatsApp ({IPS_CONTACT.phoneDisplay})
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
