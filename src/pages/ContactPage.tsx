import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight, User, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { FacebookIcon, InstagramIcon } from '../components/SocialIcons';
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
                link: IPS_CONTACT.mancherialGoogleMapsUrl,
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

            {/* Social Media Links */}
            <div className="ips-card p-5 bg-white space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue">
                Connect on Social Media
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={IPS_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:opacity-90 transition-opacity"
                >
                  <InstagramIcon size={17} />
                  Instagram
                </a>
                <a
                  href={IPS_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1877F2] px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:bg-[#1465d8] transition-colors"
                >
                  <FacebookIcon size={17} />
                  Facebook
                </a>
              </div>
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

        {/* Branch Location Maps (Hyderabad & Mancherial) */}
        <section className="mt-14 space-y-6" aria-labelledby="branch-maps-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
                Visit IPS Offices
              </p>
              <h2
                id="branch-maps-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold text-ips-navy"
              >
                Hyderabad &amp; Mancherial Location Maps
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-ips-muted">
              Click any map or link below to open turn-by-turn directions in Google Maps.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                title: 'Hyderabad Head Office',
                address: IPS_CONTACT.address,
                mapsUrl: IPS_CONTACT.googleMapsUrl,
                embedUrl: IPS_CONTACT.googleMapsEmbedUrl,
              },
              {
                title: 'Mancherial Branch Office',
                address: IPS_CONTACT.mancherialAddress,
                mapsUrl: IPS_CONTACT.mancherialGoogleMapsUrl,
                embedUrl: IPS_CONTACT.mancherialGoogleMapsEmbedUrl,
              },
            ].map((branch) => (
              <div
                key={branch.title}
                className="ips-card overflow-hidden bg-white flex flex-col justify-between"
              >
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-ips-line/70">
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ips-sky text-ips-blue">
                      <MapPin size={17} />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-ips-navy">{branch.title}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-ips-muted">{branch.address}</p>
                    </div>
                  </div>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ips-sky px-3.5 py-2 text-xs font-extrabold text-ips-blue hover:bg-ips-blue hover:text-white transition-colors shrink-0 self-start"
                  >
                    Open Map <ExternalLink size={12} />
                  </a>
                </div>
                <div className="relative w-full h-64 sm:h-72 bg-slate-100">
                  <iframe
                    title={`${branch.title} Google Map`}
                    src={branch.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
