import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { Reveal } from './MotionPrimitives';

export default function CtaBanner({
  title = 'Get In Touch',
  subtitle = 'Whether you need custom Electrical Control Panels, energy-saving AC Drives (VFD), Earthing Rods, or bulk industrial Contactors, our team at Shyam Electricals is ready to help with fast quotes and reliable NCR delivery.',
}) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#06122E] via-[#0F2A67] to-[#153683] p-8 sm:p-12 lg:p-16 text-white shadow-[0_24px_70px_rgba(11,31,77,0.22)]">
            <div className="absolute inset-0 bg-industrial-grid opacity-35 pointer-events-none" />
            <div className="absolute -right-16 -top-16 w-80 h-80 bg-[#F25C05]/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-1/3 -bottom-24 w-72 h-72 bg-[#2554B8]/30 rounded-full blur-3xl pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-[#FF9B4F] mb-4">
                  Fast B2B Quotation &amp; Support
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {title}
                </h2>
                <p className="mt-3 text-slate-200/90 text-sm sm:text-base leading-relaxed">
                  {subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F25C05] hover:bg-[#D94E00] text-white font-bold text-sm shadow-[0_10px_28px_rgba(242,92,5,0.4)] hover:-translate-y-0.5 transition-all"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:+91${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0B1F4D] hover:bg-slate-100 font-bold text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-[#F25C05]" />
                  {COMPANY.primaryPhone}
                </a>
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Shyam Electricals, I would like a quote for industrial electrical products/services.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 hover:bg-emerald-500 hover:text-white font-bold text-sm transition-all"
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
