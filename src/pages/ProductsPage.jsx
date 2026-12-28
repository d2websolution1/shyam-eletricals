import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Search, Sparkles } from 'lucide-react';
import { PRODUCTS, SERVICES } from '../data/siteData';
import PageHero from '../components/PageHero';
import BrandMarquee from '../components/BrandMarquee';
import CtaBanner from '../components/CtaBanner';
import InquiryModal from '../components/InquiryModal';
import { PageShell } from '../components/MotionPrimitives';

const CATEGORIES = [
  'All Products',
  'Electrical Control Panels',
  'AC Drives (VFD)',
  'Earthing Rods',
  'Contactors',
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'All Products' || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [activeCategory, query]);

  return (
    <PageShell>
      <PageHero
        badge="Engineered Excellence"
        title="Our Industrial"
        highlight="Products Catalog"
        subtitle="Custom Electrical Control Panels, CG Emotron & INVT AC Drives (VFD), Copper-Bonded & GI Earthing Rods, and heavy-duty Power Contactors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />

      {/* Filter & Search Bar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#153683] text-white shadow-md'
                        : 'bg-[#F4F7FB] text-slate-700 hover:bg-[#EEF3FA] hover:text-[#153683]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search panels, VFD, INVT..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F4F7FB] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/20 focus:border-[#153683]"
              />
            </div>
          </div>

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-[#F4F7FB] rounded-3xl">
              <p className="text-slate-600 font-medium">
                No products matched &ldquo;{query}&rdquo;. Try clearing your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All Products');
                  setQuery('');
                }}
                className="mt-4 px-5 py-2 rounded-full bg-[#F25C05] text-white text-sm font-bold cursor-pointer"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  key={product.id}
                  className="group flex flex-col bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-[0_22px_50px_rgba(11,31,77,0.12)] transition-all"
                >
                  <div className="relative aspect-[4/3] bg-[#F4F7FB] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B1F4D] text-white text-[10px] font-bold">
                      <Sparkles className="w-3 h-3 text-[#FF8A2B]" />
                      {product.badge}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[#153683] text-[10px] font-bold shadow-sm">
                      {product.brand}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F25C05]">
                      {product.category}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-[#0B1F4D] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    <ul className="mt-4 space-y-1.5 flex-1">
                      {product.specs.map((sp) => (
                        <li key={sp} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#153683] shrink-0 mt-0.5" />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#F25C05] hover:bg-[#D94E00] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        Request Best Price
                      </button>
                      <Link
                        to={`/services/${product.categorySlug}`}
                        className="py-2.5 px-3.5 rounded-xl bg-[#EEF3FA] hover:bg-[#153683] text-[#153683] hover:text-white text-xs font-bold transition-colors inline-flex items-center gap-1"
                      >
                        Info <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Quick Links to 4 Service Divisions */}
          <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-[#F4F7FB] border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#0B1F4D]">
                Need technical specifications or custom sizing?
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Visit our dedicated service division pages for spec tables, applications, and FAQs.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="px-4 py-2 rounded-full bg-white border border-slate-300 text-xs font-bold text-[#153683] hover:border-[#F25C05] hover:text-[#F25C05] transition-colors"
                >
                  {s.shortTitle} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BrandMarquee />
      <CtaBanner />
      <InquiryModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </PageShell>
  );
}
