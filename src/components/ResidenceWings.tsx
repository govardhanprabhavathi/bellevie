import { ArrowUpRight, Check } from 'lucide-react';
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

  return (
    <section id="residences" className="border-b border-[#1f1b16]/8 bg-[#fdfbf7] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] text-[#b85335]">Residences & room formats</p>
            <h2 className="mt-2 font-serif text-[30px] leading-[1.12] tracking-[-0.02em] text-[#1f1b16] sm:text-[38px] lg:text-[42px]">
              Separate wings for girls and boys, furnished like a private apartment
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#5e554a]">
              Choose your residential wing to inspect available room configurations. Every option includes daily housekeeping, laundry, four meals, and in-room kitchenette essentials.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select residence wing"
            className="grid w-full shrink-0 grid-cols-2 rounded-[10px] border border-[#1f1b16]/10 bg-[#f2ece1] p-1 sm:inline-flex sm:w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedWing === 'girls'}
              onClick={() => onSelectWing('girls')}
              className={`h-9 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-medium transition-colors duration-150 sm:px-4 ${
                selectedWing === 'girls'
                  ? 'bg-[#1f1b16] text-[#faf7f2]'
                  : 'text-[#5e554a] hover:text-[#1f1b16]'
              }`}
            >
              Girls PG wing
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedWing === 'boys'}
              onClick={() => onSelectWing('boys')}
              className={`h-9 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-medium transition-colors duration-150 sm:px-4 ${
                selectedWing === 'boys'
                  ? 'bg-[#1f1b16] text-[#faf7f2]'
                  : 'text-[#5e554a] hover:text-[#1f1b16]'
              }`}
            >
              Boys PG wing
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {rooms.map((room) => (
            <article
              key={room.id}
              className="flex flex-col overflow-hidden rounded-[14px] border border-[#1f1b16]/10 bg-[#faf7f2] transition-colors duration-150 hover:border-[#1f1b16]/25"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#efe9df]">
                <img
                  src={room.image}
                  alt={room.imageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[18px] font-semibold text-[#1f1b16]">{room.name}</h3>
                  <span className="shrink-0 whitespace-nowrap rounded-[6px] bg-[#efe9df] px-2.5 py-1 font-mono text-[12px] text-[#5e554a]">
                    {room.occupancy}
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#5e554a]">{room.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-[#1f1b16]/8 pt-4">
                  {room.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#1f1b16]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2e5244]" strokeWidth={1.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectRoomForTour(selectedWing, room.name)}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[#1f1b16]/15 bg-[#fdfbf7] px-4 text-[13px] font-medium text-[#1f1b16] transition-colors duration-150 hover:bg-[#1f1b16] hover:text-[#faf7f2]"
                  >
                    Enquire availability & tariff
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-[14px] border border-[#1f1b16]/10 bg-[#f2ece1] p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-[15px] font-semibold text-[#1f1b16]">
                Included across furnished rooms
              </h3>
              <p className="mt-1 text-[13px] text-[#5e554a]">
                Equipped for independent student routines without extra appliance purchases
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 min-[380px]:grid-cols-2 sm:grid-cols-4">
              {IN_ROOM_APPLIANCES.map((appliance) => (
                <div key={appliance} className="flex items-center gap-2 text-[13px] text-[#1f1b16]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#b85335]" />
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
