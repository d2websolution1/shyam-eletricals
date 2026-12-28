import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
  Target,
  User,
} from 'lucide-react';
import { COMPANY } from '../data/siteData';
import PageHero from '../components/PageHero';
import BrandMarquee from '../components/BrandMarquee';
import CtaBanner from '../components/CtaBanner';
import { PageShell, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        badge="About Shyam Electricals"
        title="Industrial Electrical"
        highlight="Excellence Since Day One"
        subtitle="Based in Site-IV Industrial Area, Sahibabad, Ghaziabad — delivering reliable Control Panels, AC Drives (VFD), Earthing Rods, and Switchgear Solutions."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3FA] text-[#153683] text-xs font-bold uppercase tracking-wider">
                Who We Are
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] leading-tight">
                Your Trusted Partner for <span className="text-[#F25C05]">Industrial Power &amp; Control</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                <strong className="text-slate-900">{COMPANY.name}</strong> is a Sahibabad-based
                electrical engineering and industrial supply firm led by proprietor{' '}
                <strong className="text-slate-900">{COMPANY.proprietor}</strong>. We specialize in
                custom-built Electrical Control Panels (PLC, Servo, APFC &amp; VFD enclosures),
                genuine AC Drives (VFD), Copper-Bonded &amp; GI Earthing Rods, and heavy-duty
                Industrial Contactors.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our reputation is built on neat workmanship, genuine branded switchgear, fair B2B
                pricing, and prompt technical guidance before and after delivery. Every panel is
                wired, ferrule-labeled, and load-tested to deliver maximum safety and uptime on
                your factory floor.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200 flex items-start gap-3">
                  <User className="w-5 h-5 text-[#F25C05] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase">Proprietor</div>
                    <div className="font-display font-bold text-[#0B1F4D]">{COMPANY.proprietor}</div>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200 flex items-start gap-3">
                  <BadgeCheck className="w-5 h-5 text-[#153683] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase">GSTIN</div>
                    <div className="font-display font-bold text-[#0B1F4D]">{COMPANY.gstin}</div>
                  </div>
                </div>
                <div className="sm:col-span-2 p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F25C05] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase">Registered Unit</div>
                    <div className="font-medium text-slate-800 text-sm">{COMPANY.address}</div>
                  </div>
                </div>
              </div>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F25C05] hover:bg-[#D94E00] text-white font-bold text-sm transition-colors"
              >
                Explore Our 4 Core Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border border-slate-200">
                  <img
                    src="/images/panel-emotron-enclosure.jpg"
                    alt="Emotron VFD Enclosure Panel"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-lg border border-slate-200">
                  <img
                    src="/images/panel-plc-servo.jpg"
                    alt="PLC Control Panel"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-slate-200">
                  <img
                    src="/images/service-earthing-rods.jpg"
                    alt="Earthing Rods"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values (Mirrors Reference 01 / 02 / 03 blocks) */}
      <section className="py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F25C05]">
              Mission And Vision
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F4D]">
              Our Purpose &amp; <span className="text-[#153683]">Future Goals</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Discover the engineering discipline and core principles driving Shyam Electricals
              every single day in Ghaziabad.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                tag: 'Execution',
                title: 'Our Mission',
                icon: Target,
                desc: 'To supply rugged, code-compliant Electrical Control Panels, genuine AC Drives (VFD), Earthing Rods, and Contactors that maximize factory safety, reduce energy bills, and eliminate costly downtime.',
              },
              {
                num: '02',
                tag: 'Aspiration',
                title: 'Our Vision',
                icon: Compass,
                desc: 'To be recognized as the most dependable industrial automation and electrical panel partner across Ghaziabad, Noida, and Delhi NCR through relentless quality and engineering honesty.',
              },
              {
                num: '03',
                tag: 'Commitment',
                title: 'Core Values',
                icon: ShieldCheck,
                desc: 'Genuine branded components only, clean documented wiring, transparent GST billing, on-time project handovers, and direct accountable owner support.',
              },
            ].map((card) => (
              <StaggerItem key={card.num}>
                <div className="h-full bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-3xl font-extrabold text-[#F25C05]/85">
                      {card.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#153683]/10 text-[#153683] flex items-center justify-center">
                      <card.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F25C05]">
                    {card.tag}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0B1F4D]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Quality Strip */}
      <section className="py-10 bg-gradient-to-r from-[#EFF6FF] via-white to-[#FFF7ED] border-y border-slate-200/80 text-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            '100% Quality Tested Panels',
            'Genuine Authorized Switchgear',
            'Custom Engineering Support',
            'Fast Sahibabad & NCR Dispatch',
          ].map((text) => (
            <div key={text} className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5 text-[#EA580C] shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      <BrandMarquee />
      <CtaBanner />
    </PageShell>
  );
}
