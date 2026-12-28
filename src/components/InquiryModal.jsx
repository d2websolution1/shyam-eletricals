import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Phone, Send, X } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export default function InquiryModal({ product, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Shyam Electricals, I am interested in: ${product?.name || 'Electrical Products'}.\nName: ${name || '-'}\nCompany: ${company || '-'}\nPhone: ${phone || '-'}\nRequirement: ${message || 'Please share price & availability.'}`
  );

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#06122E]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-slate-700 hover:bg-[#F25C05] hover:text-white shadow inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-5">
              {/* Left Product Visual */}
              <div className="sm:col-span-2 bg-[#F4F7FB] p-5 flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-slate-200">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#153683]/10 text-[#153683] text-[10px] font-bold uppercase tracking-wider mb-3">
                    {product.category || 'Inquiry'}
                  </span>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200/80 mb-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0B1F4D] leading-snug">
                    {product.name}
                  </h3>
                  {product.specs && (
                    <ul className="mt-3 space-y-1.5">
                      {product.specs.slice(0, 3).map((sp) => (
                        <li key={sp} className="text-[11px] text-slate-600 flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F25C05] mt-1 shrink-0" />
                          {sp}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500">
                  Direct Call:{' '}
                  <a href={`tel:+91${COMPANY.primaryPhone}`} className="font-bold text-[#153683]">
                    {COMPANY.primaryPhoneFormatted}
                  </a>
                </div>
              </div>

              {/* Right Inquiry Form */}
              <div className="sm:col-span-3 p-6">
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-8">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="font-display text-xl font-extrabold text-[#0B1F4D]">
                      Inquiry Received!
                    </h4>
                    <p className="mt-2 text-sm text-slate-600">
                      Thank you, <strong>{name}</strong>. For the fastest quotation, send your request directly on WhatsApp or call us now.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                      <a
                        href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send on WhatsApp
                      </a>
                      <a
                        href={`tel:+91${COMPANY.primaryPhone}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#153683] hover:bg-[#0B1F4D] text-white text-xs font-bold"
                      >
                        <Phone className="w-4 h-4" />
                        Call {COMPANY.primaryPhone}
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div>
                      <h4 className="font-display text-xl font-extrabold text-[#0B1F4D]">
                        Request Instant Quote
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Get GST-billed industrial pricing from Shyam Electricals.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/25 focus:border-[#153683]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit mobile"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/25 focus:border-[#153683]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Optional"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/25 focus:border-[#153683]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Quantity / Technical Requirement
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="kW rating, voltage, panel size, or quantity needed..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#153683]/25 focus:border-[#153683] resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F25C05] hover:bg-[#D94E00] text-white text-sm font-bold transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        Submit Inquiry
                      </button>
                      <a
                        href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
