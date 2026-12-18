import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  ShieldCheck,
  SunMedium,
  Search,
  CheckCircle2,
  X,
  ArrowRight,
  Phone,
  Layers,
  BatteryCharging,
} from 'lucide-react';
import { IPS_CONTACT, IPS_PRODUCTS, ProductItem } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

type CategoryFilter = 'all' | ProductItem['category'];

const FILTER_TABS: Array<{
  id: CategoryFilter;
  label: string;
  desc: string;
  icon: typeof Zap;
}> = [
  { id: 'all', label: 'All 6 Products', desc: 'Complete IPS range', icon: Layers },
  { id: 'solar', label: 'Solar Systems', desc: 'On-Grid · Off-Grid · Hybrid', icon: SunMedium },
  { id: 'ups', label: 'Online UPS', desc: '1kVA to 120kVA+', icon: Zap },
  { id: 'stabilizer', label: 'Servo Stabilizers', desc: 'Voltage regulation', icon: ShieldCheck },
  {
    id: 'inverter-battery',
    label: 'Inverters & Batteries',
    desc: 'SMF · Tubular · Home UPS',
    icon: BatteryCharging,
  },
  { id: 'conditioning', label: 'Isolation & CVT', desc: 'Electrical protection', icon: ShieldCheck },
];

function getProductWhatsappUrl(productName: string) {
  const msg = `Hi IPS Team, I would like details and a quotation for: ${productName}`;
  return `https://wa.me/${IPS_CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function ProductsPage() {
  const [catFilter, setCatFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filtered = IPS_PRODUCTS.filter((p) => {
    const matchesCat = catFilter === 'all' || p.category === catFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesBrands = p.brandGroups?.some(
      (g) =>
        g.label.toLowerCase().includes(q) ||
        g.brands.some((b) => b.toLowerCase().includes(q))
    );
    const matchesList = p.listItems.some((it) => it.toLowerCase().includes(q));
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.plainSummary.toLowerCase().includes(q) ||
      matchesList ||
      Boolean(matchesBrands);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-ips-paper pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="frame">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Our Products &amp; Power Solutions
            </p>
            <h1 className="display mt-3 text-[clamp(2.1rem,1.4rem+2.6vw,3.5rem)] text-ips-navy">
              Complete Power Solutions{' '}
              <span className="text-ips-blue">Under One Roof</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ips-muted">
              Explore our comprehensive range of Solar Power Systems, Online UPS Systems, Servo
              Voltage Stabilizers, Inverters &amp; Home UPS, Batteries, and Isolation Transformers
              &amp; CVT.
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

        {/* Category Tabs */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = catFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCatFilter(tab.id)}
                className={`text-left rounded-[20px] border p-3.5 transition-all ${
                  active
                    ? 'border-ips-blue bg-ips-navy text-white shadow-lg ring-2 ring-ips-blue/25'
                    : 'border-ips-line bg-white text-ips-navy hover:border-ips-blue/50 hover:bg-ips-sky/40'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                      active ? 'bg-ips-gold text-ips-navy' : 'bg-ips-sky text-ips-blue'
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold leading-tight">{tab.label}</p>
                    <p
                      className={`text-[10px] leading-tight truncate ${
                        active ? 'text-slate-300' : 'text-ips-muted'
                      }`}
                    >
                      {tab.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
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
              placeholder="Search by product, application or brand (e.g. Solar, CT Scan, Elnova, APC, Exide, Quanta, CVT)..."
              className="w-full rounded-xl bg-ips-paper/70 py-2.5 pl-10 pr-4 text-sm text-ips-navy outline-none focus:bg-white focus:ring-2 focus:ring-ips-blue/20"
            />
          </div>
          <p className="text-xs font-bold text-ips-muted shrink-0">
            Showing <strong className="text-ips-navy">{filtered.length}</strong> of{' '}
            {IPS_PRODUCTS.length} product categories
          </p>
        </div>

        {/* Product Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="scroll-mt-28 ips-card overflow-hidden flex flex-col justify-between bg-white hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-ips-navy">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-ips-navy/90 px-3 py-1 text-[11px] font-extrabold text-ips-gold shadow-sm">
                    {product.num} · {product.categoryLabel}
                  </span>
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold text-ips-navy shadow-sm">
                    {product.capacityLabel}
                  </span>
                </div>

                <div className="p-6">
                  <span className="inline-block rounded-full bg-ips-sky px-2.5 py-0.5 text-[11px] font-extrabold text-ips-blue">
                    {product.badge}
                  </span>
                  <h2 className="mt-2.5 text-xl font-extrabold text-ips-navy leading-snug">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ips-ink">
                    {product.plainSummary}
                  </p>

                  {/* Product List / Applications */}
                  <div className="mt-4">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-ips-blue mb-2">
                      {product.listTitle}:
                    </p>
                    <ul className="space-y-1.5">
                      {product.listItems.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs font-semibold text-ips-ink">
                          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Authorized Brands */}
                  {product.brandGroups && (
                    <div className="mt-4 space-y-2.5 rounded-2xl border border-ips-line bg-ips-paper/80 p-3.5">
                      {product.brandGroups.map((group) => (
                        <div key={group.label}>
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-ips-blue mb-1.5">
                            {group.label}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {group.brands.map((brand) => (
                              <span
                                key={brand}
                                className="rounded-full bg-white border border-ips-line px-2.5 py-0.5 text-[11px] font-extrabold text-ips-navy shadow-2xs"
                              >
                                {brand}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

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

              <div className="h-56 shrink-0 overflow-hidden bg-ips-navy">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ips-sky px-3 py-1 text-[11px] font-extrabold text-ips-blue">
                      {selectedProduct.num} · {selectedProduct.categoryLabel}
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
                    Overview
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ips-ink">
                    {selectedProduct.howItHelps}
                  </p>
                </div>

                {selectedProduct.brandGroups && (
                  <div className="space-y-3 rounded-2xl border border-ips-line bg-white p-4">
                    {selectedProduct.brandGroups.map((group) => (
                      <div key={group.label}>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-ips-blue mb-1.5">
                          {group.label}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {group.brands.map((brand) => (
                            <span
                              key={brand}
                              className="rounded-full bg-ips-sky px-3 py-1 text-xs font-extrabold text-ips-navy"
                            >
                              {brand}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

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
                    Get Quotation on WhatsApp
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
