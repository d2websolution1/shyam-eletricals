import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageSquarePlus, Quote, Star, X } from 'lucide-react';
import { REVIEWS, SERVICES } from '../data/siteData';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { PageShell, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(REVIEWS);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    location: '',
    service: SERVICES[0].title,
    rating: 5,
    comment: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const visible =
    filter === 'All' ? reviews : reviews.filter((r) => r.service === filter);

  const avg = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  const handleAddReview = (e) => {
    e.preventDefault();
    setReviews((prev) => [
      {
        id: Date.now(),
        ...form,
        date: 'Just now',
      },
      ...prev,
    ]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
      setForm({
        name: '',
        company: '',
        location: '',
        service: SERVICES[0].title,
        rating: 5,
        comment: '',
      });
    }, 1300);
  };

  return (
    <PageShell>
      <PageHero
        badge="Voices of Trust"
        title="Customer"
        highlight="Reviews & Ratings"
        subtitle="Honest feedback from factories, engineering units, and industrial clients across Sahibabad, Ghaziabad, Noida, and Delhi NCR."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]}
      />

      {/* Rating Summary Card */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#F4F7FB] to-[#EEF3FA] border border-slate-200 p-8 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="font-display text-5xl font-extrabold text-[#0B1F4D]">
                    {avg}
                  </div>
                  <div className="flex items-center gap-0.5 justify-center text-amber-400 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-xs font-semibold text-slate-500 mt-1">
                    Based on {reviews.length} reviews
                  </div>
                </div>
                <div className="h-16 w-px bg-slate-300 hidden sm:block" />
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D]">
                    Trusted by Industrial Buyers
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 max-w-md">
                    Consistent 5-star feedback for clean wiring, genuine Emotron/INVT VFDs,
                    fast dispatch, and honest pricing.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F25C05] hover:bg-[#D94E00] text-white font-bold text-sm shadow-lg transition-colors shrink-0 cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" />
                Write a Review
              </button>
            </div>
          </Reveal>

          {/* Service Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['All', ...SERVICES.map((s) => s.title)].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#153683] text-white shadow'
                    : 'bg-[#F4F7FB] text-slate-700 hover:bg-[#EEF3FA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Reviews Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((r) => (
              <StaggerItem key={r.id}>
                <div className="h-full flex flex-col justify-between p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-all">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                        Verified Client
                      </span>
                    </div>
                    <Quote className="w-7 h-7 text-[#F25C05]/25 mb-2" />
                    <p className="text-sm text-slate-600 leading-relaxed">{r.comment}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-end justify-between gap-2">
                    <div>
                      <div className="font-display font-bold text-[#0B1F4D] text-sm">{r.name}</div>
                      <div className="text-xs text-slate-500">{r.company}</div>
                      <div className="text-[11px] font-semibold text-[#F25C05] mt-1">
                        {r.service}
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">{r.location}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Write Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#06122E]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#F25C05] hover:text-white inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {submitted ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                  <h3 className="font-display text-xl font-extrabold text-[#0B1F4D]">
                    Thank You for Your Review!
                  </h3>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <h3 className="font-display text-2xl font-extrabold text-[#0B1F4D]">
                    Share Your Experience
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-600 mr-1">Rating:</span>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, rating: num }))}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            num <= form.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#153683]"
                    />
                    <input
                      required
                      placeholder="Company Name *"
                      value={form.company}
                      onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#153683]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      placeholder="City / Area"
                      value={form.location}
                      onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#153683]"
                    />
                    <select
                      value={form.service}
                      onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#153683]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell others about your experience with Shyam Electricals..."
                    value={form.comment}
                    onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#153683] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#F25C05] hover:bg-[#D94E00] text-white font-bold text-sm cursor-pointer"
                  >
                    Submit Review
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBanner />
    </PageShell>
  );
}
