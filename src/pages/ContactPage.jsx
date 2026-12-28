import { useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';
import PageHero from '../components/PageHero';
import { PageShell, Reveal } from '../components/MotionPrimitives';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    company: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hello Shyam Electricals!\nName: ${form.name || '-'}\nCompany: ${form.company || '-'}\nPhone: ${form.phone || '-'}\nService: ${form.service}\nMessage: ${form.message || 'Please share quotation details.'}`
  )}`;

  return (
    <PageShell>
      <PageHero
        badge="Get In Touch"
        title="Contact"
        highlight="Shyam Electricals"
        subtitle="Visit our Sahibabad Site-IV Industrial Area unit or call directly for fast quotations on Control Panels, AC Drives (VFD), Earthing Rods, and Contactors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Info Cards */}
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-3xl bg-[#F4F7FB] border border-slate-200/80 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#F25C05] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#0B1F4D]">Phone Numbers</h3>
                    <div className="mt-1 flex flex-col gap-0.5 text-sm">
                      <a
                        href={`tel:+91${COMPANY.phones[0]}`}
                        className="font-bold text-[#153683] hover:text-[#F25C05]"
                      >
                        {COMPANY.primaryPhoneFormatted}
                      </a>
                      <a
                        href={`tel:+91${COMPANY.phones[1]}`}
                        className="font-semibold text-slate-700 hover:text-[#F25C05]"
                      >
                        {COMPANY.secondaryPhoneFormatted}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#153683] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#0B1F4D]">Office &amp; Unit Address</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{COMPANY.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#153683] text-white flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#0B1F4D]">Business Hours</h3>
                    <p className="mt-1 text-sm text-slate-600">{COMPANY.workingHours}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Sunday: Closed (Urgent call support)</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200">
                    <User className="w-4 h-4 text-[#F25C05]" />
                    <span>
                      Prop: <strong>{COMPANY.proprietor}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200">
                    <BadgeCheck className="w-4 h-4 text-[#153683]" />
                    <span className="truncate font-semibold">{COMPANY.gstin}</span>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat Directly on WhatsApp ({COMPANY.primaryPhone})
              </a>
            </Reveal>

            {/* Right Quote Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-[0_20px_50px_rgba(11,31,77,0.08)]">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D]">
                      Thank You, {form.name}!
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                      Your inquiry for <strong>{form.service}</strong> has been prepared. Click
                      below to send it immediately on WhatsApp or call us for urgent dispatch.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-3 rounded-full bg-[#F4F7FB] text-[#153683] text-sm font-bold cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#F25C05]">
                        Quick Quotation Form
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F4D] mt-1">
                        Send Us Your Requirement
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/20 focus:border-[#153683]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                          placeholder="10-digit mobile number"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/20 focus:border-[#153683]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Company / Factory Name
                        </label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                          placeholder="Optional"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/20 focus:border-[#153683]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Service / Product Required *
                        </label>
                        <select
                          value={form.service}
                          onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#153683]/20 focus:border-[#153683]"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.slug} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="General Inquiry / Bulk Order">
                            General Inquiry / Bulk Order
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Technical Details / Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        placeholder="Mention panel type, motor HP/kW, VFD brand preference, earthing rod quantity, or contactor amp rating..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/20 focus:border-[#153683] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#F25C05] hover:bg-[#D94E00] text-white font-bold text-sm shadow-lg transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          {/* Google Map Embed */}
          <Reveal className="mt-14">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-[#F4F7FB]">
              <iframe
                title="Shyam Electricals Location - Sahibabad Site-IV Industrial Area"
                src={COMPANY.mapEmbedUrl}
                className="w-full h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
