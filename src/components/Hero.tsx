import { ArrowRight, Phone } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[440px] items-center justify-center overflow-hidden border-b border-white/10 bg-[#0d0b10] py-20 sm:min-h-[540px] sm:py-28 lg:min-h-[620px] lg:py-36"
    >
      <img
        src="/images/heroimage.jpeg"
        alt="Belle Vie reception lobby"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0d0b10]/65 via-[#0d0b10]/55 to-[#0d0b10]/85"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="animate-fade-up">
          <h1 className="font-display text-[48px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#ffffff] sm:text-[68px] lg:text-[84px]">
            Belle Vie
          </h1>

          <p className="mt-3 font-display text-[15px] font-bold tracking-[0.04em] text-[#e9d5ff] sm:mt-4 sm:text-[18px]">
            The safe abode for students
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row">
            <a
              href="#visit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#581c87] px-6 text-[14px] font-semibold text-[#ffffff] shadow-[0_8px_24px_rgba(13,11,16,0.45)] transition-colors duration-150 hover:bg-[#6b21a8] sm:w-auto"
            >
              Book a residence walkthrough
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={BELLEVIE_INFO.phoneHref}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-[#0d0b10]/90 px-5 font-mono text-[14px] font-semibold text-[#ffffff] tabular-nums shadow-[0_8px_24px_rgba(13,11,16,0.45)] transition-colors duration-150 hover:bg-[#201a29] sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#c084fc]" strokeWidth={1.75} />
              {BELLEVIE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
