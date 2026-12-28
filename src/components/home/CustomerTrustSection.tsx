import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { IPS_CONTACT } from '../../data/powerSystemData';

const REVIEWS = [
  {
    name: 'Healthcare Facility · Armoor',
    role: '20kVA Online UPS Installation',
    quote:
      'IPS commissioned our 20kVA 3-Phase Input / 1-Phase Output Online UPS system cleanly on schedule, supporting critical hospital equipment reliably.',
  },
  {
    name: 'Children Hospital · Kothagudem',
    role: '10kVA Online UPS & Isolation Transformer',
    quote:
      'Complete hospital power backup & electrical isolation installation with Exide Safe+ SMF battery bank, backed by prompt technical support.',
  },
  {
    name: 'Commercial & Residential Clients',
    role: 'Hyderabad & Telangana · Stabilizers & Solar',
    quote:
      'Genuine products, neat installation and dependable after-sales maintenance. The IPS team recommends practical equipment matched to actual requirements.',
  },
];

export function CustomerTrustSection() {
  const [idx, setIdx] = useState(0);
  const active = REVIEWS[idx];
  const prev = () => setIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setIdx((i) => (i + 1) % REVIEWS.length);

  return (
    <section id="reviews" className="scroll-mt-24 bg-[#0B1B3A] text-white py-12 lg:py-16">
      <div className="frame">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Header */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              What Our Customers Say
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Trusted by Hospitals, Industries, Commercial Establishments &amp; Homes across
              Telangana.
            </p>
            <a
              href={IPS_CONTACT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F36F21] hover:underline"
            >
              Read Customer Reviews on Google <ExternalLink size={13} />
            </a>
          </div>

          {/* Right White Review Card + Controls */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row items-center gap-5">
            <div className="flex-1 rounded-[24px] bg-white p-6 sm:p-8 text-[#0B1B3A] shadow-xl">
              <span className="text-3xl font-black leading-none text-[#F36F21]">“</span>
              <p className="mt-1 text-sm sm:text-base font-medium leading-relaxed text-[#1E293B]">
                {active.quote}
              </p>
              <p className="mt-4 text-xs sm:text-sm font-extrabold text-[#0B1B3A]">
                — {active.name} · <span className="text-[#005CB9]">{active.role}</span>
              </p>
            </div>

            <div className="flex sm:flex-col items-center gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-[#F36F21] transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-[#F36F21] transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                {REVIEWS.map((r, rIdx) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setIdx(rIdx)}
                    aria-label={`View review ${rIdx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      rIdx === idx ? 'w-5 bg-[#F36F21]' : 'w-2 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
