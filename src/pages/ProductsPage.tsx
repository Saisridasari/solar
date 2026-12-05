import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SunMedium,
  Zap,
  BatteryCharging,
  ShieldCheck,
  Search,
  CheckCircle2,
  X,
  ArrowRight,
  Phone,
  Wrench,
} from 'lucide-react';
import {
  IPS_CONTACT,
  IPS_PRODUCTS,
  IPS_SERVICES,
  ProductItem,
} from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

type StageFilter = 'all' | ProductItem['stage'];

const STAGES: Array<{
  id: StageFilter;
  step: string;
  label: string;
  shortDesc: string;
  icon: typeof SunMedium;
}> = [
  {
    id: 'all',
    step: 'All',
    label: 'Complete IPS Range',
    shortDesc: 'From solar power generation to 0 ms backup',
    icon: Zap,
  },
  {
    id: 'generation',
    step: '01',
    label: 'Power Generation',
    shortDesc: 'Solar PV, EV canopies & temporary power',
    icon: SunMedium,
  },
  {
    id: 'backup',
    step: '02',
    label: 'Power Backup',
    shortDesc: 'Online UPS, Home & High-KVA Inverters',
    icon: Zap,
  },
  {
    id: 'storage',
    step: '03',
    label: 'Energy Storage',
    shortDesc: 'Tubular, SMF & Lithium LFP batteries',
    icon: BatteryCharging,
  },
  {
    id: 'conditioning',
    step: '04',
    label: 'Power Conditioning',
    shortDesc: 'Servo Stabilizers, Isolation & CVT',
    icon: ShieldCheck,
  },
];

