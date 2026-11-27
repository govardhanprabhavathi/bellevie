import { ArrowRight, Clock, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#1f1b16]/8 bg-[#faf7f2] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="animate-fade-up lg:col-span-6">
          <div className="inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[8px] border border-[#1f1b16]/10 bg-[#fdfbf7] px-3 py-1.5 text-[12px] text-[#5e554a]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1f1b16] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#b85335] text-[#b85335]" strokeWidth={1.5} />
              {BELLEVIE_INFO.rating} ({BELLEVIE_INFO.reviewCount} reviews)
            </span>
            <span className="hidden text-[#1f1b16]/20 sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#2e5244]">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
              {BELLEVIE_INFO.hours}
            </span>
            <span className="hidden text-[#1f1b16]/20 sm:inline">|</span>
            <span>{BELLEVIE_INFO.inclusivity}</span>
          </div>

          <h1 className="mt-5 font-serif text-[36px] leading-[1.06] tracking-[-0.025em] text-[#1f1b16] sm:mt-6 sm:text-[52px] lg:text-[64px]">
            Student living shaped around comfort and safety
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-[1.6] text-[#5e554a] sm:mt-5 sm:text-[17px]">
            Belle Vie Boys & Girls PG pairs separate, monitored residential wings with four daily home-style meals and air-conditioned rooms equipped with a fridge, microwave, kettle, and TV — steps from Christ University Yeshwanthpur.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#visit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#1f1b16] px-6 text-[14px] font-medium text-[#faf7f2] transition-colors duration-150 hover:bg-[#b85335] sm:w-auto"
            >
              Book a residence walkthrough
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={BELLEVIE_INFO.phoneHref}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-[#1f1b16]/15 bg-[#fdfbf7] px-5 font-mono text-[14px] font-medium text-[#1f1b16] tabular-nums transition-colors duration-150 hover:bg-[#efe9df] sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#5e554a]" strokeWidth={1.5} />
              {BELLEVIE_INFO.phoneDisplay}
            </a>
          </div>

          <div className="mt-6 flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#7b7266] sm:mt-8">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b85335]" strokeWidth={1.5} />
            <span>{BELLEVIE_INFO.address}</span>
          </div>
        </div>

        <div className="animate-fade-up lg:col-span-6" style={{ animationDelay: '60ms' }}>
          <div className="relative overflow-hidden rounded-[16px] border border-[#1f1b16]/10 bg-[#efe9df] shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
            <img
              src="/images/hero-room.jpg"
              alt="Sunlit twin-sharing room at Belle Vie PG with oak study desks, mini fridge, microwave, and kettle"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
              loading="eager"
            />
            <div className="grid grid-cols-1 divide-y divide-[#1f1b16]/8 border-t border-[#1f1b16]/10 bg-[#fdfbf7] px-4 py-1 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 sm:py-4">
              <div className="flex items-center justify-between py-2.5 sm:block sm:py-0 sm:pr-3">
                <p className="font-mono text-[12px] text-[#7b7266]">Daily dining</p>
                <p className="text-[14px] font-semibold text-[#1f1b16] tabular-nums sm:mt-1 sm:text-[15px]">4 meals</p>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:block sm:px-3 sm:py-0">
                <p className="font-mono text-[12px] text-[#7b7266]">In-room setup</p>
                <p className="text-[14px] font-semibold text-[#1f1b16] sm:mt-1 sm:text-[15px]">AC & appliances</p>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:block sm:py-0 sm:pl-3">
                <p className="font-mono text-[12px] text-[#7b7266]">Monitoring</p>
                <p className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2e5244] sm:mt-1 sm:text-[15px]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                  24/7 CCTV
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
