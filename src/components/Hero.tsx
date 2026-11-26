import { ArrowRight, Clock, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#1f1b16]/8 bg-[#faf7f2] pt-12 pb-16 lg:pt-20 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="animate-fade-up lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[8px] border border-[#1f1b16]/10 bg-[#fdfbf7] px-3 py-1.5 text-[12px] text-[#5e554a]">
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

          <h1 className="mt-6 font-serif text-[44px] leading-[1.03] tracking-[-0.025em] text-[#1f1b16] sm:text-[56px] lg:text-[64px]">
            Student living shaped around comfort and safety
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-[1.6] text-[#5e554a]">
            Belle Vie Boys & Girls PG pairs separate, monitored residential wings with four daily home-style meals and air-conditioned rooms equipped with a fridge, microwave, kettle, and TV — steps from Christ University Yeshwanthpur.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#visit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#1f1b16] px-6 text-[14px] font-medium text-[#faf7f2] transition-colors duration-150 hover:bg-[#b85335]"
            >
              Book a residence walkthrough
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={BELLEVIE_INFO.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-[#1f1b16]/15 bg-[#fdfbf7] px-5 font-mono text-[14px] font-medium text-[#1f1b16] tabular-nums transition-colors duration-150 hover:bg-[#efe9df]"
            >
              <Phone className="h-4 w-4 text-[#5e554a]" strokeWidth={1.5} />
              {BELLEVIE_INFO.phoneDisplay}
            </a>
          </div>

          <div className="mt-8 flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#7b7266]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b85335]" strokeWidth={1.5} />
            <span>{BELLEVIE_INFO.address}</span>
          </div>
        </div>

        <div className="animate-fade-up lg:col-span-6" style={{ animationDelay: '60ms' }}>
          <div className="relative overflow-hidden rounded-[16px] border border-[#1f1b16]/10 bg-[#efe9df] shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
            <img
              src="/images/hero-room.jpg"
              alt="Sunlit twin-sharing room at Belle Vie PG with oak study desks, mini fridge, microwave, and kettle"
              className="aspect-[16/11] w-full object-cover"
              loading="eager"
            />
            <div className="grid grid-cols-3 divide-x divide-[#1f1b16]/8 border-t border-[#1f1b16]/10 bg-[#fdfbf7] px-4 py-4 sm:px-6">
              <div className="pr-3">
                <p className="font-mono text-[12px] text-[#7b7266]">Daily dining</p>
                <p className="mt-1 text-[15px] font-semibold text-[#1f1b16] tabular-nums">4 meals</p>
              </div>
              <div className="px-3">
                <p className="font-mono text-[12px] text-[#7b7266]">In-room setup</p>
                <p className="mt-1 text-[15px] font-semibold text-[#1f1b16]">AC & appliances</p>
              </div>
              <div className="pl-3">
                <p className="font-mono text-[12px] text-[#7b7266]">Monitoring</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2e5244]">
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
