import { ArrowUpRight, Check, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { IN_ROOM_APPLIANCES, ROOM_OPTIONS } from '../data/bellevieData';

interface ResidenceWingsProps {
  selectedWing: 'girls' | 'boys';
  onSelectWing: (wing: 'girls' | 'boys') => void;
  onSelectRoomForTour: (wing: 'girls' | 'boys', roomName: string) => void;
}

export function ResidenceWings({
  selectedWing,
  onSelectWing,
  onSelectRoomForTour,
}: ResidenceWingsProps) {
  const rooms = ROOM_OPTIONS[selectedWing];
  const videoWrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (selectedWing !== 'girls') return;
    const wrapper = videoWrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Browser policy may defer autoplay until interaction.
            });
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [selectedWing]);

  return (
    <section id="residences" className="border-b border-[#110e16]/10 bg-[#ffffff] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold text-[#6b21a8]">Residences & room formats</p>
            <h2 className="mt-2 font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#110e16] sm:text-[38px] lg:text-[42px]">
              Separate towers for girls and boys, furnished like a private apartment
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#463e52]">
              Choose your residential tower to inspect available room configurations. Every option includes daily housekeeping, laundry, four meals, and in-room kitchenette essentials.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select residence tower"
            className="grid w-full shrink-0 grid-cols-2 rounded-[10px] border border-[#110e16]/12 bg-[#f3eef8] p-1 sm:inline-flex sm:w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedWing === 'girls'}
              onClick={() => onSelectWing('girls')}
              className={`h-9 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-semibold transition-colors duration-150 sm:px-4 ${
                selectedWing === 'girls'
                  ? 'bg-[#581c87] text-[#ffffff]'
                  : 'text-[#463e52] hover:text-[#110e16]'
              }`}
            >
              Girls PG tower
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedWing === 'boys'}
              onClick={() => onSelectWing('boys')}
              className={`h-9 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-semibold transition-colors duration-150 sm:px-4 ${
                selectedWing === 'boys'
                  ? 'bg-[#0d0b10] text-[#ffffff]'
                  : 'text-[#463e52] hover:text-[#110e16]'
              }`}
            >
              Boys PG tower
            </button>
          </div>
        </div>

        {selectedWing === 'girls' && (
          <div
            ref={videoWrapperRef}
            className="mt-8 overflow-hidden rounded-[16px] border border-[#110e16]/12 bg-[#0d0b10] text-[#ffffff]"
          >
            <div className="grid items-center gap-6 p-5 sm:p-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#a855f7]/35 bg-[#2b1442] px-3 py-1 font-mono text-[12px] font-semibold text-[#e9d5ff]">
                  <Play className="h-3.5 w-3.5 fill-[#c084fc] text-[#c084fc]" strokeWidth={1.75} />
                  Girls PG Tower · Walkthrough
                </div>
                <h3 className="mt-4 font-display text-[24px] font-bold leading-[1.15] text-[#ffffff] sm:text-[30px]">
                  Inside the Girls PG Tower
                </h3>
                <p className="mt-2.5 max-w-xl text-[14px] leading-[1.6] text-[#c5bdd0] sm:text-[15px]">
                  Take a look inside our dedicated Girls Tower — spacious sunlit & ventilated large windows, secured corridors, in-room appliances, and everyday student comfort right beside Christ University, HMT Layout.
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onSelectRoomForTour('girls', 'Twin Sharing Residence')}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] bg-[#581c87] px-4 text-[13px] font-semibold text-[#ffffff] transition-colors duration-150 hover:bg-[#6b21a8]"
                  >
                    Book a Girls Tower tour
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="mx-auto max-w-[260px] overflow-hidden rounded-[14px] border border-white/15 bg-[#16121c] sm:max-w-[280px]">
                  <video
                    ref={videoRef}
                    src="/videos/ladies-wing.mp4"
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    className="block aspect-[9/16] w-full bg-[#0d0b10] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {rooms.map((room) => (
            <article
              key={room.id}
              className="flex flex-col overflow-hidden rounded-[14px] border border-[#110e16]/12 bg-[#faf8fc] transition-colors duration-150 hover:border-[#581c87]/40"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#f3eef8]">
                <img
                  src={room.image}
                  alt={room.imageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-[19px] font-bold text-[#110e16]">{room.name}</h3>
                  <span className="shrink-0 whitespace-nowrap rounded-[6px] bg-[#0d0b10] px-2.5 py-1 font-mono text-[12px] font-medium text-[#ffffff]">
                    {room.occupancy}
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#463e52]">{room.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-[#110e16]/10 pt-4">
                  {room.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] font-medium text-[#110e16]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6b21a8]" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectRoomForTour(selectedWing, room.name)}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[#110e16]/15 bg-[#0d0b10] px-4 text-[13px] font-semibold text-[#ffffff] transition-colors duration-150 hover:bg-[#581c87]"
                  >
                    Enquire availability & tariff
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-[14px] border border-[#581c87]/15 bg-[#f3eef8] p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-[16px] font-bold text-[#110e16]">
                With 30 plus amenities
              </h3>
              <p className="mt-1 text-[13px] text-[#463e52]">
                Equipped for independent student routines without extra appliance purchases
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 min-[380px]:grid-cols-2 sm:grid-cols-4">
              {IN_ROOM_APPLIANCES.map((appliance) => (
                <div key={appliance} className="flex items-center gap-2 text-[13px] font-medium text-[#110e16]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6b21a8]" />
                  <span>{appliance}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
