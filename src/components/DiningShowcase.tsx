import { Check, ExternalLink, Utensils } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MEAL_SCHEDULE } from '../data/bellevieData';

const INSTAGRAM_REEL_URL =
  'https://www.instagram.com/reel/C58VfMWMvR2/?avpt=MTA5cnVkbDY2Z3kxaw==';

export function DiningShowcase() {
  const [activeId, setActiveId] = useState(MEAL_SCHEDULE[0].id);
  const activeMeal = MEAL_SCHEDULE.find((slot) => slot.id === activeId) ?? MEAL_SCHEDULE[0];
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Ignore autoplay block if browser policy defers playback.
            });
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="dining"
      className="border-b border-white/10 bg-[#0d0b10] py-14 text-[#f8f6fb] sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#a855f7]/30 bg-[#2b1442] px-3 py-1.5 font-mono text-[12px] font-semibold text-[#d8b4fe]">
            <Utensils className="h-3.5 w-3.5" strokeWidth={1.75} />
            Four meals every day
          </div>
          <h2 className="mt-4 font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#ffffff] sm:text-[38px] lg:text-[42px]">
            Nutritious home-style dining built around student hours
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#c5bdd0]">
            Residents consistently highlight the dining hall for serving four balanced meals daily — including an afternoon snack service between lectures and evening study.
          </p>

          <div
            role="tablist"
            aria-label="Daily meal schedule"
            className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {MEAL_SCHEDULE.map((slot) => {
              const isSelected = slot.id === activeId;
              return (
                <button
                  key={slot.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(slot.id)}
                  className={`rounded-[8px] border px-3 py-2.5 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#a855f7] bg-[#581c87] text-[#ffffff]'
                      : 'border-white/12 bg-[#16121c] text-[#c5bdd0] hover:border-[#a855f7]/45 hover:text-[#ffffff]'
                  }`}
                >
                  <span className="block text-[13px] font-semibold">{slot.label}</span>
                  <span
                    className={`mt-0.5 block font-mono text-[11px] ${
                      isSelected ? 'text-[#e9d5ff]' : 'text-[#978ca6]'
                    }`}
                  >
                    {slot.window}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[12px] border border-white/12 bg-[#16121c] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-[18px] font-bold text-[#ffffff]">{activeMeal.label}</h3>
              <span className="font-mono text-[12px] font-medium text-[#d8b4fe]">{activeMeal.window}</span>
            </div>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#c5bdd0]">
              {activeMeal.description}
            </p>
            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {activeMeal.highlights.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-[13px] font-medium text-[#f8f6fb]">
                  <Check className="h-4 w-4 shrink-0 text-[#c084fc]" strokeWidth={2} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <a
            href={INSTAGRAM_REEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Watch Belle Vie cafeteria video on Instagram"
            className="group block overflow-hidden rounded-[16px] border border-white/12 bg-[#16121c] transition-colors duration-150 hover:border-[#a855f7]/60"
          >
            <video
              ref={videoRef}
              src="/videos/cafeteria.mp4"
              muted
              loop
              playsInline
              preload="metadata"
              className="block aspect-video w-full bg-[#0d0b10] object-cover"
            />
            <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#16121c] px-4 py-3 text-[13px] font-semibold text-[#ffffff] transition-colors duration-150 group-hover:bg-[#581c87] sm:px-5 sm:py-3.5">
              <span>Watch on Instagram (@belle_vie_abode)</span>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#d8b4fe]" strokeWidth={1.75} />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
