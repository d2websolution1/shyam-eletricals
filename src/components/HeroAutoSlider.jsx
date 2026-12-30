import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Phone,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { COMPANY, PRODUCTS } from '../data/siteData';
import { EASE_PREMIUM } from './MotionPrimitives';

const SLIDE_DURATION = 5000;

const CATEGORY_THEMES = {
  'Electrical Control Panels': {
    accent: '#1E3A8A',
    accentLight: '#EFF6FF',
    accentBorder: '#BFDBFE',
    orbA: 'rgba(37, 99, 235, 0.14)',
    orbB: 'rgba(234, 88, 12, 0.09)',
    chipText: '#1E3A8A',
    barGradient: 'from-[#1E3A8A] via-[#2563EB] to-[#EA580C]',
    imageFit: 'cover',
  },
  'AC Drives (VFD)': {
    accent: '#EA580C',
    accentLight: '#FFF7ED',
    accentBorder: '#FED7AA',
    orbA: 'rgba(234, 88, 12, 0.14)',
    orbB: 'rgba(30, 58, 138, 0.10)',
    chipText: '#C2410C',
    barGradient: 'from-[#EA580C] via-[#F97316] to-[#1E3A8A]',
    imageFit: 'contain',
  },
  'Earthing Rods': {
    accent: '#B45309',
    accentLight: '#FFFBEB',
    accentBorder: '#FDE68A',
    orbA: 'rgba(217, 119, 6, 0.13)',
    orbB: 'rgba(30, 58, 138, 0.09)',
    chipText: '#92400E',
    barGradient: 'from-[#D97706] via-[#EA580C] to-[#1E3A8A]',
    imageFit: 'cover',
  },
  Contactors: {
    accent: '#1E40AF',
    accentLight: '#EEF2FF',
    accentBorder: '#C7D2FE',
    orbA: 'rgba(59, 130, 246, 0.13)',
    orbB: 'rgba(234, 88, 12, 0.10)',
    chipText: '#1E3A8A',
    barGradient: 'from-[#1E3A8A] via-[#4F46E5] to-[#EA580C]',
    imageFit: 'cover',
  },
};

const contentVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? 40 : -40,
    filter: 'blur(4px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.52, ease: EASE_PREMIUM },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? -36 : 36,
    filter: 'blur(4px)',
    transition: { duration: 0.32, ease: EASE_PREMIUM },
  }),
};

const mediaVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? 60 : -60,
    scale: 0.92,
    rotateY: dir > 0 ? 10 : -10,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotateY: 0,
    transition: { duration: 0.62, ease: EASE_PREMIUM },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? -60 : 60,
    scale: 0.94,
    rotateY: dir > 0 ? -8 : 8,
    transition: { duration: 0.38, ease: EASE_PREMIUM },
  }),
};

