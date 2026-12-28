import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IPS_PRODUCTS } from '../../data/powerSystemData';
import { ProductVisualBox } from '../ProductArtwork';

export function HomeProductsSection() {
  return (
    <section id="products" className="scroll-mt-24 bg-white py-14 lg:py-18">
      <div className="frame">
        {/* Centered Header with Orange Rules matching client mockup */}
        <div className="flex items-center justify-center gap-4 mb-9">
          <span className="hidden sm:block h-[2px] flex-1 max-w-[180px] rounded-full bg-[#F36F21]/75" />
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#0B1B3A]">
            Our Products &amp; Solutions
          </h2>
          <span className="hidden sm:block h-[2px] flex-1 max-w-[180px] rounded-full bg-[#F36F21]/75" />
        </div>

        {/* 6 Compact Product Cards across */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {IPS_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/products#${product.id}`}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs hover:-translate-y-1 hover:border-[#F36F21]/60 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="h-32 sm:h-36 overflow-hidden border-b border-slate-100">
                <ProductVisualBox productId={product.id} name={product.name} />
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2 bg-[#F8FAFD]">
                <h3 className="text-xs sm:text-[13px] font-extrabold text-[#0B1B3A] leading-tight group-hover:text-[#005CB9] transition-colors">
                  {product.name}
                </h3>
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F36F21] text-white group-hover:bg-[#0B1B3A] transition-colors">
                  <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#005CB9] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:bg-[#0B1B3A] transition-colors"
          >
            Explore All 6 Product Categories <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
