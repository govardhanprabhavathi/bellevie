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
    <section id="reviews" className="border-b border-[#1f1b16]/8 bg-[#f2ece1] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[#b85335]">
              <Star className="h-3.5 w-3.5 fill-[#b85335]" strokeWidth={1.5} />
              {BELLEVIE_INFO.rating} across {BELLEVIE_INFO.reviewCount} Google reviews
            </div>
            <h2 className="mt-2 font-serif text-[30px] leading-[1.12] tracking-[-0.02em] text-[#1f1b16] sm:text-[38px] lg:text-[42px]">
              Heard from parents and students living here
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter reviews by reviewer role"
            className="grid w-full grid-cols-3 rounded-[10px] border border-[#1f1b16]/10 bg-[#faf7f2] p-1 sm:inline-flex sm:w-fit"
          >
            {(['All', 'Parents', 'Students'] as ReviewFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => setFilter(tab)}
                className={`h-8 rounded-[8px] px-3 text-[13px] font-medium transition-colors duration-150 sm:px-3.5 ${
                  filter === tab
                    ? 'bg-[#1f1b16] text-[#faf7f2]'
                    : 'text-[#5e554a] hover:text-[#1f1b16]'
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
              className="flex flex-col justify-between rounded-[14px] border border-[#1f1b16]/10 bg-[#fdfbf7] p-6"
            >
              <p className="text-[14px] leading-[1.65] text-[#1f1b16]">"{review.quote}"</p>
              <div className="mt-6 flex items-center justify-between border-t border-[#1f1b16]/8 pt-4">
                <div>
                  <p className="text-[14px] font-semibold text-[#1f1b16]">{review.author}</p>
                  <p className="text-[12px] text-[#7b7266]">{review.timeframe}</p>
                </div>
                <span
                  className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] ${
                    review.role === 'Parent'
                      ? 'bg-[#2e5244]/10 text-[#2e5244]'
                      : 'bg-[#b85335]/10 text-[#b85335]'
                  }`}
                >
                  {review.role}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[14px] border border-[#1f1b16]/10 bg-[#fdfbf7] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#2e5244]" strokeWidth={1.5} />
            <div>
              <h3 className="text-[15px] font-semibold text-[#1f1b16]">
                Written admission terms & direct family communication
              </h3>
              <p className="mt-1 text-[13px] text-[#5e554a]">
                We encourage families to inspect rooms in person, review meal timings, and collect written deposit and notice terms during onboarding.
              </p>
            </div>
          </div>
          <a
            href={BELLEVIE_INFO.phoneHref}
            className="inline-flex w-full shrink-0 items-center justify-center rounded-[8px] border border-[#1f1b16]/15 bg-[#faf7f2] px-4 py-2 font-mono text-[13px] font-medium text-[#1f1b16] tabular-nums transition-colors duration-150 hover:bg-[#efe9df] sm:w-auto"
          >
            {BELLEVIE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
