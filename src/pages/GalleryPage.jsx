import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { PageShell } from '../components/MotionPrimitives';

const FILTERS = ['All', 'Control Panels', 'AC Drives (VFD)', 'Earthing Rods', 'Contactors', 'Facility'];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeFilter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  return (
    <PageShell>
      <PageHero
        badge="Project Showcase"
        title="Explore Our"
        highlight="Gallery"
        subtitle="Real photographs of our Electrical Control Panels, AC Drives (VFD), Earthing Rods, Contactors, and industrial engineering craftsmanship."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#F25C05] text-white shadow-md'
                    : 'bg-[#F4F7FB] text-slate-700 hover:bg-[#EEF3FA] hover:text-[#153683]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <motion.button
                layout
                type="button"
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#F4F7FB] border border-slate-200/80 shadow-sm hover:shadow-2xl text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06122E]/88 via-[#06122E]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#0B1F4D] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF9B4F]">
                    {item.category}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-200/85 line-clamp-1 mt-0.5">{item.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && items[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-[#06122E]/92 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-[#F25C05] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) => (prev - 1 + items.length) % items.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-[#F25C05] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={items[lightboxIdx].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-[#0B1F4D] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <div className="bg-black/40 flex items-center justify-center max-h-[68vh]">
                <img
                  src={items[lightboxIdx].image}
                  alt={items[lightboxIdx].title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 text-white">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF9B4F]">
                      {items[lightboxIdx].category}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold mt-0.5">
                      {items[lightboxIdx].title}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-300 shrink-0">
                    {lightboxIdx + 1} / {items.length}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-300">{items[lightboxIdx].caption}</p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) => (prev + 1) % items.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-[#F25C05] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBanner />
    </PageShell>
  );
}
