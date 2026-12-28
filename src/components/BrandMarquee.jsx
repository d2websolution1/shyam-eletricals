import { BRANDS } from '../data/siteData';

export default function BrandMarquee() {
  const doubled = [...BRANDS, ...BRANDS];
  return (
    <section className="py-12 bg-white border-b border-slate-200/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EA580C]">
          Authorized &amp; Trusted Industrial Brands
        </span>
        <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">
          Partnering With World-Class Electrical Manufacturers
        </h2>
      </div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee gap-5 py-2">
          {doubled.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="mx-2.5 flex flex-col items-center justify-center min-w-[206px] px-6 py-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:bg-white hover:border-[#1E3A8A]/30 hover:shadow-[0_12px_28px_rgba(30,58,138,0.07)] transition-all"
            >
              <span className="font-display text-lg font-extrabold text-[#1E3A8A] tracking-tight whitespace-nowrap">
                {brand.name}
              </span>
              <span className="text-[11px] font-medium text-slate-500 mt-0.5 whitespace-nowrap">
                {brand.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
