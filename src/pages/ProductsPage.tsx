import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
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
  SlidersHorizontal,
  Settings,
  UserCheck,
  Wrench,
  CalendarCheck,
  Headphones,
} from 'lucide-react';
import { IPS_CONTACT, IPS_PRODUCTS, ProductItem } from '../data/powerSystemData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { ProductVisualBox } from '../components/ProductArtwork';
import { BrandLogosStrip } from '../components/BrandLogosStrip';

type CategoryFilter = 'all' | ProductItem['category'];

const FILTER_TABS: Array<{
  id: CategoryFilter;
  label: string;
  desc: string;
  icon: typeof Zap;
}> = [
  { id: 'all', label: 'All 6 Products', desc: 'Complete IPS Range', icon: Layers },
  { id: 'solar', label: 'Solar Systems', desc: 'On-Grid · Off-Grid · Hybrid', icon: SunMedium },
  { id: 'ups', label: 'Online UPS', desc: '1kVA to 120kVA+', icon: Zap },
  { id: 'stabilizer', label: 'Servo Stabilizers', desc: 'Voltage Regulation', icon: ShieldCheck },
  {
    id: 'inverter-battery',
    label: 'Inverters & Batteries',
    desc: 'SMF · Tubular · Home UPS',
    icon: BatteryCharging,
  },
  { id: 'conditioning', label: 'Isolation & CVT', desc: 'Electrical Protection', icon: SlidersHorizontal },
];

const PRODUCTS_TRUST_STRIP = [
  { icon: Settings, label: 'Genuine Brands' },
  { icon: UserCheck, label: 'Technical Consultation' },
  { icon: Wrench, label: 'Installation & Commissioning' },
  { icon: CalendarCheck, label: 'AMC & Maintenance' },
  { icon: ShieldCheck, label: 'After-Sales Support' },
];

const SHORT_RANGE_BADGE: Record<string, string> = {
  'solar-systems': 'On-Grid & Hybrid',
  'online-ups': '1kVA to 120kVA+',
  'servo-stabilizer': 'Load-Matched kVA',
  'inverters-home-ups': '600VA to 2000VA+',
  batteries: '7Ah to 200Ah',
  'isolation-cvt': 'Medical & Industrial',
};

