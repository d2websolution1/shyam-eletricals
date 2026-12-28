import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { Reveal } from './MotionPrimitives';

export default function CtaBanner({
  title = 'Get In Touch',
  subtitle = 'Whether you need custom Electrical Control Panels, energy-saving AC Drives (VFD), Earthing Rods, or bulk industrial Contactors, our team at Shyam Electricals is ready to help with fast quotes and reliable NCR delivery.',
}) {
  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white via-[#EFF6FF] to-[#FFF7ED] border border-slate-200/90 p-8 sm:p-12 lg:p-14 shadow-[0_24px_60px_rgba(30,58,138,0.08)]">
            <div className="absolute inset-0 bg-light-grid opacity-60 pointer-events-none" />
            <div className="absolute -right-12 -top-12 w-72 h-72 bg-[#EA580C]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-1/4 -bottom-16 w-72 h-72 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-blue-200 text-xs font-bold uppercase tracking-wider text-[#1E3A8A] mb-4 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                  Fast B2B Quotation &amp; Support
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  {title}
                </h2>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1E3A8A] hover:bg-[#16306B] text-white font-bold text-sm shadow-[0_10px_26px_rgba(30,58,138,0.22)] hover:-translate-y-0.5 transition-all"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:+91${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 text-[#0F172A] hover:border-[#EA580C] hover:text-[#EA580C] font-bold text-sm transition-all shadow-xs"
                >
                  <Phone className="w-4 h-4 text-[#EA580C]" />
                  {COMPANY.primaryPhone}
                </a>
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Shyam Electricals, I would like a quote for industrial electrical products/services.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
