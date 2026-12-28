import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-[#06122E] text-slate-300 overflow-hidden">
      {/* Subtle decorative top accent bar matching SE logo */}
      <div className="h-1 w-full bg-gradient-to-r from-[#153683] via-[#F25C05] to-[#153683]" />
      <div className="absolute inset-0 bg-industrial-grid opacity-30 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#F25C05]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#153683]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-white ring-2 ring-[#F25C05]/50 shadow-lg">
                <img
                  src={COMPANY.logo}
                  alt="Shyam Electricals Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight leading-none">
                  <span className="text-white">SHYAM</span>{' '}
                  <span className="text-[#FF8A2B]">ELECTRICALS</span>
                </div>
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 mt-1">
                  Industrial Electrical Solutions
                </div>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Trusted manufacturer &amp; supplier of custom Electrical Control Panels, AC Drives (VFD),
              Copper-Bonded &amp; GI Earthing Rods, and heavy-duty Industrial Contactors in Sahibabad, Ghaziabad.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-amber-300">
                <BadgeCheck className="w-3.5 h-3.5" />
                GSTIN: {COMPANY.gstin}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200">
                <User className="w-3.5 h-3.5 text-[#FF8A2B]" />
                {COMPANY.proprietor}
              </span>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Shyam Electricals, I would like to inquire about your electrical panels / VFD drives / products.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href={`tel:+91${COMPANY.primaryPhone}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F25C05] hover:bg-[#D94E00] text-white text-xs font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F25C05]" />
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about-us' },
                { label: 'All Services', to: '/services' },
                { label: 'Products', to: '/products' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Customer Reviews', to: '/customer-reviews' },
                { label: 'Contact Us', to: '/contact-us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white hover:translate-x-1 transition-all"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F25C05]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services (The 4 Dropdown Pages) */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F25C05]" />
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white hover:translate-x-1 transition-all"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F25C05]" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F25C05]" />
              Get In Touch
            </h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-[#FF8A2B] mt-0.5 shrink-0" />
              <span className="text-slate-300 leading-relaxed">{COMPANY.address}</span>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#FF8A2B] mt-0.5 shrink-0" />
              <div className="flex flex-col gap-1">
                <a
                  href={`tel:+91${COMPANY.phones[0]}`}
                  className="text-white font-semibold hover:text-[#FF8A2B] transition-colors"
                >
                  {COMPANY.primaryPhoneFormatted}
                </a>
                <a
                  href={`tel:+91${COMPANY.phones[1]}`}
                  className="text-slate-300 hover:text-[#FF8A2B] transition-colors"
                >
                  {COMPANY.secondaryPhoneFormatted}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Clock className="w-4 h-4 text-[#FF8A2B] mt-0.5 shrink-0" />
              <span className="text-slate-400">{COMPANY.workingHours}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} <strong className="text-white">{COMPANY.name}</strong>. All rights reserved. | Sahibabad, Ghaziabad, UP.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
