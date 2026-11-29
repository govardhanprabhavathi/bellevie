import { Coffee, HeartPulse, MapPin, ShoppingBag } from 'lucide-react';

const CAFETERIA_LOGOS = [
  { id: 'f1', name: 'KFC', src: '/images/f1.png', pad: true },
  { id: 'f2', name: 'Frozen Bottle', src: '/images/f2.png', pad: true },
  { id: 'f4', name: 'Polar Bear', src: '/images/f4.png', pad: false },
  { id: 'f3', name: 'Agrahara Cafe', src: '/images/f3.png', pad: false },
] as const;

const NEIGHBORHOOD_GROUPS = [
  {
    id: 'cafeterias',
    title: 'Cafeterias & Hangouts',
    distance: 'Within 100m',
    icon: Coffee,
    spanMobile: 'col-span-2 md:col-span-1',
    listLayout: 'grid grid-cols-2 gap-2',
    places: ['KFC', 'Frozen Bottle', 'Polar Bear', 'Agrahara Cafe'],
  },
  {
    id: 'supermarkets',
    title: 'Supermarkets',
    distance: 'Near PG · 100m',
    icon: ShoppingBag,
    spanMobile: 'col-span-1',
    listLayout: 'grid grid-cols-1 gap-2',
    places: ['Vishal Mart', 'Olive Mart'],
  },
  {
    id: 'pharmacies',
    title: 'Pharmacies',
    distance: 'Within 100m',
    icon: HeartPulse,
    spanMobile: 'col-span-1',
    listLayout: 'grid grid-cols-1 gap-2',
    places: ['Apollo Pharmacy', 'MediPlus'],
  },
] as const;

export function NearestChillSpots() {
  return (
    <section
      id="chill-spots"
      className="border-b border-white/10 bg-[#0d0b10] py-10 text-[#f8f6fb] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold text-[#c084fc]">
              Around HMT Layout · Within 100m
            </p>
            <h2 className="mt-1.5 font-display text-[28px] font-bold leading-[1.12] tracking-[-0.02em] text-[#ffffff] sm:text-[36px] lg:text-[42px]">
              Nearest Chill Spots
            </h2>
            <p className="mt-2 text-[14px] leading-[1.55] text-[#c5bdd0] sm:text-[15px]">
              All located within 100 meters of Belle Vie PG — quick walks for coffee, late-night snacks, groceries, and pharmacy essentials.
            </p>
          </div>

          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-[8px] border border-[#a855f7]/35 bg-[#2b1442] px-3 py-1.5 font-mono text-[12px] font-semibold text-[#e9d5ff]">
            <MapPin className="h-3.5 w-3.5 text-[#c084fc]" strokeWidth={1.75} />
            <span>100m / right near the PG</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3 md:gap-5">
          {NEIGHBORHOOD_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.id}
                className={`flex flex-col rounded-[14px] border border-white/12 bg-[#16121c] p-3.5 sm:p-5 ${group.spanMobile}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#581c87] text-[#ffffff] sm:h-9 sm:w-9">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[14px] font-bold text-[#ffffff] sm:text-[16px]">
                        {group.title}
                      </h3>
                      <p className="font-mono text-[11px] text-[#c084fc]">{group.distance}</p>
                    </div>
                  </div>
                </div>

                <ul className={`mt-3.5 border-t border-white/10 pt-3 ${group.listLayout}`}>
                  {group.places.map((place) => (
                    <li
                      key={place}
                      className="flex items-center justify-between gap-1.5 rounded-[8px] border border-white/10 bg-[#201a29] px-2.5 py-2 text-[12px] font-semibold text-[#ffffff] sm:px-3 sm:text-[13px]"
                    >
                      <span className="truncate">{place}</span>
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c084fc]" />
                    </li>
                  ))}
                </ul>

                {group.id === 'cafeterias' && (
                  <div className="mt-3 grid grid-cols-4 gap-2 border-t border-white/10 pt-3">
                    {CAFETERIA_LOGOS.map((logo) => (
                      <div
                        key={logo.id}
                        title={logo.name}
                        className={`flex aspect-square items-center justify-center overflow-hidden rounded-[10px] bg-white ${
                          logo.pad ? 'p-1.5' : ''
                        }`}
                      >
                        <img
                          src={logo.src}
                          alt={`${logo.name} logo`}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
