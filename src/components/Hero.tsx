import { ArrowRight, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#110e16]/10 bg-[#faf8fc] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="animate-fade-up lg:col-span-6">
          <h1 className="font-display text-[36px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#110e16] sm:text-[50px] lg:text-[60px]">
            The safe abode for students near <span className="text-[#581c87]">Christ Yeshwanthpur</span>
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-[1.65] text-[#463e52] sm:mt-5 sm:text-[17px]">
            Belle Vie Boys & Girls PG pairs separate, monitored residential wings with four daily home-style meals and air-conditioned rooms equipped with a fridge, microwave, kettle, and TV — steps from campus in HMT Layout.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#visit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#581c87] px-6 text-[14px] font-semibold text-[#ffffff] transition-colors duration-150 hover:bg-[#0d0b10] sm:w-auto"
            >
              Book a residence walkthrough
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={BELLEVIE_INFO.phoneHref}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-[#110e16]/20 bg-[#0d0b10] px-5 font-mono text-[14px] font-semibold text-[#ffffff] tabular-nums transition-colors duration-150 hover:bg-[#201a29] sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#c084fc]" strokeWidth={1.75} />
              {BELLEVIE_INFO.phoneDisplay}
            </a>
          </div>

          <div className="mt-6 flex items-start gap-2.5 text-[13px] font-medium leading-[1.5] text-[#6a6078] sm:mt-8">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6b21a8]" strokeWidth={1.75} />
            <span>{BELLEVIE_INFO.address}</span>
          </div>
        </div>

        <div className="animate-fade-up lg:col-span-6" style={{ animationDelay: '60ms' }}>
          <div className="relative overflow-hidden rounded-[16px] border border-[#110e16]/12 bg-[#0d0b10] shadow-[0_12px_32px_rgba(17,14,22,0.12)]">
            <img
              src="/images/hero-room.jpg"
              alt="Sunlit twin-sharing room at Belle Vie PG with oak study desks, mini fridge, microwave, and kettle"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
              loading="eager"
            />
            <div className="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 bg-[#0d0b10] px-4 py-1 text-white sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 sm:py-4">
              <div className="flex items-center justify-between py-2.5 sm:block sm:py-0 sm:pr-3">
                <p className="font-mono text-[12px] text-[#c5bdd0]">Daily dining</p>
                <p className="font-display text-[15px] font-bold text-[#ffffff] tabular-nums sm:mt-1 sm:text-[16px]">4 meals</p>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:block sm:px-3 sm:py-0">
                <p className="font-mono text-[12px] text-[#c5bdd0]">In-room setup</p>
                <p className="font-display text-[15px] font-bold text-[#ffffff] sm:mt-1 sm:text-[16px]">AC & appliances</p>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:block sm:py-0 sm:pl-3">
                <p className="font-mono text-[12px] text-[#c5bdd0]">Monitoring</p>
                <p className="inline-flex items-center gap-1.5 font-display text-[15px] font-bold text-[#c084fc] sm:mt-1 sm:text-[16px]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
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
