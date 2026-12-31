import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { IPS_CONTACT } from '../data/powerSystemData';

export function Footer() {
  return (
    <footer className="bg-ips-navy text-white">
      <div className="frame py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary & Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <div>
              <p className="text-sm font-extrabold text-ips-gold">
                INTEGRATED POWER SYSTEMS (IPS)
              </p>
              <p className="mt-1 text-sm text-slate-200 font-semibold">
                Powering Homes &amp; Industries
              </p>
              <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-slate-300">
                Complete Power Backup, Voltage Protection &amp; Solar Energy Solutions.
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Globe size={15} className="shrink-0 text-ips-gold" />
                <a
                  href={IPS_CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {IPS_CONTACT.website}
                </a>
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
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-ips-gold" />
                <span>
                  <strong className="text-slate-100">Hyderabad:</strong> {IPS_CONTACT.address}{' '}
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
              <p className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-ips-gold" />
                <span>
                  <strong className="text-slate-100">Mancherial:</strong>{' '}
                  {IPS_CONTACT.mancherialAddress}{' '}
                  <a
                    href={IPS_CONTACT.mancherialGoogleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ips-gold hover:underline ml-1"
                  >
                    Map <ExternalLink size={11} />
                  </a>
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={IPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] !min-h-[44px] text-xs sm:text-sm"
              >
                <WhatsAppIcon size={17} />
                WhatsApp {IPS_CONTACT.phoneDisplay}
              </a>
              <a
                href={IPS_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow IPS on Instagram"
                title="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white border border-white/15 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent transition-all"
              >
                <InstagramIcon size={19} />
              </a>
              <a
                href={IPS_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow IPS on Facebook"
                title="Facebook"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white border border-white/15 hover:bg-[#1877F2] hover:border-transparent transition-all"
              >
                <FacebookIcon size={19} />
              </a>
            </div>
          </div>

          {/* 3 Link Columns matching Section 12 */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About IPS
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-white transition-colors">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/solutions" className="hover:text-white transition-colors">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/#gallery" className="hover:text-white transition-colors">
                    Projects Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/safety" className="hover:text-white transition-colors">
                    Safety
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                Products
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/products#solar-systems" className="hover:text-white transition-colors">
                    Solar Systems
                  </Link>
                </li>
                <li>
                  <Link to="/products#online-ups" className="hover:text-white transition-colors">
                    Online UPS
                  </Link>
                </li>
                <li>
                  <Link to="/products#servo-stabilizer" className="hover:text-white transition-colors">
                    Servo Stabilizers
                  </Link>
                </li>
                <li>
                  <Link to="/products#inverters-home-ups" className="hover:text-white transition-colors">
                    Inverters
                  </Link>
                </li>
                <li>
                  <Link to="/products#batteries" className="hover:text-white transition-colors">
                    Batteries
                  </Link>
                </li>
                <li>
                  <Link to="/products#isolation-cvt" className="hover:text-white transition-colors">
                    Isolation Transformers
                  </Link>
                </li>
                <li>
                  <Link to="/products#isolation-cvt" className="hover:text-white transition-colors">
                    CVT
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/solutions#services" className="hover:text-white transition-colors">
                    Installation &amp; Commissioning
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="hover:text-white transition-colors">
                    Repairs &amp; Maintenance
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="hover:text-white transition-colors">
                    AMC
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="hover:text-white transition-colors">
                    Preventive Maintenance
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="hover:text-white transition-colors">
                    Extended Warranty
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="hover:text-white transition-colors">
                    Rental Services
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-400 space-y-3">
          <p>
            <strong className="text-slate-200">Service Coverage Across Telangana:</strong>{' '}
            Hyderabad · Secunderabad · Warangal · Karimnagar · Nizamabad · Khammam · Nalgonda ·
            Mahabubnagar · Armoor · Kothagudem · Siddipet · Sangareddy · Medchal · Suryapet ·
            Adilabad · Mancherial &amp; All Telangana Districts.
          </p>
          <p className="italic text-slate-300">
            *All product names and trademarks belong to their respective owners.*
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-white/10 text-slate-300">
            <p>© {new Date().getFullYear()} Integrated Power Systems (IPS). All rights reserved.</p>
            <p className="text-slate-300">
              Copyright by{' '}
              <a
                href="https://www.deeptrics.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-ips-gold hover:underline"
              >
                Deeptrics
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
