import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Phone, Navigation, MapPin, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { IPS_CONTACT } from '../data/powerSystemData';

export function FloatingQuickBar() {
  const [showTop, setShowTop] = useState(false);
  const [showMapMenu, setShowMapMenu] = useState(false);
  const mapMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!showMapMenu) return;
    const onOutside = (e: MouseEvent) => {
      if (mapMenuRef.current && !mapMenuRef.current.contains(e.target as Node)) {
        setShowMapMenu(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [showMapMenu]);

  return (
    <div
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[1100] flex flex-col items-end gap-2.5"
      aria-label="Quick contact actions"
    >
      {/* Scroll to Top (shown after scrolling down) */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            title="Back to top"
            className="grid h-11 w-11 place-items-center rounded-full border border-ips-line bg-white/95 text-ips-navy shadow-[0_10px_25px_-10px_rgba(11,27,58,0.45)] backdrop-blur-md hover:bg-ips-sky hover:scale-105 transition-all"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 1. WhatsApp Icon */}
      <a
        href={IPS_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with IPS on WhatsApp"
        title={`WhatsApp ${IPS_CONTACT.phoneDisplay}`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.75)] hover:scale-108 hover:bg-[#1ebe5d] transition-all"
      >
        <WhatsAppIcon size={22} />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-ips-navy px-3 py-1 text-xs font-extrabold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          WhatsApp
        </span>
      </a>

      {/* 2. Call Icon */}
      <a
        href={IPS_CONTACT.phoneTel}
        aria-label={`Call IPS at ${IPS_CONTACT.phoneDisplay}`}
        title={`Call ${IPS_CONTACT.phoneDisplay}`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-ips-blue text-white shadow-[0_12px_28px_-6px_rgba(30,111,232,0.7)] hover:scale-108 hover:bg-[#1456C8] transition-all"
      >
        <Phone size={20} />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-ips-navy px-3 py-1 text-xs font-extrabold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          Call {IPS_CONTACT.phoneDisplay}
        </span>
      </a>

      {/* 3. Direction Icon (Hyderabad & Mancherial Maps) */}
      <div className="relative" ref={mapMenuRef}>
        <AnimatePresence>
          {showMapMenu && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.95 }}
              transition={{ duration: 0.16 }}
              className="absolute bottom-0 right-14 w-56 rounded-2xl border border-ips-line bg-white p-2 shadow-xl"
            >
              <p className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ips-muted">
                Open Google Maps
              </p>
              <a
                href={IPS_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowMapMenu(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-bold text-ips-navy hover:bg-ips-sky hover:text-ips-blue transition-colors"
              >
                <span className="flex items-center gap-2">
                  <MapPin size={14} className="text-ips-blue" />
                  Hyderabad Office
                </span>
                <ExternalLink size={12} />
              </a>
              <a
                href={IPS_CONTACT.mancherialGoogleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowMapMenu(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-bold text-ips-navy hover:bg-ips-sky hover:text-ips-blue transition-colors"
              >
                <span className="flex items-center gap-2">
                  <MapPin size={14} className="text-ips-blue" />
                  Mancherial Office
                </span>
                <ExternalLink size={12} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setShowMapMenu((v) => !v)}
          aria-expanded={showMapMenu}
          aria-label="Get directions to Hyderabad or Mancherial IPS office on Google Maps"
          title="Get Directions (Hyderabad & Mancherial)"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-ips-gold text-ips-navy shadow-[0_12px_28px_-6px_rgba(185,125,6,0.65)] hover:scale-108 hover:bg-[#ffc93c] transition-all"
        >
          <Navigation size={20} />
          {!showMapMenu && (
            <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-ips-navy px-3 py-1 text-xs font-extrabold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
              Directions
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
