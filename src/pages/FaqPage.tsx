import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQS, FaqItem, IPS_CONTACT } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'General & Solar',
  'Online UPS & Stabilizers',
  'Batteries & Inverters',
  'Service & Quotes',
];

export function FaqPage() {
  const [cat, setCat] = useState<'All' | FaqItem['category']>('All');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = cat === 'All' ? FAQS : FAQS.filter((f) => f.category === cat);

  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame max-w-4xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">FAQs</p>
        <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.5rem)] text-ips-navy">
          Frequently Asked{' '}
          <span className="text-ips-blue">Questions</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-ips-muted">
          Quick answers about IPS Solar Systems, Online UPS, Servo Stabilizers, Inverters,
          Batteries, Isolation Transformers, CVT, and technical services.
        </p>

        {/* Category Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCat(c);
                setOpenIdx(0);
              }}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                cat === c
                  ? 'bg-ips-navy text-white'
                  : 'bg-white border border-ips-line text-ips-ink hover:bg-ips-sky'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="mt-8 space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question} className="ips-card overflow-hidden">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ips-blue">
                      {item.category}
                    </span>
                    <h2 className="mt-1 text-base sm:text-lg font-extrabold text-ips-navy">
                      {item.question}
                    </h2>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-ips-blue transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-ips-line px-6 py-5 text-sm leading-relaxed text-ips-muted bg-ips-paper/40">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-[28px] border border-ips-line bg-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-ips-navy">How can I get a quotation?</h3>
            <p className="mt-1 text-sm text-ips-muted">
              Contact {IPS_CONTACT.contactPerson} through phone or WhatsApp and share your product
              requirement, capacity and application details.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={IPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] text-sm"
            >
              <WhatsAppIcon size={17} />
              WhatsApp IPS
            </a>
            <Link to="/contact" className="ips-btn ips-btn-blue text-sm">
              Get a Free Consultation <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
