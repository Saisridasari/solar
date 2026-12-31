import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight, User, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { IPS_CONTACT } from '../data/powerSystemData';

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-ips-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="frame">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
            Contact IPS
          </p>
          <h1 className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.5rem)] text-ips-navy">
            Talk to our power &amp;{' '}
            <span className="text-ips-blue">solar engineering desk.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ips-muted">
            Reach <strong className="text-ips-navy">{IPS_CONTACT.contactPerson}</strong> directly
            on WhatsApp or phone for Online UPS, Servo Stabilizers, Solar Systems, Battery Banks,
            AMC, and Power Rentals.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: User,
                title: 'Primary Contact',
                body: `${IPS_CONTACT.contactPerson} · ${IPS_CONTACT.companyName}`,
              },
              {
                icon: Phone,
                title: 'Direct Phone & WhatsApp',
                body: `${IPS_CONTACT.phoneDisplay} (Primary / WhatsApp) · ${IPS_CONTACT.secondaryPhoneDisplay} (Support)`,
              },
              {
                icon: Mail,
                title: 'Email Proposals & Support',
                body: `${IPS_CONTACT.email} · ${IPS_CONTACT.secondaryEmail}`,
              },
              {
                icon: MapPin,
                title: 'Hyderabad Office',
                body: IPS_CONTACT.address,
                link: IPS_CONTACT.googleMapsUrl,
              },
              {
                icon: MapPin,
                title: 'Mancherial Office',
                body: IPS_CONTACT.mancherialAddress,
              },
              {
                icon: Clock,
                title: 'Service Hours',
                body: IPS_CONTACT.hours,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="ips-card p-5 flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-ips-sky text-ips-blue">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h2 className="text-sm font-extrabold text-ips-navy">{item.title}</h2>
                    <p className="mt-1 text-sm text-ips-muted">{item.body}</p>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-extrabold text-ips-blue hover:underline"
                      >
                        Open in Google Maps <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Official IPS Visiting Card (Front & Back) */}
            <div className="ips-card overflow-hidden p-3 bg-white space-y-3">
              <p className="px-1 text-xs font-extrabold uppercase tracking-wider text-ips-blue">
                Official IPS Visiting Card
              </p>
              <img
                src={IPS_CONTACT.visitingCardImage}
                alt="IPS Official Visiting Card — Products and Brands"
                className="w-full rounded-2xl border border-ips-line object-contain"
              />
              <img
                src={IPS_CONTACT.visitingCardBackImage}
                alt="IPS Official Visiting Card — Contact Details and Mancherial Address"
                className="w-full rounded-2xl border border-ips-line object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {/* Instant WhatsApp Card */}
            <div className="rounded-[28px] bg-ips-navy p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                  Fastest Response
                </p>
                <h2 className="mt-1 text-xl font-extrabold">Chat directly on WhatsApp</h2>
                <p className="mt-1 text-xs text-slate-300">
                  Send your kVA requirement or site photo directly to {IPS_CONTACT.phoneDisplay}.
                </p>
              </div>
              <a
                href={IPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] shrink-0 text-sm"
              >
                <WhatsAppIcon size={18} />
                Open WhatsApp
              </a>
            </div>

            <div className="ips-card p-7 sm:p-9">
              {sent ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={30} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-ips-navy">Inquiry Received</h2>
                  <p className="mt-2 text-sm text-ips-muted">
                    Our IPS engineering team will reach out shortly. For urgent support, call{' '}
                    {IPS_CONTACT.phoneDisplay}.
                  </p>
                  <button onClick={() => setSent(false)} className="ips-btn ips-btn-blue mt-6 text-sm">
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <h2 className="text-xl font-extrabold text-ips-navy">Send an Engineering Inquiry</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-ips-ink">Name *</label>
                      <input
                        required
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-ips-line px-3.5 py-2.5 text-sm outline-none focus:border-ips-blue"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-ips-ink">Phone *</label>
                      <input
                        required
                        type="tel"
                        placeholder="+91 95336 47797"
                        className="w-full rounded-xl border border-ips-line px-3.5 py-2.5 text-sm outline-none focus:border-ips-blue"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-ips-ink">Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="you@company.in"
                      className="w-full rounded-xl border border-ips-line px-3.5 py-2.5 text-sm outline-none focus:border-ips-blue"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-ips-ink">
                      Requirement (Online UPS / Solar / Servo / Batteries / AMC) *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us your city, kVA load or backup requirement..."
                      className="w-full rounded-xl border border-ips-line px-3.5 py-2.5 text-sm outline-none focus:border-ips-blue"
                    />
                  </div>
                  <button type="submit" className="ips-btn ips-btn-blue w-full text-sm">
                    Submit Inquiry <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
