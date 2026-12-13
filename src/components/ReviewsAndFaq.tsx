import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';
import { REVIEWS, FAQS } from '../data/diveData';

type ReviewFilter =
  | 'All Divers'
  | 'First-Time Divers'
  | 'Certified & Underwater Photographers';

const REVIEW_FILTERS: ReviewFilter[] = [
  'All Divers',
  'First-Time Divers',
  'Certified & Underwater Photographers',
];

export const ReviewsAndFaq: React.FC = () => {
  const [filter, setFilter] = useState<ReviewFilter>('All Divers');
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const filteredReviews =
    filter === 'All Divers'
      ? REVIEWS
      : REVIEWS.filter((r) => r.category === filter);

  const safeIndex = activeIndex % filteredReviews.length;
  const activeReview = filteredReviews[safeIndex];

  const handleFilterChange = (next: ReviewFilter) => {
    setFilter(next);
    setActiveIndex(0);
  };

  return (
    <>
      {/* Section 8: Social Proof & Verified Diver Reviews */}
      <section className="relative py-24 sm:py-32 bg-[#061E38] border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-3">
                Guest Field Notes
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8F9FA]"
                style={{ textWrap: 'balance' }}
              >
                Verified Diver Reviews
              </h2>
            </div>

            {/* Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter diver reviews"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.05] border border-white/15"
            >
              {REVIEW_FILTERS.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleFilterChange(item)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] ${
                      isActive
                        ? 'bg-[#F8F9FA] text-[#020C1B]'
                        : 'text-[#F8F9FA]/75 hover:text-[#F8F9FA] hover:bg-white/[0.06]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Carousel + Adjacent Review List */}
          <div className="rounded-3xl glass-surface p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/15">
              <div className="flex items-center gap-1.5" aria-label={`${activeReview.rating} out of 5 stars`}>
                {Array.from({ length: activeReview.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#F4A261] text-[#F4A261]"
                  />
                ))}
                <span className="ml-2 text-xs font-medium text-[#F8F9FA]/75">
                  {activeReview.platform}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#F8F9FA]/55 tabular-nums mr-2">
                  0{safeIndex + 1} / 0{filteredReviews.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + filteredReviews.length) %
                        filteredReviews.length
                    )
                  }
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % filteredReviews.length)
                  }
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <blockquote className="py-8 text-lg sm:text-xl lg:text-2xl font-light text-[#F8F9FA] leading-relaxed">
              “{activeReview.quote}”
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div>
                <p className="font-display text-base font-semibold text-[#F8F9FA]">
                  {activeReview.author}
                </p>
                <p className="text-xs text-[#F8F9FA]/65 mt-0.5">
                  {activeReview.origin} · {activeReview.certLevel}
                </p>
              </div>
              <p className="text-xs font-medium text-[#009999]">
                Expedition: {activeReview.tripTaken}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Essential Diver FAQs */}
      <section className="relative py-24 sm:py-32 bg-gradient-to-b from-[#061E38] to-[#020C1B] border-t border-white/10">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-12">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-3">
              Pre-Dive Logistics
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8F9FA]"
              style={{ textWrap: 'balance' }}
            >
              Essential Diver Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl glass-surface-subtle overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#F8F9FA]">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#009999] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#F8F9FA]/80 leading-relaxed border-t border-white/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
