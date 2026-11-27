import { ArrowRight, Phone } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[#0d0b10] py-16 sm:py-24 lg:py-28"
    >
      <img
        src="/images/heroimage.jpeg"
        alt="Belle Vie reception lobby"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0d0b10]/70 via-[#0d0b10]/55 to-[#0d0b10]/85"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="animate-fade-up flex flex-col items-center">
          <h1 className="sr-only">Belle Vie — The safe abode for students</h1>

          <img
            src="/images/hero-title-logo.png"
            alt="Belle Vie — The safe abode for students"
            className="h-auto w-full max-w-[300px] object-contain drop-shadow-[0_6px_28px_rgba(13,11,16,0.85)] sm:max-w-[460px] lg:max-w-[580px]"
          />

          <div className="mt-12 flex w-full flex-col items-center justify-center gap-3.5 sm:mt-16 sm:w-auto sm:flex-row sm:gap-4 lg:mt-20">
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
