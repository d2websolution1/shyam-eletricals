import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Phone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { EASE_PREMIUM } from './MotionPrimitives';

const HERO_SLIDES = [
  {
    id: 'panels',
    badge: 'Industrial Panel Engineering • Sahibabad',
    title: 'Precision-Built',
    highlight: 'Electrical Control Panels',
    description:
      'Custom PLC, Servo Automation, APFC Capacitor Bank & VFD Enclosure panels wired with genuine Schneider Electric & L&T switchgear — load-tested for zero downtime.',
    image: '/images/panel-plc-servo.jpg',
    secondaryImage: '/images/panel-apfc-capacitor.jpg',
    primaryCta: { label: 'Explore Control Panels', to: '/services/electrical-control-panels' },
    secondaryCta: { label: 'View All Products', to: '/products' },
    highlights: ['IP54/IP55 Powder-Coated', 'Ferrule-Labeled Wiring', 'Factory Load Tested'],
    floatingTag: 'IS 8623 / IEC 61439 Compliant',
  },
  {
    id: 'vfd',
    badge: 'Smart Energy Savings • Authorized Brands',
    title: 'High-Efficiency',
    highlight: 'AC Drives (VFD) Solutions',
    description:
      'Genuine CG Emotron Dedicated Drives, INVT Goodrive10 & Heavy-Duty Vector VFDs designed to slash motor energy consumption by up to 40% with smooth speed control.',
    image: '/images/vfd-emotron-cg.jpg',
    secondaryImage: '/images/vfd-invt-goodrive10.jpg',
    primaryCta: { label: 'Explore AC Drives (VFD)', to: '/services/ac-drives-vfd' },
    secondaryCta: { label: 'Request Best Price', to: '/contact-us' },
    highlights: ['CG Emotron & INVT Stock', 'Pre-Wired VFD Cabinets', 'Parameter Setup Support'],
    floatingTag: 'Up to 40% Energy Savings',
  },
  {
    id: 'earthing',
    badge: 'Certified Industrial Safety Systems',
    title: 'Maintenance-Free',
    highlight: 'Earthing Rods & Arresters',
    description:
      'High-purity copper-bonded chemical earthing electrodes, perforated GI pipes, brass clamps, and multi-spike copper lightning arresters for total plant protection.',
    image: '/images/service-earthing-rods.jpg',
    secondaryImage: '/images/hero-industrial.jpg',
    primaryCta: { label: 'Explore Earthing Rods', to: '/services/earthing-rods' },
    secondaryCta: { label: 'Get Bulk Quote', to: '/contact-us' },
    highlights: ['250-Micron Cu Bonding', 'Low Earth Resistance', 'IS 3043 Safety Grade'],
    floatingTag: '15–25+ Year Grounding Life',
  },
  {
    id: 'contactors',
    badge: 'Genuine Ready-Stock Switchgear',
    title: 'Heavy-Duty',
    highlight: 'Power Contactors & Relays',
    description:
      'Reliable 3-pole & 4-pole AC-3 motor duty contactors, capacitor-duty switching contactors, and thermal overload relays from Schneider, L&T, Siemens & ABB.',
    image: '/images/service-contactors.jpg',
    secondaryImage: '/images/panel-emotron-enclosure.jpg',
    primaryCta: { label: 'Explore Contactors', to: '/services/contactors' },
    secondaryCta: { label: 'Call for Availability', to: '/contact-us' },
    highlights: ['9A to 800A Range', 'Capacitor Duty AC-6b', 'GST B2B Dispatch'],
    floatingTag: 'Same-Day NCR Dispatch',
  },
];

const SLIDE_INTERVAL = 5200;

export default function HeroAutoSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[index];
  const goPrev = () => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F4F8FF] to-[#FFF6EE] border-b border-slate-200/80"
    >
      {/* Subtle Light Architectural Grid & Soft Ambient Orbs */}
      <div className="absolute inset-0 bg-light-grid opacity-80 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#2563EB]/8 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-16 w-[400px] h-[400px] rounded-full bg-[#EA580C]/8 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center min-h-[460px]">
          {/* Left Animated Slide Copy */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.48, ease: EASE_PREMIUM }}
                className="space-y-5"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                  <Zap className="w-3.5 h-3.5 text-[#EA580C] fill-[#EA580C]" />
                  {slide.badge}
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0F172A] leading-[1.09] tracking-tight">
                  {slide.title}{' '}
                  <span className="text-gradient-orange block sm:inline">{slide.highlight}</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                  {slide.description}
                </p>

                {/* Highlight Checks */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {slide.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {h}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={slide.primaryCta.to}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1E3A8A] hover:bg-[#16306B] text-white font-bold text-sm shadow-[0_12px_28px_rgba(30,58,138,0.22)] hover:-translate-y-0.5 transition-all"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={slide.secondaryCta.to}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#FFF7ED] border border-slate-300 hover:border-[#EA580C]/60 text-[#0F172A] hover:text-[#EA580C] font-bold text-sm transition-all shadow-xs"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Trust Micro-Bar */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-slate-200/80 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-[#1E3A8A]" />
                GSTIN: <strong className="text-slate-900">{COMPANY.gstin}</strong>
              </span>
              <a
                href={`tel:+91${COMPANY.primaryPhone}`}
                className="inline-flex items-center gap-1.5 font-bold text-[#EA580C] hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                {COMPANY.primaryPhoneFormatted}
              </a>
            </div>
          </div>

          {/* Right Animated Layered Product Visual */}
          <div className="lg:col-span-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.96, x: 16 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.97, x: -16 }}
                transition={{ duration: 0.55, ease: EASE_PREMIUM }}
                className="relative pb-8 sm:pb-10 pr-4 sm:pr-8"
              >
                {/* Main Elevated Light Frame */}
                <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden bg-white border border-slate-200/90 shadow-[0_28px_70px_rgba(30,58,138,0.12)] p-2.5">
                  <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#F1F5F9]">
                    <img
                      src={slide.image}
                      alt={slide.highlight}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Floating Secondary Inset Thumbnail */}
                <div className="absolute bottom-0 right-0 w-36 sm:w-44 aspect-[4/3] rounded-2xl overflow-hidden bg-white p-1.5 border border-slate-200 shadow-[0_18px_40px_rgba(15,23,42,0.14)] animate-float-slow">
                  <img
                    src={slide.secondaryImage}
                    alt={`${slide.highlight} view`}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                {/* Floating Quality Pill */}
                <div className="absolute -top-4 left-4 sm:left-6 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-[0_10px_28px_rgba(15,23,42,0.1)] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#FFF7ED] text-[#EA580C] inline-flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs font-bold text-[#0F172A]">{slide.floatingTag}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Slider Controls: Arrows + Progress Pill Dots */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {HERO_SLIDES.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}: ${s.highlight}`}
                  className={`relative h-2.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    active ? 'w-14 bg-slate-200' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      key={`${s.id}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.35 : 1 }}
                      transition={{ duration: paused ? 0.2 : SLIDE_INTERVAL / 1000, ease: 'linear' }}
                      className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] origin-left rounded-full"
                    />
                  )}
                </button>
              );
            })}
            <span className="ml-2 text-xs font-semibold text-slate-500 hidden sm:inline">
              0{index + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-[#0F172A] hover:bg-[#1E3A8A] hover:text-white hover:border-[#1E3A8A] shadow-xs inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-[#0F172A] hover:bg-[#EA580C] hover:text-white hover:border-[#EA580C] shadow-xs inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
