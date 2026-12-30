import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  FileCheck2,
  Headphones,
  Phone,
  Quote,
  ShieldCheck,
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
import HeroAutoSlider from '../components/HeroAutoSlider';
import CarouselAutoSlider from '../components/CarouselAutoSlider';
import BrandMarquee from '../components/BrandMarquee';
import CtaBanner from '../components/CtaBanner';
import InquiryModal from '../components/InquiryModal';
import {
  AnimatedStat,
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
      {/* 1. FLAGSHIP PRODUCT-DRIVEN HERO AUTO-SLIDER */}
      <HeroAutoSlider onRequestQuote={(product) => setSelectedProduct(product)} />

      {/* 2. ELEVATED LIGHT STATS STRIP */}
      <section className="relative z-10 mt-6 sm:-mt-5 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_20px_50px_rgba(30,58,138,0.08)] py-7 px-6 grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200/70">
            {STATS.map((stat) => (
              <div key={stat.label} className="pt-3 md:pt-0 first:pt-0">
                <AnimatedStat value={stat.value + stat.suffix} label={stat.label} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 3. AUTHORIZED BRANDS MARQUEE */}
      <div className="mt-8">
        <BrandMarquee />
      </div>

      {/* 4. WHO WE ARE / ABOUT SECTION */}
      <section className="py-20 bg-[#F8FAFC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Layered Clean Photos */}
            <Reveal className="lg:col-span-6 relative">
              <div className="relative pb-12 pr-6 sm:pr-12">
                <div className="rounded-[28px] overflow-hidden bg-white p-2 shadow-[0_24px_60px_rgba(15,23,42,0.09)] border border-slate-200/80">
                  <div className="aspect-[4/3] rounded-[20px] overflow-hidden">
                    <img
                      src="/images/panel-plc-servo.jpg"
                      alt="PLC and Servo Control Panel wired by Shyam Electricals"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="absolute bottom-0 right-0 w-44 sm:w-56 rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(15,23,42,0.14)] border-4 border-white aspect-[4/3] bg-white"
                >
                  <img
                    src="/images/panel-apfc-capacitor.jpg"
                    alt="APFC Capacitor Bank Panel"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute -top-4 -left-2 sm:-left-4 bg-white text-[#0F172A] px-5 py-3 rounded-2xl shadow-[0_14px_34px_rgba(30,58,138,0.12)] border border-slate-200/90">
                  <div className="font-display text-xl font-extrabold text-[#1E3A8A] leading-none">
                    Site-IV
                  </div>
                  <div className="text-[11px] font-semibold text-[#EA580C] mt-1">
                    Sahibabad Industrial Area
                  </div>
                </div>
              </div>
            </Reveal>

            {/* About Copy */}
            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-blue-200 text-[#1E3A8A] text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                Who We Are
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                About <span className="text-gradient-orange">Shyam Electricals</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Led by <strong className="text-[#0F172A]">{COMPANY.proprietor}</strong> at{' '}
                <strong className="text-[#0F172A]">{COMPANY.address}</strong>, Shyam Electricals
                is a trusted name for industrial electrical control panels, variable frequency
                drives (VFDs), earthing safety systems, and genuine switchgear components across
                Ghaziabad and Delhi NCR.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Whether you run a manufacturing unit, cold storage, packaging line, or commercial
                facility, we combine hands-on engineering expertise with genuine parts from{' '}
                <strong className="text-slate-800">
                  CG Emotron, INVT, Schneider Electric, L&amp;T, Siemens, and ABB
                </strong>{' '}
                to keep your operations safe and energy-efficient.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  'Custom PLC, VFD & APFC Panels',
                  'Genuine CG Emotron & INVT VFDs',
                  'Copper-Bonded & GI Earthing Kits',
                  'Industrial Contactors & OLR Stock',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-200/80 shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0" />
                    <span className="text-sm font-semibold text-slate-800">{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E3A8A] hover:bg-[#16306B] text-white font-bold text-sm transition-all shadow-md"
                >
                  Read More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:+91${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] hover:text-[#EA580C] transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-[#FFF7ED] border border-orange-200 text-[#EA580C] inline-flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </span>
                  {COMPANY.primaryPhoneFormatted}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. FOUR CORE SERVICES SHOWCASE */}
      <section className="py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF7ED] border border-orange-200 text-[#EA580C] text-xs font-bold uppercase tracking-wider mb-3">
                <Zap className="w-3.5 h-3.5" />
                Our 4 Core Divisions
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Shyam Electricals <span className="text-[#1E3A8A]">Core Services</span>
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Complete industrial power distribution, motor automation, grounding safety, and
                switching solutions under one roof.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8FAFC] border border-slate-300 text-[#0F172A] hover:border-[#1E3A8A] hover:text-[#1E3A8A] font-bold text-sm transition-colors self-start md:self-auto"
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
                    className="group card-pro flex flex-col h-full rounded-3xl overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F5F9]">
                      <img
                        src={service.heroImage}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#1E3A8A] text-[10px] font-extrabold tracking-wider shadow-xs">
                        {service.number}
                      </span>
                      <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-white text-[#EA580C] flex items-center justify-center shadow-md border border-slate-100 group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                        {service.accentTag}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-extrabold text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                        {service.summary}
                      </p>
                      <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] group-hover:text-[#EA580C] transition-colors">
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

      {/* 6. SOFT LIGHT TRUST HIGHLIGHT BAND */}
      <section className="py-10 bg-gradient-to-r from-[#EFF6FF] via-[#F8FAFC] to-[#FFF7ED] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: '100% Quality Assured', sub: 'Tested Panels & Genuine Gear' },
              { title: 'Top Industrial Brands', sub: 'CG Emotron, INVT, Schneider & L&T' },
              { title: 'GST-Ready B2B Supply', sub: 'GSTIN: ' + COMPANY.gstin },
              { title: 'Dedicated Engineering', sub: 'Expert Sizing & After-Sales Care' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1E3A8A] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-[#EA580C]" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#0F172A]">{item.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{item.sub}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ENGINEERED EXCELLENCE — PRODUCTS AUTO-SLIDER */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#1E3A8A] text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                Auto-Sliding Product Showcase
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Explore Our <span className="text-gradient-orange">Premium Products</span>
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Hover to pause or use arrows to browse our industrial panels, AC drives (VFDs),
                earthing rods, and contactors.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E3A8A] hover:bg-[#16306B] text-white font-bold text-sm transition-colors self-start md:self-auto shadow-sm"
            >
              View Full Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <CarouselAutoSlider
            items={PRODUCTS}
            desktopCols={4}
            tabletCols={2}
            mobileCols={1}
            interval={3400}
            renderItem={(product) => (
              <div className="group card-pro flex flex-col h-full rounded-3xl overflow-hidden">
                <div className="relative aspect-[4/3] bg-[#F8FAFC] overflow-hidden border-b border-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[#1E3A8A] text-[10px] font-bold shadow-xs">
                    {product.badge}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold text-[#EA580C]">{product.brand}</span>
                  <h3 className="mt-1 font-display text-base font-extrabold text-[#0F172A] leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 flex-1">
                    {product.shortDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-[#EA580C] text-[#1E3A8A] hover:text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Get Best Price →
                  </button>
                </div>
              </div>
            )}
          />
        </div>
      </section>

      {/* 8. WHY CHOOSE SHYAM ELECTRICALS */}
      <section className="py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-blue-200 text-[#1E3A8A] text-xs font-bold uppercase tracking-wider mb-3">
              Why Choose Us
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Why Industries Trust <span className="text-gradient-orange">Shyam Electricals</span>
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
                  <div className="card-pro h-full p-6 rounded-3xl group relative overflow-hidden">
                    <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                    <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#1E3A8A] group-hover:bg-[#EA580C] group-hover:text-white flex items-center justify-center transition-colors mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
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

      {/* 9. OPERATIONAL BLUEPRINT — LIGHT TIMELINE CARDS */}
      <section className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white bg-dot-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#FFF7ED] border border-orange-200 text-[#EA580C] text-xs font-bold uppercase tracking-wider mb-3">
              Operational Blueprint
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              How We <span className="text-[#1E3A8A]">Work</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              A disciplined 4-stage industrial process from load calculation to tested delivery.
            </p>
          </Reveal>

          <StaggerContainer className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Subtle connecting line on desktop */}
            <div className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-[#1E3A8A]/20 via-[#EA580C]/35 to-[#1E3A8A]/20 pointer-events-none" />

            {PROCESS_STEPS.map((p) => (
              <StaggerItem key={p.step}>
                <div className="card-pro relative h-full p-6 rounded-3xl">
                  <div className="relative z-10 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] text-white font-display text-lg font-extrabold flex items-center justify-center shadow-md mb-5">
                    {p.step}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0F172A]">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 10. GALLERY PREVIEW */}
      <section className="py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#EA580C]">
                Gallery
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                Explore Our Work &amp; <span className="text-[#1E3A8A]">Equipment</span>
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EFF6FF] hover:bg-[#1E3A8A] text-[#1E3A8A] hover:text-white font-bold text-sm transition-colors self-start md:self-auto"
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
                  className="group card-pro block rounded-3xl overflow-hidden p-2 bg-white"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F1F5F9]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-2.5 pt-3 pb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#EA580C]">
                      {item.category}
                    </span>
                    <div className="font-display text-sm sm:text-base font-extrabold text-[#0F172A] truncate">
                      {item.title}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 11. VOICES OF TRUST — REVIEWS AUTO-SLIDER */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#EA580C]">
                Voices of Trust
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                What Our <span className="text-gradient-orange">Industrial Clients</span> Say
              </h2>
            </div>
            <Link
              to="/customer-reviews"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] hover:text-[#EA580C] transition-colors"
            >
              Read All Reviews
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <CarouselAutoSlider
            items={REVIEWS}
            desktopCols={3}
            tabletCols={2}
            mobileCols={1}
            interval={4200}
            renderItem={(review) => (
              <div className="card-pro h-full flex flex-col justify-between p-6 rounded-3xl">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      Verified Client
                    </span>
                  </div>
                  <Quote className="w-6 h-6 text-[#1E3A8A]/20 mb-2" />
                  <p className="text-sm text-slate-600 leading-relaxed">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="font-display font-bold text-sm text-[#0F172A]">
                    {review.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {review.company} • {review.location}
                  </div>
                  <div className="text-[11px] font-semibold text-[#EA580C] mt-1">
                    {review.service}
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </section>

      {/* 12. LIGHT ELEVATED CTA BANNER */}
      <CtaBanner />

      <InquiryModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </PageShell>
  );
}
