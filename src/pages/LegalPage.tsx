export function LegalPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame max-w-4xl space-y-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Compliance &amp; Warranties
          </p>
          <h1 className="display mt-3 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] text-ips-navy">
            EPC Service SLA, Warranties &amp; Telemetry Policy
          </h1>
        </div>

        <section className="ips-card p-7 sm:p-9 space-y-3">
          <h2 className="text-xl font-extrabold text-ips-navy">1. Turnkey EPC &amp; Commissioning SLA</h2>
          <p className="text-sm leading-relaxed text-ips-muted">
            Every IPS plant is delivered under a signed Engineering, Procurement &amp; Construction
            (EPC) agreement specifying module wattage, inverter OEM, battery rack chemistry, surge
            &amp; earthing architecture, and commissioning timelines.
          </p>
        </section>

        <section id="warranty" className="scroll-mt-28 ips-card p-7 sm:p-9 space-y-3">
          <h2 className="text-xl font-extrabold text-ips-navy">2. 25-Year Linear Output &amp; Equipment Warranty</h2>
          <p className="text-sm leading-relaxed text-ips-muted">
            Tier-1 solar PV modules carry a 12-year product warranty and 25–30 year linear power
            output warranty (&ge; 84.8% at Year 25). Hybrid inverters and LFP battery packs carry
            5-to-10 year OEM warranties with optional comprehensive AMC extension.
          </p>
        </section>

        <section id="privacy" className="scroll-mt-28 ips-card p-7 sm:p-9 space-y-3">
          <h2 className="text-xl font-extrabold text-ips-navy">3. Telemetry &amp; Site Data Privacy</h2>
          <p className="text-sm leading-relaxed text-ips-muted">
            Generation, load, and battery telemetry collected by our Power Core SCADA gateways is
            used solely for plant optimization, fault alerts, and client reporting, encrypted in
            transit over TLS 1.3.
          </p>
        </section>
      </div>
    </div>
  );
}
