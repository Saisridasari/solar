import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight, Phone } from 'lucide-react';
import { FAQS, IPS_CONTACT } from '../../data/powerSystemData';
import { WhatsAppIcon } from '../WhatsAppIcon';

export function HomeFaqAndCtaSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="bg-ips-paper py-20 lg:py-28">
      <div className="frame space-y-20">
        {/* 10. FREQUENTLY ASKED QUESTIONS */}
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">FAQs</p>
            <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.3vw,3.1rem)] text-ips-navy">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.slice(0, 6).map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className="ips-card overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <h3 className="text-base sm:text-lg font-extrabold text-ips-navy">
                      Q{idx + 1}. {item.question}
                    </h3>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-ips-blue transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-ips-line px-6 py-4 text-sm leading-relaxed text-ips-muted bg-ips-paper/45">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 11. FINAL CALL TO ACTION */}
        <div className="rounded-[32px] bg-ips-navy p-8 sm:p-12 lg:p-14 text-white text-center shadow-xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-gold">
            Integrated Power Systems (IPS)
          </p>
          <h2 className="display mt-3 text-[clamp(2rem,1.3rem+2.6vw,3.4rem)] text-white">
            Looking for a Reliable Power Solution?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
            Whether you need a residential solar system, industrial UPS, servo voltage stabilizer,
            inverter or battery backup, Integrated Power Systems is ready to assist. Get in touch
            with our team to discuss your requirements and find a suitable power solution.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link to="/contact" className="ips-btn ips-btn-gold text-sm sm:text-base">
              Get a Free Consultation <ArrowRight size={17} />
            </Link>
            <a
              href={IPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] text-sm sm:text-base"
            >
              <WhatsAppIcon size={18} />
              WhatsApp Us
            </a>
            <a
              href={IPS_CONTACT.phoneTel}
              className="ips-btn bg-white text-ips-navy hover:bg-ips-sky text-sm sm:text-base"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
