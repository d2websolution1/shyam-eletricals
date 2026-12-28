import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

export default function PageHero({ badge, title, highlight, subtitle, breadcrumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#06122E] via-[#0B1F4D] to-[#153683] text-white py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-industrial-grid opacity-40 pointer-events-none" />
      <div className="absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#F25C05]/20 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[360px] h-[360px] rounded-full bg-[#2554B8]/25 blur-[90px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        {breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300 mb-5"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#FF8A2B]" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#FF8A2B] font-semibold">{crumb.label}</span>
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
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-[#FF9B4F] mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#F25C05] animate-pulse" />
            {badge}
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_PREMIUM }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl"
        >
          {title}{' '}
          {highlight && <span className="text-gradient-brand">{highlight}</span>}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE_PREMIUM }}
            className="mt-4 text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
