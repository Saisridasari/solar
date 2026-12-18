import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { IPS_PRODUCTS } from '../../data/powerSystemData';
import { WhatsAppIcon } from '../WhatsAppIcon';

export function HomeProductsSection() {
  return (
    <section id="products" className="scroll-mt-24 bg-ips-paper py-20 lg:py-28">
      <div className="frame">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Our Products &amp; Power Solutions
            </p>
            <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
              Complete Power Solutions{' '}
              <span className="text-ips-blue">Under One Roof</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ips-muted">
              Explore our comprehensive range of power backup, voltage regulation, solar energy and
              electrical protection products.
            </p>
          </div>
          <Link to="/products" className="ips-btn ips-btn-blue shrink-0 text-sm">
            Explore All Products <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {IPS_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="ips-card overflow-hidden flex flex-col justify-between bg-white hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-ips-navy">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-ips-navy/90 px-3 py-1 text-[11px] font-extrabold text-ips-gold shadow-sm">
                    {product.num}
                  </span>
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold text-ips-navy shadow-sm">
                    {product.capacityLabel}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-ips-navy">{product.name}</h3>
                  <p className="mt-2 text-sm text-ips-muted leading-relaxed">
                    {product.plainSummary}
                  </p>

                  <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ips-blue">
                    {product.listTitle}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {product.listItems.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-semibold text-ips-ink">
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {product.brandGroups && (
                    <div className="mt-4 pt-3 border-t border-ips-line space-y-1.5">
                      {product.brandGroups.map((bg) => (
                        <p key={bg.label} className="text-[11px] text-ips-muted">
                          <strong className="text-ips-navy">{bg.label}:</strong>{' '}
                          {bg.brands.join(', ')}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-ips-line flex items-center justify-between gap-2">
                <Link
                  to={`/products#${product.id}`}
                  className="text-xs font-extrabold text-ips-blue hover:underline inline-flex items-center gap-1"
                >
                  View Details <ArrowRight size={13} />
                </Link>
                <a
                  href={`https://wa.me/919533647797?text=${encodeURIComponent(
                    `Hi IPS, please share details for ${product.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#1ebe5d] transition-colors"
                >
                  <WhatsAppIcon size={13} /> Enquire
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
