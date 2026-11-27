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
    title: 'Furnished twin room',
    caption: 'Oak study desks, TV, fridge, microwave & electric kettle',
    src: '/images/hero-room.jpg',
    alt: 'Furnished twin bedroom with study desks and kitchenette',
  },
  {
    id: 'dining',
    title: 'Common dining hall',
    caption: 'Four freshly prepared home-style meals every day',
    src: '/images/dining-hall.jpg',
    alt: 'Bright student dining hall with oak tables and self-serve counter',
  },
  {
    id: 'gym',
    title: 'Fitness gym & gaming lounge',
    caption: 'In-house workout zone and indoor games room',
    src: '/images/gym-lounge.jpg',
    alt: 'Residential gym equipment and indoor gaming lounge',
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
    <section id="amenities" className="border-b border-[#1f1b16]/8 bg-[#faf7f2] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] text-[#b85335]">Amenities & shared spaces</p>
          <h2 className="mt-2 font-serif text-[30px] leading-[1.12] tracking-[-0.02em] text-[#1f1b16] sm:text-[38px] lg:text-[42px]">
            Built so daily errands stay inside one roof
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#5e554a]">
            From daily housekeeping and laundry to fitness equipment and indoor games, Belle Vie removes everyday friction during semesters in Bengaluru.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((amenity) => {
            const Icon = ICON_MAP[amenity.id as keyof typeof ICON_MAP] ?? Sparkles;
            return (
              <div
                key={amenity.id}
                className="rounded-[14px] border border-[#1f1b16]/10 bg-[#fdfbf7] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#1f1b16]/10 bg-[#f2ece1] text-[#1f1b16]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                  <span className="font-mono text-[11px] text-[#7b7266]">{amenity.category}</span>
                </div>
                <h3 className="mt-5 text-[16px] font-semibold text-[#1f1b16]">{amenity.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5e554a]">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>

        <div id="gallery" className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] text-[#b85335]">Inside the residence</p>
              <h3 className="mt-1 font-serif text-[28px] leading-[1.15] text-[#1f1b16] sm:text-[32px]">
                Spaces around Belle Vie
              </h3>
            </div>
            <p className="text-[13px] text-[#7b7266]">Select any space to inspect in detail</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, idx) => {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative overflow-hidden rounded-[14px] border border-[#1f1b16]/10 bg-[#efe9df] text-left"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-52 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] sm:h-64 lg:h-72"
                    loading="lazy"
                  />
                  <div className="flex items-center justify-between gap-4 border-t border-[#1f1b16]/10 bg-[#fdfbf7] px-5 py-3.5">
                    <div>
                      <p className="text-[14px] font-semibold text-[#1f1b16]">{item.title}</p>
                      <p className="mt-0.5 text-[12px] text-[#5e554a]">{item.caption}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#7b7266] group-hover:text-[#b85335]">
                      View
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1917]/80 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-[16px] border border-[#efe9de]/15 bg-[#fdfbf7]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#1f1b16]/10 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[#1f1b16]">{activePhoto.title}</p>
                <p className="text-[12px] text-[#5e554a]">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#1f1b16]/12 text-[#1f1b16] hover:bg-[#efe9df]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[65dvh] w-full object-cover sm:max-h-[75vh]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
