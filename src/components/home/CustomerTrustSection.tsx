import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2, ExternalLink } from 'lucide-react';
import { IPS_CONTACT } from '../../data/powerSystemData';

const REVIEWS = [
  {
    name: 'Gowthami Multi Speciality Hospital',
    role: 'Armoor · 20kVA Online UPS Installation',
    impact: 'Verified Google Business Review',
    quote:
      'IPS commissioned our 20kVA 3-Phase Input / 1-Phase Output Online UPS system cleanly on schedule. Our critical hospital equipment stays protected with zero interruption.',
  },
  {
    name: 'Little Star Children Hospital',
    role: 'Kothagudem · 10kVA Online UPS & Isolation Transformer',
    impact: 'Verified Google Business Review',
    quote:
      'Complete hospital power backup & galvanic isolation installation with Exide Safe+ SMF battery bank. Dependable performance and prompt technical support.',
  },
  {
    name: 'Commercial & Residential Clients',
    role: 'Hyderabad · Servo Stabilizers & Rooftop Solar',
    impact: 'Verified Google Business Review',
    quote:
      'Genuine products, neat installation and quick after-sales maintenance. Laxman and the IPS team guide customers practically without overselling.',
  },
];

export function CustomerTrustSection() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="frame">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Customer Testimonials
            </p>
            <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
              Customer Satisfaction{' '}
              <span className="text-ips-blue">Is Our Priority</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ips-muted">
              We believe that dependable service and customer satisfaction are essential to building
              long-term relationships. Read feedback from customers who have experienced our
              products, installation and after-sales support.
            </p>
          </div>
          <a
            href={IPS_CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ips-btn ips-btn-blue shrink-0 text-sm"
          >
            Read Customer Reviews <ExternalLink size={15} />
          </a>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {REVIEWS.map((t, idx) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="ips-card p-7 flex flex-col justify-between bg-ips-paper/55"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1 text-ips-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={18} className="text-ips-blue/40" />
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-extrabold text-emerald-700">
                  <CheckCircle2 size={12} /> {t.impact}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-ips-ink">“{t.quote}”</p>
              </div>

              <div className="mt-6 pt-4 border-t border-ips-line">
                <p className="text-sm font-extrabold text-ips-navy">{t.name}</p>
                <p className="text-xs text-ips-muted">{t.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
