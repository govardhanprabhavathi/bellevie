import { Shield, Star } from 'lucide-react';
import { useState } from 'react';
import { BELLEVIE_INFO, REVIEWS } from '../data/bellevieData';

type ReviewFilter = 'All' | 'Parents' | 'Students';

export function ReviewsSection() {
  const [filter, setFilter] = useState<ReviewFilter>('All');

  const visibleReviews = REVIEWS.filter((review) => {
    if (filter === 'Parents') return review.role === 'Parent';
    if (filter === 'Students') return review.role === 'Student';
    return true;
  });

  return (
    <section id="reviews" className="border-b border-[#110e16]/10 bg-[#f3eef8] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold text-[#6b21a8]">
              <Star className="h-3.5 w-3.5 fill-[#6b21a8]" strokeWidth={1.75} />
              {BELLEVIE_INFO.rating} across {BELLEVIE_INFO.reviewCount} Google reviews
            </div>
            <h2 className="mt-2 font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#110e16] sm:text-[38px] lg:text-[42px]">
              Heard from parents and students living here
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter reviews by reviewer role"
            className="grid w-full shrink-0 grid-cols-3 rounded-[10px] border border-[#110e16]/12 bg-white p-1 sm:inline-flex sm:w-fit"
          >
            {(['All', 'Parents', 'Students'] as ReviewFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => setFilter(tab)}
                className={`h-8 rounded-[8px] px-3 text-[13px] font-semibold transition-colors duration-150 sm:px-3.5 ${
                  filter === tab
                    ? 'bg-[#581c87] text-[#ffffff]'
                    : 'text-[#463e52] hover:text-[#110e16]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[14px] border border-[#110e16]/10 bg-white p-6"
            >
              <p className="text-[14px] leading-[1.65] text-[#110e16]">"{review.quote}"</p>
              <div className="mt-6 flex items-center justify-between border-t border-[#110e16]/10 pt-4">
                <div>
                  <p className="font-display text-[15px] font-bold text-[#110e16]">{review.author}</p>
                  <p className="text-[12px] text-[#6a6078]">{review.timeframe}</p>
                </div>
                <span
                  className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] font-semibold ${
                    review.role === 'Parent'
                      ? 'bg-[#0d0b10] text-[#ffffff]'
                      : 'bg-[#f3eef8] text-[#581c87]'
                  }`}
                >
                  {review.role}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[14px] border border-[#110e16]/12 bg-[#0d0b10] p-5 text-white sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#c084fc]" strokeWidth={1.75} />
            <div>
              <h3 className="font-display text-[16px] font-bold text-[#ffffff]">
                Written admission terms & direct family communication
              </h3>
              <p className="mt-1 text-[13px] text-[#c5bdd0]">
                We encourage families to inspect rooms in person, review meal timings, and collect written deposit and notice terms during onboarding.
              </p>
            </div>
          </div>
          <a
            href={BELLEVIE_INFO.phoneHref}
            className="inline-flex w-full shrink-0 items-center justify-center rounded-[8px] bg-[#581c87] px-4 py-2.5 font-mono text-[13px] font-semibold text-[#ffffff] tabular-nums transition-colors duration-150 hover:bg-[#6b21a8] sm:w-auto"
          >
            {BELLEVIE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
