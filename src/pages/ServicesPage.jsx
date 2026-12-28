import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/siteData';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { PageShell, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const ICON_MAP = { Cpu, Activity, Zap, ShieldCheck };

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        badge="Technical Mastery"
        title="Our Expert"
        highlight="Industrial Services"
        subtitle="Explore our four specialized divisions: Electrical Control Panels, AC Drives (VFD), Earthing Rods, and Industrial Contactors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      {/* 4 Core Services Detailed Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Zap;
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={service.slug}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10 rounded-3xl border border-slate-200/80 ${
                    idx % 2 === 0 ? 'bg-[#F4F7FB]' : 'bg-white shadow-sm'
                  }`}
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-white border border-slate-200 shadow-md">
                      <img
                        src={service.heroImage}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B1F4D] text-white text-xs font-extrabold">
                        Service {service.number}
                      </span>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="inline-flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#F25C05] text-white flex items-center justify-center shadow-md">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#153683]">
                        {service.accentTag}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F4D]">
                      {service.title}
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {service.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#F25C05] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#153683] hover:bg-[#F25C05] text-white font-bold text-sm transition-colors"
                      >
                        View {service.shortTitle} Page
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Operational Blueprint (Light Theme) */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-200/70 bg-dot-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF7ED] border border-orange-200 text-xs font-bold uppercase tracking-[0.18em] text-[#EA580C]">
              Operational Blueprint
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              How We <span className="text-[#1E3A8A]">Work</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              An engineered, step-by-step execution flow built to keep your industrial operations
              running reliably.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.step}>
                <div className="card-pro h-full p-6 rounded-3xl">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] text-white font-display text-base font-extrabold flex items-center justify-center shadow-sm mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-[#0F172A]">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBanner />
    </PageShell>
  );
}
