import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

const HIGHLIGHTS = [
  { label: 'Google Maps rating', value: '4.5 / 5', meta: '177 verified reviews' },
  { label: 'Daily meal service', value: '4 meals', meta: 'Breakfast to dinner' },
  { label: 'Campus proximity', value: 'Walking', meta: 'Near Christ Yeshwanthpur' },
  { label: 'Front desk & entry', value: '24 hours', meta: 'Monitored all week' },
];

export function LocationBand() {
  return (
    <section id="location" className="border-b border-[#1f1b16]/8 bg-[#f2ece1] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono text-[12px] text-[#b85335]">HMT Layout · Nagasandra</p>
            <h2 className="mt-2 font-serif text-[30px] leading-[1.14] tracking-[-0.02em] text-[#1f1b16] sm:text-[38px]">
              Steps from Christ University Yeshwanthpur Campus
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#5e554a]">
              Situated directly above Vishal Mega Mart on 2nd Main Road, residents enjoy immediate access to groceries, public transit across Nagasandra, and a quick walk to lectures without peak-hour Bangalore traffic.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={BELLEVIE_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#1f1b16] px-4 text-[13px] font-medium text-[#faf7f2] transition-colors duration-150 hover:bg-[#b85335] sm:w-auto"
              >
                <Navigation className="h-4 w-4" strokeWidth={1.5} />
                Open in Google Maps
              </a>
              <a
                href={BELLEVIE_INFO.operatorSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[#1f1b16]/15 bg-[#fdfbf7] px-4 text-[13px] font-medium text-[#1f1b16] transition-colors duration-150 hover:bg-[#faf7f2] sm:w-auto"
              >
                {BELLEVIE_INFO.operatorLabel}
                <ExternalLink className="h-3.5 w-3.5 text-[#5e554a]" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[12px] border border-[#1f1b16]/10 bg-[#fdfbf7] p-4 sm:p-5"
                >
                  <p className="text-[13px] text-[#5e554a]">{item.label}</p>
                  <p className="mt-2 font-serif text-[26px] leading-none text-[#1f1b16] tabular-nums sm:text-[32px]">
                    {item.value}
                  </p>
                  <p className="mt-2 font-mono text-[12px] text-[#7b7266]">{item.meta}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-[10px] border border-[#1f1b16]/8 bg-[#fdfbf7]/80 px-4 py-3 text-[13px] text-[#5e554a]">
              <MapPin className="h-4 w-4 shrink-0 text-[#b85335]" strokeWidth={1.5} />
              <span className="font-mono text-[12px] text-[#1f1b16]">{BELLEVIE_INFO.plusCode}</span>
              <span className="hidden text-[#1f1b16]/25 sm:inline">·</span>
              <span>Above Vishal Mega Mart, 2nd Main Road</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
