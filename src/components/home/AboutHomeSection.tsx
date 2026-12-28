import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye } from 'lucide-react';

export function AboutHomeSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="frame">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              About Integrated Power Systems
            </p>
            <h2 className="display text-[clamp(2rem,1.2rem+2.3vw,3.1rem)] text-ips-navy">
              Your Trusted Partner for{' '}
              <span className="text-ips-blue">Complete Power Solutions</span>
            </h2>
            <p className="text-base leading-relaxed text-ips-ink">
              At Integrated Power Systems (IPS), we understand that uninterrupted power and reliable
              energy are essential for homes, businesses and industries. We provide comprehensive
              power backup, voltage protection and renewable energy solutions designed to meet
              different customer requirements.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-ips-muted">
              Our product portfolio includes Online UPS, Servo Voltage Stabilizers, Solar Rooftop
              Systems, Home Inverters, Batteries, Isolation Transformers and other electrical power
              protection equipment. We work across residential, commercial, healthcare, industrial
              and institutional sectors—focusing on proper product selection, installation,
              commissioning, preventive maintenance, repairs and dependable after-sales support.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/solutions" className="ips-btn ips-btn-blue text-sm">
                Explore Our Solutions <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="ips-btn ips-btn-ghost text-sm">
                Know More About IPS
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="ips-card p-6 sm:p-7 bg-ips-paper/70">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-blue text-white">
                  <Target size={18} />
                </span>
                <h3 className="text-lg font-extrabold text-ips-navy">Our Mission</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ips-muted">
                To deliver reliable, efficient and practical power solutions that help homes,
                businesses and industries operate with confidence.
              </p>
            </div>

            <div className="ips-card p-6 sm:p-7 bg-ips-navy text-white border-ips-navy">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-gold text-ips-navy">
                  <Eye size={18} />
                </span>
                <h3 className="text-lg font-extrabold text-white">Our Vision</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                To become a trusted power solutions partner by providing quality products,
                technical expertise and customer-focused service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
