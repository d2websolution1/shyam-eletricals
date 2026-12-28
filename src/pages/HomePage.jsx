import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Cpu,
  FileCheck2,
  Headphones,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  COMPANY,
  GALLERY_ITEMS,
  PROCESS_STEPS,
  PRODUCTS,
  REVIEWS,
  SERVICES,
  STATS,
  WHY_CHOOSE,
} from '../data/siteData';
import BrandMarquee from '../components/BrandMarquee';
import CtaBanner from '../components/CtaBanner';
import InquiryModal from '../components/InquiryModal';
import {
  AnimatedStat,
  EASE_PREMIUM,
  PageShell,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

const ICON_MAP = {
  Cpu,
  Activity,
  Zap,
  ShieldCheck,
  Wrench,
  Clock,
  FileCheck2,
  Headphones,
};

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <PageShell>
      {/* 1. DRAMATIC FULL-BLEED INDUSTRIAL HERO */}
      <section className="relative overflow-hidden bg-[#06122E] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-industrial.jpg"
            alt="Shyam Electricals Industrial Control Panels"
            className="w-full h-full object-cover object-center opacity-45 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06122E] via-[#0B1F4D]/88 to-[#0B1F4D]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06122E] via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 bg-industrial-grid opacity-30 pointer-events-none" />
        <div className="absolute top-12 right-12 w-96 h-96 bg-[#F25C05]/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-[#FF9B4F]"
              >
                <Zap className="w-3.5 h-3.5 text-[#F25C05] fill-[#F25C05]" />
                Industrial Electrical Excellence • Sahibabad, Ghaziabad
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]"
              >
                Powering Industry With{' '}
                <span className="text-gradient-brand">Precision Panels</span> &amp; AC Drives
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EASE_PREMIUM }}
                className="text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed"
              >
                <strong className="text-white">Shyam Electricals</strong> delivers custom-engineered{' '}
                <span className="text-white font-semibold">Electrical Control Panels</span>,{' '}
                <span className="text-white font-semibold">AC Drives (VFD)</span>,{' '}
                <span className="text-white font-semibold">Earthing Rods</span>, and genuine{' '}
                <span className="text-white font-semibold">Industrial Contactors</span> built for
                safety, energy savings, and non-stop factory performance.
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: EASE_PREMIUM }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F25C05] to-[#FF7B24] hover:from-[#D94E00] hover:to-[#F25C05] text-white font-bold text-sm shadow-[0_12px_32px_rgba(242,92,5,0.4)] hover:-translate-y-0.5 transition-all"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md text-white font-bold text-sm transition-all"
                >
                  View Products
                </Link>
                <a
                  href={`tel:+91${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-amber-300 hover:text-white font-bold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {COMPANY.primaryPhone}
                </a>
              </motion.div>

              {/* Trust Micro-pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-white/10 text-xs text-slate-300"
              >
                <span className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4 text-[#FF8A2B]" />
                  GST Registered: <strong className="text-white">{COMPANY.gstin}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  100% Tested Switchgear
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Delhi NCR Delivery
                </span>
              </motion.div>
            </div>

            {/* Hero Right Visual Showcase Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EASE_PREMIUM }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  {SERVICES.map((s, idx) => (
                    <motion.div
                      key={s.slug}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.25 + idx * 0.08, ease: EASE_PREMIUM }}
                    >
                      <Link
                        to={`/services/${s.slug}`}
                        className="group block rounded-2xl overflow-hidden bg-white/10 border border-white/15 backdrop-blur-md p-2.5 hover:bg-white/15 hover:border-[#FF8A2B]/60 transition-all hover:-translate-y-1"
                      >
                        <div className="aspect-[4/3] rounded-xl overflow-hidden bg-white mb-2.5">
                          <img
                            src={s.heroImage}
                            alt={s.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-1 px-1 pb-0.5">
                          <span className="font-display text-xs font-bold text-white truncate">
                            {s.shortTitle}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#FF8A2B] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Floating Quality Badge */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-white text-[#0B1F4D] shadow-2xl border border-slate-100 flex items-center gap-2.5 whitespace-nowrap"
                >
                  <div className="w-7 h-7 rounded-full bg-[#F25C05]/10 text-[#F25C05] flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-extrabold tracking-tight">
                    Trusted by 250+ Industrial Units in NCR
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Animated Stat Strip */}
          <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <AnimatedStat key={stat.label} value={stat.value + stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. AUTHORIZED BRANDS MARQUEE */}
      <BrandMarquee />

      {/* 3. WHO WE ARE / ABOUT SECTION */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Stacked Real Photos */}
            <Reveal className="lg:col-span-6 relative">
              <div className="relative pb-12 pr-6 sm:pr-12">
                <div className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(11,31,77,0.14)] border border-slate-200 aspect-[4/3]">
                  <img
                    src="/images/panel-plc-servo.jpg"
                    alt="PLC and Servo Control Panel wired by Shyam Electricals"
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="absolute bottom-0 right-0 w-44 sm:w-56 rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-white"
                >
                  <img
                    src="/images/panel-apfc-capacitor.jpg"
                    alt="APFC Capacitor Bank Panel"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute -top-4 -left-4 bg-[#0B1F4D] text-white px-5 py-3.5 rounded-2xl shadow-xl border border-white/10">
                  <div className="font-display text-2xl font-extrabold text-[#FF8A2B] leading-none">
                    Site-IV
                  </div>
                  <div className="text-[11px] font-medium text-slate-300 mt-1">
                    Sahibabad Industrial Area
                  </div>
                </div>
              </div>
            </Reveal>

            {/* About Copy */}
            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3FA] text-[#153683] text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#F25C05]" />
                Who We Are
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight leading-tight">
                About <span className="text-[#F25C05]">Shyam Electricals</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Led by <strong className="text-slate-900">{COMPANY.proprietor}</strong> at{' '}
                <strong className="text-slate-900">{COMPANY.address}</strong>, Shyam Electricals
                is a trusted name for industrial electrical control panels, variable frequency
                drives (VFDs), earthing safety systems, and genuine switchgear components across
                Ghaziabad and Delhi NCR.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Whether you run a manufacturing unit, cold storage, packaging line, or commercial
                facility, we combine hands-on engineering know-how with genuine components from{' '}
                <strong>CG Emotron, INVT, Schneider Electric, L&amp;T, Siemens, and ABB</strong> to
                keep your machines running safely and efficiently.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  'Custom PLC, VFD & APFC Panels',
                  'Genuine CG Emotron & INVT VFDs',
                  'Copper-Bonded & GI Earthing Kits',
                  'Industrial Contactors & OLR Stock',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F4F7FB] border border-slate-200/70"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F25C05] shrink-0" />
                    <span className="text-sm font-semibold text-slate-800">{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#153683] hover:bg-[#0B1F4D] text-white font-bold text-sm transition-all shadow-md"
                >
                  Read More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:+91${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F4D] hover:text-[#F25C05] transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-[#F25C05]/10 text-[#F25C05] inline-flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </span>
                  {COMPANY.primaryPhoneFormatted}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. FOUR CORE SERVICES SHOWCASE (MATCHING DROPDOWN) */}
      <section className="py-20 bg-[#F4F7FB] bg-dot-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#153683] text-xs font-bold uppercase tracking-wider mb-3">
                <Zap className="w-3.5 h-3.5 text-[#F25C05]" />
                Our 4 Core Divisions
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight">
                Shyam Electricals <span className="text-[#F25C05]">Core Services</span>
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Complete industrial power distribution, motor automation, grounding safety, and
                switching solutions under one roof.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-300 text-[#0B1F4D] hover:border-[#F25C05] hover:text-[#F25C05] font-bold text-sm transition-colors self-start md:self-auto"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.iconName] || Zap;
              return (
                <StaggerItem key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-[0_22px_50px_rgba(11,31,77,0.12)] hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={service.heroImage}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06122E]/70 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#153683] text-[10px] font-extrabold tracking-wider">
                        {service.number}
                      </span>
                      <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-[#F25C05] text-white flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F25C05]">
                        {service.accentTag}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-extrabold text-[#0B1F4D] group-hover:text-[#153683]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                        {service.summary}
                      </p>
                      <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-2 text-sm font-bold text-[#153683] group-hover:text-[#F25C05] transition-colors">
                        <span>Explore Details</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. QUALITY TRUST HIGHLIGHT STRIP (Mirrors Reference 4-box strip) */}
      <section className="py-8 bg-gradient-to-r from-[#0B1F4D] via-[#153683] to-[#0B1F4D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: '100% Quality Assured', sub: 'Tested Control Panels & Genuine Gear' },
              { title: 'Top Industrial Brands', sub: 'CG Emotron, INVT, Schneider & L&T' },
              { title: 'GST-Ready B2B Supply', sub: 'GSTIN: ' + COMPANY.gstin },
              { title: 'Dedicated Engineering', sub: 'Expert Sizing & After-Sales Support' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-[#F25C05] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm">{item.title}</div>
                    <div className="text-xs text-slate-300 mt-0.5">{item.sub}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ENGINEERED EXCELLENCE — FEATURED PRODUCTS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3FA] text-[#153683] text-xs font-bold uppercase tracking-wider mb-3">
                Engineered Excellence
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight">
                Explore Our <span className="text-[#F25C05]">Premium Products</span>
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Real industrial electrical panels, genuine AC drives (VFDs), earthing rods, and
                contactors ready for factory dispatch.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F4D] hover:bg-[#153683] text-white font-bold text-sm transition-colors self-start md:self-auto"
            >
              View Full Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product) => (
              <StaggerItem key={product.id}>
                <div className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-[0_18px_40px_rgba(11,31,77,0.1)] hover:border-[#153683]/30 transition-all duration-300">
                  <div className="relative aspect-[4/3] bg-[#F4F7FB] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1F4D] text-white text-[10px] font-bold">
                      {product.badge}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[11px] font-semibold text-[#F25C05]">
                      {product.brand}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#0B1F4D] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 flex-1">
                      {product.shortDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="mt-4 w-full py-2.5 rounded-xl bg-[#F4F7FB] hover:bg-[#F25C05] text-[#153683] hover:text-white font-bold text-xs transition-colors cursor-pointer"
                    >
                      Get Best Price →
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. WHY CHOOSE SHYAM ELECTRICALS */}
      <section className="py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#153683] text-xs font-bold uppercase tracking-wider mb-3">
              Why Choose Us
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight">
              Why Industries Trust <span className="text-[#F25C05]">Shyam Electricals</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Built on technical accuracy, honest pricing, genuine parts, and rapid service across
              Ghaziabad and NCR.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item) => {
              const Icon = ICON_MAP[item.iconName] || ShieldCheck;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-[#F25C05]/40 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-[#153683]/10 text-[#153683] group-hover:bg-[#F25C05] group-hover:text-white flex items-center justify-center transition-colors mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#0B1F4D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. OPERATIONAL BLUEPRINT / HOW WE WORK */}
      <section className="py-20 bg-[#06122E] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-industrial-grid opacity-30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#FF9B4F] text-xs font-bold uppercase tracking-wider mb-3">
              Operational Blueprint
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              How We <span className="text-gradient-brand">Work</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base">
              A disciplined 4-stage industrial process from load calculation to tested delivery.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((p) => (
              <StaggerItem key={p.step}>
                <div className="relative h-full p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-[#F25C05]/50 transition-all">
                  <div className="font-display text-4xl font-extrabold text-[#FF8A2B]/85 mb-4">
                    {p.step}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. GALLERY PREVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F25C05]">
                Gallery
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D]">
                Explore Our Work &amp; <span className="text-[#153683]">Equipment</span>
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F4F7FB] hover:bg-[#153683] text-[#153683] hover:text-white font-bold text-sm transition-colors self-start md:self-auto"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {GALLERY_ITEMS.slice(0, 6).map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  to="/gallery"
                  className="group relative block aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06122E]/80 via-[#06122E]/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF9B4F]">
                      {item.category}
                    </span>
                    <div className="font-display text-sm sm:text-base font-bold leading-snug truncate">
                      {item.title}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 10. VOICES OF TRUST — CUSTOMER REVIEWS */}
      <section className="py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F25C05]">
                Voices of Trust
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D]">
                What Our <span className="text-[#F25C05]">Industrial Clients</span> Say
              </h2>
            </div>
            <Link
              to="/customer-reviews"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#153683] hover:text-[#F25C05] transition-colors"
            >
              Read All Reviews
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((review) => (
              <StaggerItem key={review.id}>
                <div className="h-full flex flex-col justify-between p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-lg transition-shadow">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                        Verified Client
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <div className="font-display font-bold text-sm text-[#0B1F4D]">
                      {review.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {review.company} • {review.location}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 11. GET IN TOUCH CTA BANNER */}
      <CtaBanner />

      <InquiryModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </PageShell>
  );
}
