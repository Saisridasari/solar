import { ArrowRight, Target, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IPS_CONTACT } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export function AboutPage() {
  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            About Integrated Power Systems
          </p>
          <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] text-ips-navy">
            Your Trusted Partner for{' '}
            <span className="text-ips-blue">Complete Power Solutions</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
            At Integrated Power Systems (IPS), we understand that uninterrupted power and reliable
            energy are essential for homes, businesses and industries. We provide comprehensive
            power backup, voltage protection and renewable energy solutions designed to meet
            different customer requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { src: '/images/hero-ups-room.jpg', alt: 'IPS Online UPS Industrial Power Room' },
            { src: '/images/power-conditioning.jpg', alt: 'IPS Servo Voltage Stabilizers & Isolation' },
            { src: '/images/engineering-team.jpg', alt: 'IPS Field Engineering & Commissioning Team' },
          ].map((photo) => (
            <div key={photo.src} className="ips-card overflow-hidden h-56 bg-ips-navy">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="ips-card p-8 space-y-4">
            <h2 className="text-2xl font-extrabold text-ips-navy">
              What Sets Integrated Power Systems Apart
            </h2>
            <p className="text-sm leading-relaxed text-ips-muted">
              Our product portfolio includes Online UPS, Servo Voltage Stabilizers, Solar Rooftop
              Systems, Home Inverters, Batteries, Isolation Transformers and other electrical power
              protection equipment.
            </p>
            <p className="text-sm leading-relaxed text-ips-muted">
              We work with customers across residential, commercial, healthcare, industrial and
              institutional sectors, helping them identify suitable products and implement
              dependable power solutions. Our commitment extends beyond supplying equipment—we focus
              on proper product selection, installation, commissioning, preventive maintenance,
              repairs and dependable after-sales support.
            </p>
          </div>

          <div className="space-y-4">
            <div className="ips-card p-7 bg-white">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-blue text-white">
                  <Target size={18} />
                </span>
                <h2 className="text-xl font-extrabold text-ips-navy">Our Mission</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ips-muted">
                To deliver reliable, efficient and practical power solutions that help homes,
                businesses and industries operate with confidence.
              </p>
            </div>

            <div className="ips-card p-7 bg-ips-navy text-white border-ips-navy">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ips-gold text-ips-navy">
                  <Eye size={18} />
                </span>
                <h2 className="text-xl font-extrabold">Our Vision</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                To become a trusted power solutions partner by providing quality products,
                technical expertise and customer-focused service.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/products" className="ips-btn ips-btn-blue text-sm">
            Explore All Products <ArrowRight size={15} />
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
        </div>
      </div>
    </div>
  );
}