export default function HeroAutoSlider({ onRequestQuote }) {
  const [[index, direction], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const thumbScrollRef = useRef(null);

  const total = PRODUCTS.length;
  const product = PRODUCTS[index];
  const theme = CATEGORY_THEMES[product.category] || CATEGORY_THEMES['Electrical Control Panels'];

  const paginate = useCallback(
    (newDirection) => {
      setSlide(([prev]) => {
        const next = (prev + newDirection + total) % total;
        return [next, newDirection];
      });
    },
    [total]
  );

  const goToSlide = useCallback(
    (targetIdx) => {
      setSlide(([prev]) => {
        if (targetIdx === prev) return [prev, 1];
        return [targetIdx, targetIdx > prev ? 1 : -1];
      });
    },
    []
  );

  const isAutoPlaying = !paused && !hovered;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      paginate(1);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [isAutoPlaying, paginate, index]);

  // Keep active thumbnail smoothly scrolled into view horizontally ONLY (never scrolls page vertically)
  useEffect(() => {
    const container = thumbScrollRef.current;
    if (!container) return;
    const activeEl = container.querySelector(`[data-thumb-idx="${index}"]`);
    if (activeEl) {
      const targetLeft = activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [index]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') paginate(1);
    if (e.key === 'ArrowLeft') paginate(-1);
    if (e.key === ' ') {
      e.preventDefault();
      setPaused((p) => !p);
    }
  };

  return (
    <section
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Featured products showcase slider"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFF] to-[#FFF9F4] border-b border-slate-200/80 focus:outline-none"
    >
      {/* Dynamic Ambient Orbs shifting color smoothly per product */}
      <motion.div
        animate={{ backgroundColor: theme.orbA }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="absolute -top-28 right-[5%] w-[520px] h-[520px] rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ backgroundColor: theme.orbB }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="absolute -bottom-32 -left-16 w-[440px] h-[440px] rounded-full blur-[110px] pointer-events-none"
      />
      <div className="absolute inset-0 bg-light-grid opacity-75 pointer-events-none" />

      {/* Main Viewport-Fitted Hero Stage */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Product Details & Animated Copy */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={product.id}
                custom={direction}
                variants={contentVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="space-y-4"
              >
                {/* Animated Category + Counter Pill */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    style={{
                      backgroundColor: theme.accentLight,
                      borderColor: theme.accentBorder,
                      color: theme.chipText,
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider shadow-2xs"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#EA580C] fill-[#EA580C]" />
                    {product.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 shadow-2xs">
                    <Sparkles className="w-3 h-3 text-[#EA580C]" />
                    {product.brand}
                  </span>
                </div>

                {/* Big Crisp Display Title */}
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0F172A] leading-[1.1] tracking-tight">
                  {product.name}
                </h1>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  {product.shortDesc}
                </p>

                {/* Crisp Spec Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 max-w-xl">
                  {product.specs.slice(0, 4).map((sp, i) => (
                    <motion.div
                      key={sp}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 + i * 0.05, ease: EASE_PREMIUM }}
                      className="flex items-start gap-2 px-3 py-2 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-slate-700 leading-snug">{sp}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onRequestQuote?.(product)}
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] hover:from-[#C2410C] hover:to-[#EA580C] text-white font-bold text-sm shadow-[0_12px_28px_rgba(234,88,12,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>Get Best Price</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <Link
                    to={`/services/${product.categorySlug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1E3A8A] hover:bg-[#16306B] text-white font-bold text-sm shadow-[0_10px_24px_rgba(30,58,138,0.2)] hover:-translate-y-0.5 transition-all"
                  >
                    View Specifications
                  </Link>

                  <a
                    href={`tel:+91${COMPANY.primaryPhone}`}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#0F172A] hover:text-[#EA580C] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
                    {COMPANY.primaryPhone}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Compact Trust Strip */}
            <div className="mt-5 pt-3.5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="w-3.5 h-3.5 text-[#1E3A8A]" />
                GST Registered: <strong className="text-slate-800">{COMPANY.gstin}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Ready Stock • Site-IV Sahibabad
              </span>
            </div>
          </div>

          {/* RIGHT: 3D-Tilt Interactive Product Stage with Swipe/Drag */}
          <div className="lg:col-span-6 order-1 lg:order-2 [perspective:1200px]">
            <div className="relative">
              {/* Decorative Offset Back Card for depth */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2 rounded-[32px] bg-gradient-to-br from-[#1E3A8A]/10 via-transparent to-[#EA580C]/12 blur-md pointer-events-none"
              />

              {/* Main Stage Card */}
              <div className="relative rounded-[28px] bg-white border border-slate-200/90 shadow-[0_28px_70px_rgba(30,58,138,0.12)] p-3 sm:p-4 overflow-hidden">
                {/* Top Stage Bar inside frame (NO collision with floating WhatsApp!) */}
                <div className="flex items-center justify-between gap-2 pb-2.5 px-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1E3A8A] text-[10px] font-extrabold uppercase tracking-wider">
                      {product.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Swipe or use arrows
                    </span>
                  </div>
                  <span className="font-display text-xs font-extrabold text-[#0F172A] bg-[#F1F5F9] px-2.5 py-1 rounded-full">
                    {String(index + 1).padStart(2, '0')}
                    <span className="text-slate-400 font-semibold">
                      {' '}/ {String(total).padStart(2, '0')}
                    </span>
                  </span>
                </div>

                {/* Draggable Animated Media Canvas */}
                <div className="relative aspect-[16/11] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#F1F5F9] border border-slate-100 select-none">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={product.id}
                      custom={direction}
                      variants={mediaVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -55) paginate(1);
                        else if (info.offset.x > 55) paginate(-1);
                      }}
                      className="w-full h-full cursor-grab active:cursor-grabbing relative"
                    >
                      <motion.img
                        src={product.image}
                        alt={product.name}
                        draggable={false}
                        initial={{ scale: theme.imageFit === 'cover' ? 1.06 : 0.96 }}
                        animate={{ scale: theme.imageFit === 'cover' ? 1 : 1 }}
                        transition={{ duration: 4.5, ease: 'easeOut' }}
                        className={`w-full h-full ${
                          theme.imageFit === 'contain'
                            ? 'object-contain p-4 drop-shadow-[0_18px_28px_rgba(15,23,42,0.18)]'
                            : 'object-cover'
                        }`}
                      />
                      {/* Subtle glass gradient sheen on cover images */}
                      {theme.imageFit === 'cover' && (
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/20 via-transparent to-transparent pointer-events-none" />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Floating Left/Right Overlay Arrow Controls */}
                  <button
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Previous product slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#1E3A8A] text-[#0F172A] hover:text-white border border-slate-200/80 shadow-lg backdrop-blur-sm inline-flex items-center justify-center transition-all hover:scale-105 cursor-pointer z-10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Next product slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EA580C] text-[#0F172A] hover:text-white border border-slate-200/80 shadow-lg backdrop-blur-sm inline-flex items-center justify-center transition-all hover:scale-105 cursor-pointer z-10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Bottom Auto-Play Progress Line inside Stage */}
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-slate-200/80 z-10">
                    <motion.div
                      key={`${product.id}-${isAutoPlaying}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isAutoPlaying ? 1 : 0.25 }}
                      transition={{
                        duration: isAutoPlaying ? SLIDE_DURATION / 1000 : 0.25,
                        ease: 'linear',
                      }}
                      className={`h-full origin-left bg-gradient-to-r ${theme.barGradient}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM: Interactive Product Thumbnail Dock (ALL 8 Products Visible!) */}
        <div className="mt-7 sm:mt-8 flex items-center gap-3">
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume auto-slide' : 'Pause auto-slide'}
            title={paused ? 'Play auto-slider' : 'Pause auto-slider'}
            className="w-10 h-10 rounded-full bg-white border border-slate-200/90 text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white shadow-sm inline-flex items-center justify-center shrink-0 transition-all cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
          </button>

          {/* Horizontal Scrollable Thumbnail Cards */}
          <div
            ref={thumbScrollRef}
            className="flex-1 flex items-stretch gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PRODUCTS.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.id}
                  data-thumb-idx={i}
                  type="button"
                  onClick={() => goToSlide(i)}
                  className={`relative group flex items-center gap-2.5 px-3 py-2 rounded-2xl border text-left transition-all duration-300 shrink-0 w-[184px] sm:w-[200px] overflow-hidden cursor-pointer ${
                    active
                      ? 'bg-white border-[#1E3A8A] shadow-[0_10px_24px_rgba(30,58,138,0.14)] -translate-y-0.5'
                      : 'bg-white/80 border-slate-200/80 hover:bg-white hover:border-slate-300 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#F1F5F9] border border-slate-100 shrink-0 p-0.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`w-full h-full rounded-lg ${
                        item.category === 'AC Drives (VFD)' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[9px] font-extrabold uppercase tracking-wider truncate ${
                        active ? 'text-[#EA580C]' : 'text-slate-400'
                      }`}
                    >
                      0{i + 1} • {item.brand}
                    </div>
                    <div
                      className={`font-display text-[11px] font-bold leading-tight truncate mt-0.5 ${
                        active ? 'text-[#0F172A]' : 'text-slate-600'
                      }`}
                    >
                      {item.name}
                    </div>
                  </div>

                  {/* Active Progress Underline */}
                  {active && (
                    <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-slate-100">
                      <motion.div
                        key={`thumb-${item.id}-${isAutoPlaying}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isAutoPlaying ? 1 : 0.25 }}
                        transition={{
                          duration: isAutoPlaying ? SLIDE_DURATION / 1000 : 0.25,
                          ease: 'linear',
                        }}
                        className={`h-full origin-left bg-gradient-to-r ${theme.barGradient}`}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
