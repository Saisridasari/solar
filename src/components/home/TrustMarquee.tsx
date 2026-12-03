import { BadgeCheck } from 'lucide-react';
import { MARQUEE_ITEMS } from '../../data/powerSystemData';

export function TrustMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Why engineers trust IPS"
      className="ips-marquee-wrap relative overflow-hidden bg-ips-navy py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ips-navy to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ips-navy to-transparent" />

      <ul className="ips-marquee flex w-max items-center gap-10" style={{ ['--speed' as string]: '45s' }}>
        {repeated.map((label, idx) => (
          <li
            key={`${label}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold text-white"
          >
            <BadgeCheck size={20} className="text-ips-gold shrink-0" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
