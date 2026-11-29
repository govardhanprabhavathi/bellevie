import {
  Dumbbell,
  Gamepad2,
  Refrigerator,
  ShieldCheck,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AMENITIES } from '../data/bellevieData';

const ICON_MAP = {
  meals: Utensils,
  appliances: Refrigerator,
  security: ShieldCheck,
  gym: Dumbbell,
  gaming: Gamepad2,
  housekeeping: Sparkles,
} as const;

const GALLERY_ITEMS = [
  {
    id: 'room',
    title: 'Furnished student rooms',
    caption: 'Study desks, wardrobes, and clean spacious layouts',
    src: '/images/bedroom.jpeg',
    alt: 'Real furnished student bedroom at Belle Vie PG with desks and storage cabinets',
  },
  {
    id: 'dining',
    title: 'Rooftop dining hall',
    caption: 'Four freshly prepared home-style meals every day',
    src: '/images/dinning.jpeg',
    alt: 'Open-air covered rooftop dining hall at Belle Vie PG with wooden benches and tables',
  },
  {
    id: 'gym',
    title: 'In-house fitness gym',
    caption: 'Treadmills, cardio bikes, weights, and full-wall mirrors',
    src: '/images/gym.jpeg',
    alt: 'In-house fitness gym at Belle Vie PG with treadmills and strength equipment',
  },
];

export function AmenitiesAndGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const activePhoto = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="amenities" className="border-b border-[#110e16]/10 bg-[#faf8fc] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] font-semibold text-[#6b21a8]">Amenities & shared spaces</p>
          <h2 className="mt-2 font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#110e16] sm:text-[38px] lg:text-[42px]">
            Built so daily errands stay inside one roof
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#463e52]">
            From daily housekeeping and laundry to fitness equipment and indoor games, Belle Vie removes everyday friction during semesters in Bengaluru.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((amenity) => {
            const Icon = ICON_MAP[amenity.id as keyof typeof ICON_MAP] ?? Sparkles;
            return (
              <div
                key={amenity.id}
                className="rounded-[14px] border border-[#110e16]/10 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0d0b10] text-[#c084fc]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-[6px] bg-[#f3eef8] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#581c87]">
                    {amenity.category}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[17px] font-bold text-[#110e16]">{amenity.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#463e52]">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>

        <div id="gallery" className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] font-semibold text-[#6b21a8]">Inside the residence</p>
              <h3 className="mt-1 font-display text-[26px] font-bold leading-[1.15] text-[#110e16] sm:text-[32px]">
                Spaces around Belle Vie
              </h3>
            </div>
            <p className="text-[13px] font-medium text-[#6a6078]">Select any space to inspect in detail</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#110e16]/12 bg-white text-left"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="block h-52 w-full shrink-0 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] sm:h-64 lg:h-72"
                  loading="lazy"
                />
                <div className="flex flex-1 items-center justify-between gap-4 border-t border-[#110e16]/10 bg-white px-5 py-3.5">
                  <div>
                    <p className="font-display text-[15px] font-bold text-[#110e16]">{item.title}</p>
                    <p className="mt-0.5 text-[12px] text-[#463e52]">{item.caption}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#581c87] group-hover:text-[#0d0b10]">
                    View
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0b10]/85 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-[16px] border border-white/15 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#110e16]/10 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                <p className="font-display text-[16px] font-bold text-[#110e16]">{activePhoto.title}</p>
                <p className="text-[12px] text-[#463e52]">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#110e16]/15 text-[#110e16] hover:bg-[#f3eef8]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[65dvh] w-full bg-[#0d0b10] object-contain sm:max-h-[75vh]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
