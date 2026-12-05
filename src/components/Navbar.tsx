import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { IPS_CONTACT } from '../data/powerSystemData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/architectures', label: 'Architectures' },
  { to: '/#gallery', label: 'Gallery' },
  { to: '/safety', label: 'Safety' },
  { to: '/faq', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  return (
    <header className="fixed inset-x-0 top-0 z-[999] px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-3 rounded-full px-4 sm:px-6 transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-md border border-ips-line shadow-[0_10px_30px_-18px_rgba(11,27,58,0.35)]'
            : 'bg-white/75 backdrop-blur-sm border border-transparent'
        }`}
      >
        <Link to="/" aria-label="IPS home" className="shrink-0">
          <BrandLogo variant="light" compact />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main">
          {NAV_LINKS.map((item) => {
            const active =
              item.to === '/'
                ? pathname === '/' && hash !== '#gallery'
                : item.to.includes('#')
                  ? pathname + hash === item.to
                  : pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium transition-colors xl:px-2.5 xl:text-[14px] ${
                  active
                    ? 'bg-ips-sky text-ips-blue font-semibold'
                    : 'text-ips-ink hover:bg-ips-sky hover:text-ips-blue'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={IPS_CONTACT.phoneTel}
            className="hidden 2xl:inline-flex items-center gap-1.5 rounded-full border border-ips-line bg-white px-3 py-2 text-xs font-extrabold text-ips-navy hover:bg-ips-sky transition-colors"
          >
            <Phone size={13} className="text-ips-blue" />
            {IPS_CONTACT.phoneDisplay}
          </a>
          <a
            href={IPS_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with IPS on WhatsApp"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
          >
            <WhatsAppIcon size={17} />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full bg-ips-sky text-ips-navy"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-[1320px] rounded-3xl border border-ips-line bg-white/95 p-4 shadow-xl backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.to === '/'
                    ? pathname === '/' && hash !== '#gallery'
                    : item.to.includes('#')
                      ? pathname + hash === item.to
                      : pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                      active ? 'bg-ips-sky text-ips-blue' : 'text-ips-ink hover:bg-ips-paper'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-ips-line flex flex-wrap gap-2">
              <a
                href={IPS_CONTACT.phoneTel}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-ips-sky py-3 text-xs font-extrabold text-ips-navy"
              >
                <Phone size={15} className="text-ips-blue" /> {IPS_CONTACT.phoneDisplay}
              </a>
              <a
                href={IPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3 text-xs font-extrabold text-white"
              >
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
