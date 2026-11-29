import { Coffee, HeartPulse, ShoppingBag } from 'lucide-react';

const NEIGHBORHOOD_GROUPS = [
  {
    id: 'cafeterias',
    title: 'Cafeterias & Hangouts',
    subtitle: 'Popular spots nearby for coffee, desserts & quick bites',
    icon: Coffee,
    places: ['KFC', 'Frozen Bottle', 'Polar Bear', 'Agrahara Cafe'],
  },
  {
    id: 'supermarkets',
    title: 'Nearest Supermarkets',
    subtitle: 'Everyday groceries, essentials & household shopping',
    icon: ShoppingBag,
    places: ['Vishal Mart', 'Olive Mart'],
  },
  {
    id: 'pharmacies',
    title: 'Pharmacies & Care',
    subtitle: 'Trusted medical stores steps from the residence',
    icon: HeartPulse,
    places: ['Apollo Pharmacy', 'MediPlus'],
  },
] as const;

export function NearestChillSpots() {
  return (
    <section id="chill-spots" className="border-b border-[#110e16]/10 bg-[#ffffff] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] font-semibold text-[#6b21a8]">Around HMT Layout</p>
          <h2 className="mt-2 font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#110e16] sm:text-[38px] lg:text-[42px]">
            Nearest Chill Spots
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#463e52]">
            Cafeterias, supermarkets, and pharmacies right around Belle Vie so snacks, groceries, and essentials stay effortless between classes.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-3">
          {NEIGHBORHOOD_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-[14px] border border-[#110e16]/12 bg-[#faf8fc] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#0d0b10] text-[#c084fc]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-[#110e16]">{group.title}</h3>
                    <p className="text-[12px] text-[#6a6078]">{group.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-[#110e16]/10 pt-4">
                  {group.places.map((place) => (
                    <li
                      key={place}
                      className="flex items-center justify-between rounded-[8px] border border-[#110e16]/8 bg-white px-3.5 py-2.5 text-[14px] font-semibold text-[#110e16]"
                    >
                      <span>{place}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6b21a8]" />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
