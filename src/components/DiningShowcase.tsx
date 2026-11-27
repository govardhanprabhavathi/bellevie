import { Check, Utensils } from 'lucide-react';
import { useState } from 'react';
import { MEAL_SCHEDULE } from '../data/bellevieData';

export function DiningShowcase() {
  const [activeId, setActiveId] = useState(MEAL_SCHEDULE[0].id);
  const activeMeal = MEAL_SCHEDULE.find((slot) => slot.id === activeId) ?? MEAL_SCHEDULE[0];

  return (
    <section id="dining" className="border-b border-[#efe9de]/10 bg-[#1c1917] py-14 text-[#efe9de] sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#efe9de]/12 bg-[#26221f] px-3 py-1.5 font-mono text-[12px] text-[#e8a38d]">
            <Utensils className="h-3.5 w-3.5" strokeWidth={1.5} />
            Four meals every day
          </div>
          <h2 className="mt-4 font-serif text-[30px] leading-[1.12] tracking-[-0.02em] text-[#efe9de] sm:text-[38px] lg:text-[42px]">
            Nutritious home-style dining built around student hours
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#aaa398]">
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
                      ? 'border-[#b85335] bg-[#2a2420] text-[#efe9de]'
                      : 'border-[#efe9de]/10 bg-[#231f1c] text-[#aaa398] hover:border-[#efe9de]/25 hover:text-[#efe9de]'
                  }`}
                >
                  <span className="block text-[13px] font-medium">{slot.label}</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-[#8a847a]">
                    {slot.window}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[12px] border border-[#efe9de]/10 bg-[#231f1c] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[17px] font-semibold text-[#efe9de]">{activeMeal.label}</h3>
              <span className="font-mono text-[12px] text-[#e8a38d]">{activeMeal.window}</span>
            </div>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#aaa398]">
              {activeMeal.description}
            </p>
            <ul className="mt-4 space-y-2 border-t border-[#efe9de]/8 pt-4">
              {activeMeal.highlights.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-[13px] text-[#efe9de]">
                  <Check className="h-4 w-4 shrink-0 text-[#4cc38a]" strokeWidth={1.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="overflow-hidden rounded-[16px] border border-[#efe9de]/12 bg-[#26221f]">
            <img
              src="/images/dining-hall.jpg"
              alt="Clean sunlit common dining hall at Belle Vie PG with oak tables and home-style meal service"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#efe9de]/10 px-4 py-3 text-[13px] text-[#aaa398] sm:px-5 sm:py-3.5">
              <span>In-house dining hall & canteen</span>
              <span className="font-mono text-[12px] text-[#efe9de]">4 daily services</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
