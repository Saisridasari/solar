import {
  ShieldCheck,
  Zap,
  BatteryCharging,
  SunMedium,
  Cpu,
  Lock,
  ArrowRight,
  CheckCircle2,
  Wrench,
  AlertTriangle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CUSTOMER_SAFETY_GUIDELINES,
  IPS_CONTACT,
  PREVENTIVE_MAINTENANCE_ACTIVITIES,
  SAFE_INSTALLATION_PRACTICES,
  SAFETY_SECTIONS,
} from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const SECTION_ICONS = [Zap, BatteryCharging, ShieldCheck, Lock, Cpu, SunMedium];

export function SafetyPage() {
  return (
    <div className="bg-ips-paper pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="frame space-y-16">
        {/* Page Header */}
        <section className="max-w-4xl space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Safety · Equipment Protection, Safe Installation &amp; Customer Guidelines
          </p>
          <h1 className="display text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
            Power Protection &amp; Electrical Safety{' '}
            <span className="text-ips-blue">You Can Trust</span>
          </h1>
          <div className="space-y-3 text-sm sm:text-base leading-relaxed text-ips-muted">
            <p>
              At Integrated Power Systems (IPS), equipment protection and electrical safety are
              important considerations in every power solution. We understand the importance of
              proper equipment selection, safe installation, appropriate electrical protection and
              regular maintenance.
            </p>
            <p>
              Explore the protection features, installation practices and safety considerations
              associated with our Online UPS Systems, Batteries, Servo Voltage Stabilizers,
              Isolation Transformers, CVT and Solar Power Systems.
            </p>
            <p>
              Our objective is to help customers understand important safety requirements and
              maintain reliable power systems across residential, commercial, healthcare and
              industrial applications.
            </p>
          </div>
        </section>

        {/* 01 - 06. Equipment Protection & Safety Sections */}
        <section className="space-y-6">
          {SAFETY_SECTIONS.map((sec, idx) => {
            const Icon = SECTION_ICONS[idx % SECTION_ICONS.length];
            return (
              <article key={sec.num} className="ips-card p-6 sm:p-9 bg-white space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ips-line pb-5">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ips-sky text-ips-blue">
                      <Icon size={22} />
                    </span>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ips-blue">
                        {sec.num}. Safety &amp; Protection
                      </span>
                      <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-ips-navy">
                        {sec.num}. {sec.title}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-ips-blue">
                        {sec.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-ips-muted">
                  {sec.description}
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-ips-line bg-ips-paper/60 p-5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue mb-3">
                      Protection Features / Safety Measures
                    </p>
                    <ul className="space-y-2">
                      {sec.protectionFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-ips-ink"
                        >
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-ips-line bg-ips-sky/40 p-5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue mb-3">
                      {sec.safetyConsiderationsTitle}
                    </p>
                    <ul className="space-y-2">
                      {sec.safetyConsiderations.map((con) => (
                        <li
                          key={con}
                          className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-ips-navy"
                        >
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-ips-blue" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* 07. Safe Installation Practices & 08. Preventive Maintenance & Safety Inspections */}
        <section className="grid gap-6 lg:grid-cols-2">
          <article className="ips-card p-6 sm:p-8 bg-white flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-blue">
                07. Safe Installation Practices
              </p>
              <h2 className="text-2xl font-extrabold text-ips-navy">
                Safety Begins with Proper Installation
              </h2>
              <p className="text-sm leading-relaxed text-ips-muted">
                At Integrated Power Systems (IPS), we prioritise electrical safety and proper
                installation practices. Every power solution requires suitable equipment selection,
                correct electrical connections and appropriate protection measures to support safe
                and reliable operation.
              </p>
              <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue pt-2">
                Our Installation Safety Practices Include:
              </p>
              <ol className="space-y-2">
                {SAFE_INSTALLATION_PRACTICES.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-semibold text-ips-ink">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ips-navy text-[11px] font-extrabold text-ips-gold">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="pt-3 border-t border-ips-line text-xs text-ips-muted">
              Our focus is to follow suitable installation practices according to equipment
              specifications and applicable electrical safety requirements.
            </p>
          </article>

          <article className="ips-card p-6 sm:p-8 bg-white flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Wrench size={16} className="text-ips-blue" />
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-blue">
                  08. Preventive Maintenance &amp; Safety Inspections
                </p>
              </div>
              <h2 className="text-2xl font-extrabold text-ips-navy">
                Regular Maintenance for Reliable Equipment Operation
              </h2>
              <p className="text-sm leading-relaxed text-ips-muted">
                Regular inspection and preventive maintenance help identify potential electrical and
                equipment-related issues before they affect system performance. IPS provides
                maintenance support for UPS systems, stabilizers, batteries, inverters and other
                power protection equipment.
              </p>
              <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue pt-2">
                Our Maintenance Activities May Include:
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {PREVENTIVE_MAINTENANCE_ACTIVITIES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl border border-ips-line bg-ips-paper/60 px-3 py-2 text-xs font-semibold text-ips-ink"
                  >
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="pt-3 border-t border-ips-line text-xs text-ips-muted">
              Scheduled preventive maintenance can help identify potential issues and support
              reliable equipment operation. Maintenance activities are carried out according to
              equipment type, manufacturer recommendations and agreed service scope.
            </p>
          </article>
        </section>

        {/* 09. Customer Safety Guidelines */}
        <section className="ips-card p-6 sm:p-9 bg-white space-y-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-blue">
              09. Customer Safety Guidelines
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-ips-navy">
              Simple Safety Practices for Better Equipment Protection
            </h2>
            <p className="mt-2 text-sm text-ips-muted">
              Proper equipment usage and regular maintenance are important for safe and reliable
              power system operation.
            </p>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {CUSTOMER_SAFETY_GUIDELINES.map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-ips-line bg-ips-paper/60 p-4 text-sm font-semibold text-ips-ink"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ips-sky text-xs font-extrabold text-ips-blue">
                  {idx + 9}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Need Technical Assistance CTA */}
        <section className="rounded-[32px] bg-ips-navy p-8 sm:p-11 text-white space-y-6 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ips-gold">
              Need Technical Assistance?
            </p>
            <h2 className="display text-2xl sm:text-3xl text-white">
              Your Safety Is Important to Us
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              Whether you need assistance with UPS installation, battery bank configuration,
              voltage stabilizer selection, isolation transformer requirements, solar electrical
              protection or preventive maintenance, Integrated Power Systems is here to help. Our
              team can assist with product selection, technical guidance, installation requirements
              and maintenance enquiries.
            </p>
          </div>

          <div className="pt-5 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ips-gold">
              Integrated Power Systems (IPS) | Powering Homes &amp; Industries
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="ips-btn ips-btn-gold text-sm">
                Get Technical Consultation <ArrowRight size={15} />
              </Link>
              <a
                href={IPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] text-sm"
              >
                <WhatsAppIcon size={17} />
                WhatsApp IPS
              </a>
              <Link
                to="/contact"
                className="ips-btn bg-white text-ips-navy hover:bg-ips-sky text-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Important Technical Disclaimer */}
        <section className="rounded-2xl border border-ips-line bg-white p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-ips-navy">
            <AlertTriangle size={18} className="shrink-0 text-ips-gold" />
            <h2 className="text-base sm:text-lg font-extrabold">Important Technical Disclaimer</h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-ips-muted">
            Product protection features and technical specifications vary by manufacturer, model
            and configuration. The information provided on this page is for general guidance and
            does not replace the manufacturer&apos;s technical documentation or equipment-specific
            installation instructions.
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-ips-muted">
            Electrical installation, testing, repairs and maintenance should be carried out by
            qualified personnel in accordance with applicable electrical safety requirements and
            manufacturer recommendations. Please consult the respective equipment manufacturer and
            qualified technical professionals for application-specific safety requirements.
          </p>
        </section>
      </div>
    </div>
  );
}