function getProductWhatsappUrl(productName: string) {
  const msg = `Hi IPS Team, I would like details and pricing for: ${productName}`;
  return `https://wa.me/${IPS_CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function ProductsPage() {
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filtered = IPS_PRODUCTS.filter((p) => {
    const matchesStage = stageFilter === 'all' || p.stage === stageFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.plainSummary.toLowerCase().includes(q) ||
      p.bestFor.some((b) => b.toLowerCase().includes(q));
    return matchesStage && matchesSearch;
  });

  return (
    <div className="bg-ips-paper pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="frame">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Products · Generation to Backup
            </p>
            <h1 className="display mt-3 text-[clamp(2.1rem,1.4rem+2.6vw,3.5rem)] text-ips-navy">
              Everything from{' '}
              <span className="text-ips-blue">power generation to instant backup</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
              Not sure what product you need? Pick any step below—from generating your own solar
              electricity, stabilizing grid voltage, storing energy in batteries, to keeping your
              home, hospital, or factory running during outages.
            </p>
          </div>

          <a
            href={IPS_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] shrink-0 text-sm shadow-md"
          >
            <WhatsAppIcon size={18} />
            Need Help Choosing? WhatsApp IPS
          </a>
        </div>

        {/* Simple 4-Stage Visual Selector ("Easy to understand") */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((st) => {
            const Icon = st.icon;
            const active = stageFilter === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(st.id)}
                className={`text-left rounded-[22px] border p-4 transition-all ${
                  active
                    ? 'border-ips-blue bg-ips-navy text-white shadow-lg ring-2 ring-ips-blue/25'
                    : 'border-ips-line bg-white text-ips-navy hover:border-ips-blue/50 hover:bg-ips-sky/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl ${
                      active ? 'bg-ips-gold text-ips-navy' : 'bg-ips-sky text-ips-blue'
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                      active ? 'bg-white/15 text-ips-gold' : 'bg-ips-paper text-ips-muted'
                    }`}
                  >
                    {st.step === 'All' ? '12 Items' : `Stage ${st.step}`}
                  </span>
                </div>
                <p className="mt-3 text-sm font-extrabold">{st.label}</p>
                <p
                  className={`mt-1 text-xs leading-snug ${
                    active ? 'text-slate-300' : 'text-ips-muted'
                  }`}
                >
                  {st.shortDesc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Plain-English Search Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-ips-line bg-white p-3 sm:px-5">
          <div className="relative flex-1">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ips-muted"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product or place (e.g. Solar, Hospital, Home, Servo, Battery)..."
              className="w-full rounded-xl bg-ips-paper/70 py-2.5 pl-10 pr-4 text-sm text-ips-navy outline-none focus:bg-white focus:ring-2 focus:ring-ips-blue/20"
            />
          </div>
          <p className="text-xs font-bold text-ips-muted shrink-0">
            Showing <strong className="text-ips-navy">{filtered.length}</strong> of{' '}
            {IPS_PRODUCTS.length} IPS solutions
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="ips-card overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div
                  className={`relative h-52 overflow-hidden ${
                    product.preservePoster ? 'bg-[#F6F8FC] p-2' : 'bg-ips-navy'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className={`h-full w-full ${
                      product.preservePoster ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ips-blue shadow-sm border border-ips-line">
                    {product.stageLabel}
                  </span>
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-ips-gold px-3 py-1 text-[10px] font-extrabold text-ips-navy shadow-sm">
                    {product.capacityLabel}
                  </span>
                </div>

                <div className="p-6">
                  <span className="inline-block rounded-full bg-ips-sky px-2.5 py-0.5 text-[11px] font-extrabold text-ips-blue">
                    {product.badge}
                  </span>
                  <h2 className="mt-2.5 text-lg font-extrabold text-ips-navy leading-snug">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ips-ink">
                    {product.plainSummary}
                  </p>

                  {/* Best For Pills */}
                  <div className="mt-4">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-ips-muted mb-1.5">
                      Best suited for:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.bestFor.map((place) => (
                        <span
                          key={place}
                          className="rounded-full border border-ips-line bg-ips-paper px-2.5 py-0.5 text-[11px] font-bold text-ips-navy"
                        >
                          {place}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Actions */}
              <div className="px-6 pb-6 pt-3 border-t border-ips-line flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="flex-1 ips-btn ips-btn-ghost !min-h-[42px] !px-4 text-xs sm:text-sm"
                >
                  Details &amp; Specs <ArrowRight size={14} />
                </button>
                <a
                  href={getProductWhatsappUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${product.name} on WhatsApp`}
                  title="Ask on WhatsApp"
                  className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                >
                  <WhatsAppIcon size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Complete End-to-End Services Strip */}
        <section className="mt-20 pt-14 border-t border-ips-line">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
                Complete Lifecycle Care
              </p>
              <h2 className="display mt-2 text-2xl sm:text-3xl text-ips-navy">
                We don&apos;t just supply hardware—we install, maintain &amp; support it 24/7
              </h2>
            </div>
            <a
              href={IPS_CONTACT.phoneTel}
              className="inline-flex items-center gap-2 rounded-full bg-ips-sky px-4 py-2 text-xs font-extrabold text-ips-blue self-start"
            >
              <Phone size={14} /> Support Desk: {IPS_CONTACT.phoneDisplay}
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IPS_SERVICES.map((srv) => (
              <div key={srv.step} className="ips-card p-6 bg-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-ips-navy px-3 py-1 text-xs font-extrabold text-ips-gold">
                    {srv.step}
                  </span>
                  <Wrench size={16} className="text-ips-blue" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-ips-navy">{srv.title}</h3>
                <p className="text-xs font-bold text-ips-blue">{srv.subtitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-ips-muted">{srv.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[1300] flex items-center justify-center p-4 bg-ips-navy/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-ips-line bg-white shadow-2xl max-h-[88vh] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ips-navy shadow hover:bg-ips-gold transition-colors"
              >
                <X size={18} />
              </button>

              <div
                className={`h-56 shrink-0 overflow-hidden ${
                  selectedProduct.preservePoster ? 'bg-[#F6F8FC] p-3' : 'bg-ips-navy'
                }`}
              >
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className={`h-full w-full ${
                    selectedProduct.preservePoster ? 'object-contain' : 'object-cover'
                  }`}
                />
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ips-sky px-3 py-1 text-[11px] font-extrabold text-ips-blue">
                      {selectedProduct.stageLabel}
                    </span>
                    <span className="rounded-full bg-ips-cream border border-ips-gold/40 px-3 py-1 text-[11px] font-extrabold text-ips-gold-deep">
                      {selectedProduct.capacityLabel}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold text-ips-navy">
                    {selectedProduct.name}
                  </h2>
                </div>

                <div className="rounded-2xl bg-ips-paper border border-ips-line p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-ips-blue">
                    How it helps you
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ips-ink">
                    {selectedProduct.howItHelps}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ips-muted mb-2.5">
                    Key Specifications
                  </p>
                  <ul className="space-y-2">
                    {selectedProduct.specs.map((sp) => (
                      <li key={sp} className="flex items-start gap-2.5 text-sm text-ips-ink">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        <span>{sp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={getProductWhatsappUrl(selectedProduct.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 ips-btn bg-[#25D366] text-white hover:bg-[#1ebe5d] !min-h-[46px] text-sm"
                  >
                    <WhatsAppIcon size={18} />
                    Ask Pricing on WhatsApp
                  </a>
                  <a
                    href={IPS_CONTACT.phoneTel}
                    className="ips-btn ips-btn-blue !min-h-[46px] text-sm"
                  >
                    <Phone size={16} />
                    Call {IPS_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
