import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Factory,
  MessageCircle,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import InquiryModal from '../components/InquiryModal';
import { PageShell, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const ICON_MAP = { Cpu, Activity, Zap, ShieldCheck };

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);
  const [inquiryItem, setInquiryItem] = useState(null);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = ICON_MAP[service.iconName] || Zap;
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  const openQuote = (title, image) => {
    setInquiryItem({
      name: title,
      category: service.title,
      image: image || service.heroImage,
      specs: service.highlights,
    });
  };

  return (
    <PageShell>
      <PageHero
        badge={`Service ${service.number} • ${service.accentTag}`}
        title={service.title}
        subtitle={service.tagline}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      {/* Overview Split */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-[0_24px_60px_rgba(11,31,77,0.12)] aspect-[4/3] bg-[#F4F7FB]">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md text-[#0F172A] px-4 py-3 rounded-2xl border border-slate-200/80 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#EA580C] uppercase tracking-wider">
                      Shyam Electricals Division
                    </div>
                    <div className="font-display font-bold text-sm truncate text-[#1E3A8A]">{service.title}</div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-3xl font-extrabold text-[#0B1F4D] leading-tight">
                Engineered for Reliability, <span className="text-[#F25C05]">Built to Last</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">{service.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F4F7FB] border border-slate-200/70"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F25C05] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-800">{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openQuote(service.title, service.heroImage)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F25C05] hover:bg-[#D94E00] text-white font-bold text-sm shadow-lg cursor-pointer transition-colors"
                >
                  Request Best Quote
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Shyam Electricals, I need a quotation for ${service.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Inquiry
                </a>
                <a
                  href={`tel:+91${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#153683] hover:text-[#F25C05] px-2"
                >
                  <Phone className="w-4 h-4" />
                  {COMPANY.primaryPhone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Sub-Offerings / Configurations */}
      <section className="py-16 sm:py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F25C05]">
              What We Supply
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0B1F4D]">
              Key {service.shortTitle} Solutions
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.offerings.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group h-full flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all">
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain p-2 bg-white group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-lg font-extrabold text-[#0B1F4D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {item.desc}
                    </p>
                    <button
                      type="button"
                      onClick={() => openQuote(item.title, item.image)}
                      className="mt-5 w-full py-2.5 rounded-xl bg-[#EEF3FA] hover:bg-[#F25C05] text-[#153683] hover:text-white font-bold text-xs transition-colors cursor-pointer"
                    >
                      Inquire About This Model →
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Technical Specs & Applications */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Specs Table */}
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F4D] mb-6">
              Technical <span className="text-[#F25C05]">Specifications</span>
            </h2>
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-slate-200">
                  {service.specs.map((row, idx) => (
                    <tr
                      key={row.label}
                      className={idx % 2 === 0 ? 'bg-[#F4F7FB]' : 'bg-white'}
                    >
                      <th className="px-5 py-3.5 text-xs sm:text-sm font-bold text-[#153683] w-2/5">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-xs sm:text-sm font-medium text-slate-700">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Applications */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F4D] mb-6">
              Industries &amp; <span className="text-[#F25C05]">Applications</span>
            </h2>
            <div className="space-y-3">
              {service.applications.map((app) => (
                <div
                  key={app}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200/80"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#153683] text-white flex items-center justify-center shrink-0">
                    <Factory className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-sm text-slate-800">{app}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 bg-[#F4F7FB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F25C05]">
              Common Questions
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0B1F4D]">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#0B1F4D]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F25C05] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Other 3 Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F4D] mb-8">
            Explore Our Other <span className="text-[#F25C05]">Services</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200/80 hover:border-[#F25C05] hover:bg-white hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0 border border-slate-200">
                  <img src={s.heroImage} alt={s.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-[#F25C05]">Service {s.number}</div>
                  <div className="font-display font-bold text-[#0B1F4D] group-hover:text-[#153683] truncate">
                    {s.title}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#153683]">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
      <InquiryModal product={inquiryItem} onClose={() => setInquiryItem(null)} />
    </PageShell>
  );
}
