import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

export default function PageHero({ badge, title, highlight, subtitle, breadcrumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F1F5FF] to-[#FFF7ED] border-b border-slate-200/80 py-14 sm:py-18 lg:py-20">
      <div className="absolute inset-0 bg-light-grid opacity-80 pointer-events-none" />
      <div className="absolute -top-20 right-0 w-[380px] h-[380px] rounded-full bg-[#2563EB]/10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-0 left-8 w-[320px] h-[320px] rounded-full bg-[#EA580C]/8 blur-[90px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 mb-5"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#EA580C]" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-[#1E3A8A] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#EA580C] font-semibold">{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.nav>
        )}

        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-bold uppercase tracking-wider text-[#1E3A8A] mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
            {badge}
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_PREMIUM }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight max-w-3xl"
        >
          {title}{' '}
          {highlight && <span className="text-gradient-orange">{highlight}</span>}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE_PREMIUM }}
            className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
