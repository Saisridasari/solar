import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { IPS_CONTACT } from '../data/powerSystemData';

export function Footer() {
  return (
    <footer className="bg-ips-navy text-white">
      <div className="frame py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              IPS (Integrated Power Systems) delivers reliable Online UPS, Servo Stabilizers,
              Home &amp; High-KVA Inverters, Solar Systems, Tubular &amp; SMF Batteries, Isolation
              Transformers, CVT, AMC, and Power Rentals.
            </p>
            <div className="space-y-2.5 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-ips-gold" />
                <span>
                  <strong className="text-white">Address:</strong> {IPS_CONTACT.address}{' '}
                  <a
                    href={IPS_CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ips-gold hover:underline ml-1"
                  >
                    Map <ExternalLink size={11} />
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={15} className="shrink-0 text-ips-gold" />
                <span>
                  <a href={IPS_CONTACT.phoneTel} className="hover:text-white transition-colors">
                    {IPS_CONTACT.phoneDisplay}
                  </a>
                  {' · '}
                  <a
                    href={IPS_CONTACT.secondaryPhoneTel}
                    className="hover:text-white transition-colors"
                  >
                    {IPS_CONTACT.secondaryPhoneDisplay}
                  </a>{' '}
                  ({IPS_CONTACT.contactPerson})
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={15} className="shrink-0 text-ips-gold" />
                <a
                  href={`mailto:${IPS_CONTACT.email}`}
                  className="hover:text-white transition-colors"
                >
                  {IPS_CONTACT.email}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={IPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] !min-h-[44px] text-xs sm:text-sm"
              >
                <WhatsAppIcon size={17} />
                WhatsApp {IPS_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/#how-it-works" className="hover:text-white transition-colors">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link to="/#gallery" className="hover:text-white transition-colors">
                    Gallery &amp; Reels
                  </Link>
                </li>
                <li>
                  <Link to="/safety" className="hover:text-white transition-colors">
                    Safety &amp; Standards
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/products" className="hover:text-white transition-colors">
                    All Products (Gen to Backup)
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#solar-pv" className="hover:text-white transition-colors">
                    Solar PV Systems
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#bess" className="hover:text-white transition-colors">
                    Tubular, SMF &amp; LFP Banks
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#net-metering" className="hover:text-white transition-colors">
                    Online UPS &amp; Inverters
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#microgrid-control" className="hover:text-white transition-colors">
                    Servo Stabilizers &amp; CVT
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#telemetry" className="hover:text-white transition-colors">
                    AMC &amp; Power Rentals
                  </Link>
                </li>
                <li>
                  <Link to="/architectures" className="hover:text-white transition-colors">
                    Architectures
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                Compliance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/safety" className="hover:text-white transition-colors">
                    IEC &amp; MNRE Standards
                  </Link>
                </li>
                <li>
                  <Link to="/safety#ceig" className="hover:text-white transition-colors">
                    CEIG &amp; DISCOM Approvals
                  </Link>
                </li>
                <li>
                  <Link to="/legal" className="hover:text-white transition-colors">
                    EPC Service SLA
                  </Link>
                </li>
                <li>
                  <Link to="/legal#warranty" className="hover:text-white transition-colors">
                    25-Year Output Warranty
                  </Link>
                </li>
                <li>
                  <Link to="/legal#privacy" className="hover:text-white transition-colors">
                    Telemetry Data Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-400 space-y-3">
          <p>
            <strong className="text-slate-200">Engineering Notice:</strong> IPS engineers,
            supplies, and commissions Online UPS systems, Servo Stabilizers, Isolation
            Transformers, CVT units, Solar PV systems, and Tubular / SMF / LFP battery banks—backed
            by Preventive Maintenance, AMC, and Emergency Rentals ({IPS_CONTACT.hours}).
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-white/10 text-slate-300">
            <p>© {new Date().getFullYear()} IPS (Integrated Power Systems). All rights reserved.</p>
            <p className="text-slate-400">Powering Homes &amp; Industries · Hyderabad</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