function getProductWhatsappUrl(subject: string) {
  const msg = `Hi IPS Team, I would like assistance regarding: ${subject}`;
  return `https://wa.me/${IPS_CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function ProductsPage() {
  const [catFilter, setCatFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filtered = IPS_PRODUCTS.filter((p) => {
    const matchesCat = catFilter === 'all' || p.category === catFilter;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCat;

    const matchesBrands = p.brandGroups?.some(
      (g) => g.label.toLowerCase().includes(q) || g.brands.some((b) => b.toLowerCase().includes(q))
    );
    const matchesCaps = p.capacityRanges?.some((c) => c.toLowerCase().includes(q));
    const matchesApps = p.applications.some((a) => a.toLowerCase().includes(q));
    const matchesList = p.listItems.some((it) => it.toLowerCase().includes(q));
    const matchesRelated = p.relatedSolutions.some((r) => r.toLowerCase().includes(q));
    const matchesSubSections = p.subSections?.some(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.productCategories.some((c) => c.toLowerCase().includes(q)) ||
        s.applications.some((a) => a.toLowerCase().includes(q))
    );

    return (
      matchesCat &&
      (p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.plainSummary.toLowerCase().includes(q) ||
        p.capacityLabel.toLowerCase().includes(q) ||
        matchesList ||
        matchesApps ||
        matchesRelated ||
        Boolean(matchesCaps) ||
        Boolean(matchesBrands) ||
        Boolean(matchesSubSections))
    );
  });

  return (
    <div className="bg-[#F5F7FA] pt-[96px] pb-20">
      {/* Top Diagonal Hero Banner matching client mockup */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#EEF4FB] via-white to-[#EEF4FB] border-b border-slate-200">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 py-10 sm:py-12 space-y-3.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#005CB9]">
                Our Products &amp; Power Solutions
              </p>
              <h1 className="font-extrabold tracking-tight text-[#0B1B3A] leading-[1.06] text-[clamp(2.1rem,1.4rem+2.6vw,3.35rem)]">
                Complete Power Solutions{' '}
                <span className="block text-[#F36F21]">Under One Roof</span>
              </h1>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#475569]">
                Explore our comprehensive range of power backup, voltage protection and renewable
                energy solutions. From Online UPS Systems and Servo Voltage Stabilizers to
                Inverters, Batteries, Solar Rooftop Systems, Isolation Transformers and CVT, IPS
                offers suitable solutions for residential, commercial, healthcare and industrial
                applications.
              </p>
            </div>

            <div className="hidden lg:block lg:col-span-5 relative h-64">
              <div
                className="absolute inset-0 bg-[#F36F21]"
                style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
              />
              <div
                className="absolute inset-0 overflow-hidden bg-[#0B1B3A]"
                style={{ clipPath: 'polygon(17% 0, 100% 0, 100% 100%, 3% 100%)' }}
              >
                <img
                  src="/images/install-elnova-industrial-twin-rack.jpg"
                  alt="IPS Elnova Online UPS & Twin SMF Battery Racks"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Horizontal Trust Badges */}
      <div className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {PRODUCTS_TRUST_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center justify-center gap-2.5 text-center">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-ips-sky text-[#005CB9]">
                    <Icon size={16} />
                  </span>
                  <span className="text-xs font-extrabold text-[#0B1B3A]">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="frame mt-8 space-y-8">
        {/* Category Filter Tabs */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = catFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCatFilter(tab.id)}
                className={`text-left rounded-2xl border p-3.5 transition-all ${
                  active
                    ? 'border-[#0B1B3A] bg-[#0B1B3A] text-white shadow-md'
                    : 'border-slate-200 bg-white text-[#0B1B3A] hover:border-[#005CB9]/50 hover:bg-ips-sky/40'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                      active ? 'bg-[#F36F21] text-white' : 'bg-ips-sky text-[#005CB9]'
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold leading-tight">{tab.label}</p>
                    <p
                      className={`text-[10px] leading-tight truncate ${
                        active ? 'text-slate-300' : 'text-[#51607A]'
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

        {/* Full-Width Search Input */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-3 sm:px-5 shadow-2xs">
          <div className="relative flex-1">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#51607A]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product, application or brand (e.g. Solar, CT Scan, Elnova, APC, Exide, Quanta, CVT)..."
              className="w-full rounded-xl bg-[#F5F7FA] py-2.5 pl-10 pr-4 text-sm text-[#0B1B3A] outline-none focus:bg-white focus:ring-2 focus:ring-[#1E6FE8]/25"
            />
          </div>
          <p className="text-xs font-bold text-[#51607A] shrink-0">
            Showing <strong className="text-[#0B1B3A]">{filtered.length}</strong> of{' '}
            {IPS_PRODUCTS.length} product categories
          </p>
        </div>

        {/* 3x2 Clean Product Cards Grid matching mockup */}
        {filtered.length === 0 ? (
          <div className="ips-card p-10 text-center bg-white">
            <p className="text-lg font-extrabold text-[#0B1B3A]">
              No matching product categories found for &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setCatFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 ips-btn ips-btn-blue !min-h-[42px] text-xs sm:text-sm"
            >
              Show All 6 Categories
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <article
                key={product.id}
                id={product.id}
                className="scroll-mt-28 rounded-[24px] border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  {/* Card Top Navy Pill + Capacity Pill */}
                  <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
                    <span className="rounded-full bg-[#0B1B3A] px-3 py-1 text-[11px] font-extrabold text-white">
                      {product.num} – {product.categoryLabel}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-[#F8FAFD] px-2.5 py-1 text-[10px] font-bold text-[#0B1B3A] truncate max-w-[165px]">
                      {product.capacityLabel}
                    </span>
                  </div>

                  {/* Product Visual (Real Photo or Studio Artwork — Zero AI) */}
                  <div className="mx-4 mt-1 h-44 overflow-hidden rounded-2xl border border-slate-100 bg-white">
                    <ProductVisualBox productId={product.id} name={product.name} />
                  </div>

                  <div className="p-5">
                    <h2 className="text-xl font-extrabold text-[#0B1B3A] leading-snug">
                      {product.name}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#51607A]">
                      {product.plainSummary}
                    </p>

                    <div className="mt-4 flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-extrabold text-[#005CB9] mb-1.5">
                          {product.listTitle}:
                        </p>
                        <ul className="space-y-1">
                          {product.listItems.slice(0, 5).map((item) => (
                            <li key={item} className="flex items-start gap-1.5 text-[11.5px] font-semibold text-[#1E293B]">
                              <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-600" />
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Soft Orange Capacity Highlight Pill */}
                      <div className="w-24 shrink-0 rounded-2xl border border-[#F36F21]/30 bg-[#FFF3EB] p-2.5 text-center">
                        <Zap size={16} className="mx-auto text-[#F36F21] mb-1" />
                        <p className="text-[10.5px] font-extrabold text-[#0B1B3A] leading-tight">
                          {SHORT_RANGE_BADGE[product.id] ?? product.capacityLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Actions */}
                <div className="px-5 pb-5 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#005CB9] px-3 py-2.5 text-xs font-extrabold text-white hover:bg-[#0B1B3A] transition-colors"
                  >
                    Details &amp; Specs <ArrowRight size={13} />
                  </button>
                  <a
                    href={getProductWhatsappUrl(product.whatsappSubject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#22B55D] px-3 py-2.5 text-xs font-extrabold text-white hover:bg-[#1b9e50] transition-colors"
                  >
                    <WhatsAppIcon size={14} />
                    Quotation
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Our Brands Section */}
        <section className="pt-8 space-y-5">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-[2px] flex-1 max-w-[180px] rounded-full bg-[#F36F21]/75" />
            <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#0B1B3A]">
              Our Brands
            </h2>
            <span className="hidden sm:block h-[2px] flex-1 max-w-[180px] rounded-full bg-[#F36F21]/75" />
          </div>
          <BrandLogosStrip showSub />
        </section>

        {/* Bottom Dark Navy Guidance & Quotation Bar matching mockup + Page 12 */}
        <section className="rounded-[26px] bg-[#0B1B3A] p-6 sm:p-9 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-start gap-4 max-w-2xl">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#F36F21] text-white">
              <Headphones size={22} />
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Need Help Choosing the Right Solution?
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Get expert guidance from the IPS team for product selection, electrical load
                assessment, capacity planning, installation and maintenance support.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#F36F21] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#c94e08] transition-colors"
            >
              Get a Free Consultation <ArrowRight size={15} />
            </Link>
            <a
              href={IPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#22B55D] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#1b9e50] transition-colors"
            >
              <WhatsAppIcon size={16} />
              WhatsApp IPS Now
            </a>
          </div>
        </section>
      </div>

      {/* Product Detail Modal with full guide Categories, Capacities, Applications, Sub-Sections & Brands */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[1300] flex items-center justify-center p-4 bg-[#0B1B3A]/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl max-h-[88vh] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-white text-[#0B1B3A] shadow hover:bg-[#F36F21] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="h-52 shrink-0 overflow-hidden border-b border-slate-200">
                <ProductVisualBox productId={selectedProduct.id} name={selectedProduct.name} />
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0B1B3A] px-3 py-1 text-[11px] font-extrabold text-white">
                      {selectedProduct.num} · {selectedProduct.categoryLabel}
                    </span>
                    <span className="rounded-full bg-[#FFF3EB] border border-[#F36F21]/40 px-3 py-1 text-[11px] font-extrabold text-[#C94E08]">
                      {selectedProduct.capacityLabel}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold text-[#0B1B3A]">
                    {selectedProduct.name}
                  </h2>
                  <p className="mt-1 text-xs font-bold text-[#005CB9]">{selectedProduct.subtitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {selectedProduct.plainSummary} {selectedProduct.howItHelps}
                  </p>
                </div>

                {selectedProduct.capacityRanges && (
                  <div className="rounded-2xl border border-slate-200 bg-[#EEF4FB]/60 p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#005CB9] mb-2">
                      Capacity Ranges
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.capacityRanges.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-[#0B1B3A]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProduct.subSections ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {selectedProduct.subSections.map((sub) => (
                      <div key={sub.title} className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4 space-y-2.5">
                        <h3 className="text-sm font-extrabold text-[#0B1B3A]">{sub.title}</h3>
                        <ul className="space-y-1">
                          {sub.productCategories.map((c) => (
                            <li key={c} className="flex items-start gap-1.5 text-xs text-[#1E293B] font-semibold">
                              <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-600" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="text-[10px] font-extrabold uppercase text-[#005CB9] pt-1">
                          Applications:
                        </p>
                        <p className="text-xs text-[#475569]">{sub.applications.join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#005CB9] mb-2">
                        {selectedProduct.listTitle}
                      </p>
                      <ul className="space-y-1.5">
                        {selectedProduct.listItems.map((it) => (
                          <li key={it} className="flex items-start gap-2 text-xs font-semibold text-[#1E293B]">
                            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#005CB9] mb-2">
                        Applications &amp; {selectedProduct.relatedSolutionsTitle}
                      </p>
                      <ul className="space-y-1.5">
                        {selectedProduct.applications.map((ap) => (
                          <li key={ap} className="flex items-start gap-2 text-xs font-semibold text-[#1E293B]">
                            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#005CB9]" />
                            <span>{ap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {selectedProduct.brandGroups && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                    {selectedProduct.brandGroups.map((g) => (
                      <div key={g.label}>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#005CB9] mb-1.5">
                          {g.label}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {g.brands.map((b) => (
                            <span
                              key={b}
                              className="rounded-full bg-[#EEF4FB] px-3 py-1 text-xs font-extrabold text-[#0B1B3A]"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={getProductWhatsappUrl(selectedProduct.whatsappSubject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 ips-btn bg-[#22B55D] text-white hover:bg-[#1b9e50] !min-h-[46px] text-sm"
                  >
                    <WhatsAppIcon size={18} />
                    {selectedProduct.secondaryCtaLabel}
                  </a>
                  <a href={IPS_CONTACT.phoneTel} className="ips-btn ips-btn-blue !min-h-[46px] text-sm">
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
