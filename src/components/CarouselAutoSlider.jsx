import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

function useVisibleCount(breakpoints = { base: 1, md: 2, lg: 3 }) {
  const getCount = () => {
    if (typeof window === 'undefined') return breakpoints.lg;
    if (window.innerWidth >= 1024) return breakpoints.lg;
    if (window.innerWidth >= 768) return breakpoints.md;
    return breakpoints.base;
  };
  const [count, setCount] = useState(getCount);

  useEffect(() => {
    const onResize = () => setCount(getCount());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return count;
}

export default function CarouselAutoSlider({
  items,
  renderItem,
  interval = 3800,
  desktopCols = 3,
  tabletCols = 2,
  mobileCols = 1,
}) {
  const visible = useVisibleCount({ base: mobileCols, md: tabletCols, lg: desktopCols });
  const maxIndex = Math.max(0, items.length - visible);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (index > maxIndex) setIndex(0);
  }, [maxIndex, index]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, interval);
    return () => clearInterval(timer);
  }, [paused, maxIndex, interval]);

  const itemWidthPct = useMemo(() => 100 / visible, [visible]);
  const translatePct = -(index * itemWidthPct);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      {/* Viewport */}
      <div className="overflow-hidden -mx-3 py-3">
        <motion.div
          animate={{ x: `${translatePct}%` }}
          transition={{ duration: 0.72, ease: EASE_PREMIUM }}
          className="flex items-stretch"
        >
          {items.map((item, idx) => (
            <div
              key={item.id ?? idx}
              style={{ flex: `0 0 ${itemWidthPct}%` }}
              className="px-3 flex"
            >
              <div className="w-full h-full flex flex-col">{renderItem(item, idx)}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Controls Bar */}
      {maxIndex > 0 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
              const active = dotIdx === index;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setIndex(dotIdx)}
                  aria-label={`Slide ${dotIdx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-8 bg-[#1E3A8A]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous items"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-[#0F172A] hover:bg-[#1E3A8A] hover:text-white hover:border-[#1E3A8A] shadow-xs inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next items"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-[#0F172A] hover:bg-[#EA580C] hover:text-white hover:border-[#EA580C] shadow-xs inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
