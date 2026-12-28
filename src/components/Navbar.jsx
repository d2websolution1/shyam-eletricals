import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Cpu,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';

const ICON_MAP = { Cpu, Activity, Zap, ShieldCheck };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef(null);
  const closeTimer = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleMouseEnter = () => {
    clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 160);
  };

  const isServiceActive = location.pathname.startsWith('/services');

  const navLinkClass = ({ isActive }) =>
    `relative px-3.5 py-2 text-sm font-semibold transition-colors duration-200 whitespace-nowrap ${
      isActive ? 'text-[#EA580C]' : 'text-slate-700 hover:text-[#1E3A8A]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Crisp Light Top Info Strip */}
      <div className="bg-[#F1F5F9] text-slate-600 text-xs border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
              <span className="truncate font-medium">{COMPANY.shortAddress}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#1E3A8A] font-semibold tracking-wide shrink-0">
              <BadgeCheck className="w-3.5 h-3.5 text-[#EA580C]" />
              GSTIN: {COMPANY.gstin}
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline text-slate-500">
              Prop: <strong className="text-slate-800 font-semibold">{COMPANY.proprietor}</strong>
            </span>
            <a
              href={`tel:+91${COMPANY.phones[1]}`}
              className="hidden sm:inline-flex items-center gap-1 text-slate-700 hover:text-[#EA580C] transition-colors font-semibold"
            >
              <Phone className="w-3 h-3 text-[#1E3A8A]" />
              {COMPANY.phones[1]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Light Glass Navbar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.06)] border-slate-200/90'
            : 'bg-white border-slate-200/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#1E3A8A]/12 group-hover:ring-[#EA580C] transition-all duration-300 shadow-xs bg-white">
              <img
                src={COMPANY.logo}
                alt="Shyam Electricals Logo"
                className="w-full h-full object-cover scale-[1.03]"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg sm:text-xl font-extrabold tracking-tight flex items-center gap-1">
                <span className="text-[#1E3A8A]">SHYAM</span>
                <span className="text-[#EA580C]">ELECTRICALS</span>
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                Panels • VFD • Earthing • Switchgear
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-3.5 right-3.5 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/about-us" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  About
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-3.5 right-3.5 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Services Dropdown (with all 4 requested pages) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className={`relative px-3.5 py-2 text-sm font-semibold inline-flex items-center gap-1 transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  isServiceActive ? 'text-[#EA580C]' : 'text-slate-700 hover:text-[#1E3A8A]'
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#EA580C]' : ''
                  }`}
                />
                {isServiceActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="absolute left-3.5 right-3.5 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                  />
                )}
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[368px]"
                  >
                    <div className="bg-white rounded-2xl shadow-[0_24px_60px_rgba(15,23,42,0.12)] border border-slate-200/90 overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A8A]">
                          Our Core Services
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">4 Divisions</span>
                      </div>
                      <div className="p-2 space-y-1">
                        {SERVICES.map((service) => {
                          const Icon = ICON_MAP[service.iconName] || Zap;
                          const active = location.pathname === `/services/${service.slug}`;
                          return (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-all duration-200 group ${
                                active ? 'bg-[#EFF6FF] text-[#1E3A8A]' : 'hover:bg-[#F8FAFC]'
                              }`}
                            >
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  active
                                    ? 'bg-[#EA580C] text-white'
                                    : 'bg-[#EFF6FF] text-[#1E3A8A] group-hover:bg-[#EA580C] group-hover:text-white'
                                }`}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-sm font-bold text-slate-900 group-hover:text-[#1E3A8A] flex items-center justify-between gap-2">
                                  <span className="truncate">{service.title}</span>
                                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#EA580C] transition-all shrink-0" />
                                </div>
                                <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                  {service.accentTag}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        to="/services"
                        className="flex items-center justify-between px-4 py-3 bg-[#EFF6FF] text-[#1E3A8A] border-t border-blue-100 text-xs font-bold hover:bg-[#1E3A8A] hover:text-white transition-colors"
                      >
                        <span>Explore All Services Overview</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/products" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Products
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-3.5 right-3.5 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/gallery" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Gallery
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-3.5 right-3.5 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/customer-reviews" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Reviews
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-3.5 right-3.5 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/contact-us" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Contact
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-3.5 right-3.5 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                    />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* CTA Call Button & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`tel:+91${COMPANY.primaryPhone}`}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-[0_8px_20px_rgba(234,88,12,0.25)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {COMPANY.primaryPhone}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-10 h-10 rounded-xl bg-[#F1F5F9] text-[#0F172A] hover:bg-[#EFF6FF] inline-flex items-center justify-center transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white border-b border-slate-200 shadow-xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {[
                { to: '/', label: 'Home' },
                { to: '/about-us', label: 'About Us' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive ? 'bg-[#EFF6FF] text-[#EA580C]' : 'text-slate-800 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Mobile Services Accordion */}
              <div className="rounded-xl border border-slate-200/80 overflow-hidden bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-sm font-bold text-[#1E3A8A]"
                >
                  <span>Services (4 Divisions)</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180 text-[#EA580C]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-slate-200/60 bg-white"
                    >
                      <div className="p-2 space-y-1">
                        <Link
                          to="/services"
                          className="block px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-[#1E3A8A] hover:bg-[#F8FAFC]"
                        >
                          All Services Overview →
                        </Link>
                        {SERVICES.map((s) => {
                          const Icon = ICON_MAP[s.iconName] || Zap;
                          return (
                            <NavLink
                              key={s.slug}
                              to={`/services/${s.slug}`}
                              className={({ isActive }) =>
                                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium ${
                                  isActive
                                    ? 'bg-[#FFF7ED] text-[#EA580C] font-semibold'
                                    : 'text-slate-700 hover:bg-slate-50'
                                }`
                              }
                            >
                              <Icon className="w-4 h-4 shrink-0" />
                              <span>{s.title}</span>
                            </NavLink>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { to: '/products', label: 'Products' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/customer-reviews', label: 'Reviews' },
                { to: '/contact-us', label: 'Contact Us' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive ? 'bg-[#EFF6FF] text-[#EA580C]' : 'text-slate-800 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
                <a
                  href={`tel:+91${COMPANY.phones[0]}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#EA580C] text-white text-xs font-bold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {COMPANY.phones[0]}
                </a>
                <a
                  href={`tel:+91${COMPANY.phones[1]}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {COMPANY.phones[1]}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
