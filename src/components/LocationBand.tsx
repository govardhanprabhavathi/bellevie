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
    <section id="location" className="border-b border-[#110e16]/10 bg-[#f3eef8] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono text-[12px] font-semibold text-[#6b21a8]">HMT Layout · Nagasandra</p>
            <h2 className="mt-2 font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#110e16] sm:text-[38px]">
              Steps from Christ University Yeshwanthpur Campus
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#463e52]">
              Situated directly beside Vishal Mega Mart on 2nd Main Road, residents enjoy immediate access to groceries, public transit across Nagasandra, and a quick walk to lectures without peak-hour Bangalore traffic.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={BELLEVIE_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#581c87] px-4 text-[13px] font-semibold text-[#ffffff] transition-colors duration-150 hover:bg-[#0d0b10] sm:w-auto"
              >
                <Navigation className="h-4 w-4" strokeWidth={1.75} />
                Open in Google Maps
              </a>
              <a
                href={BELLEVIE_INFO.operatorSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[#110e16]/15 bg-white px-4 text-[13px] font-semibold text-[#110e16] transition-colors duration-150 hover:bg-[#0d0b10] hover:text-white sm:w-auto"
              >
                {BELLEVIE_INFO.operatorLabel}
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[12px] border border-[#110e16]/10 bg-white p-4 sm:p-5"
                >
                  <p className="text-[13px] font-medium text-[#463e52]">{item.label}</p>
                  <p className="mt-2 font-display text-[26px] font-extrabold leading-none text-[#110e16] tabular-nums sm:text-[32px]">
                    {item.value}
                  </p>
                  <p className="mt-2 font-mono text-[12px] font-medium text-[#6b21a8]">{item.meta}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-[10px] border border-[#110e16]/10 bg-[#0d0b10] px-4 py-3 text-[13px] text-[#c5bdd0]">
              <MapPin className="h-4 w-4 shrink-0 text-[#c084fc]" strokeWidth={1.75} />
              <span className="font-mono text-[12px] font-semibold text-[#ffffff]">{BELLEVIE_INFO.plusCode}</span>
              <span className="hidden text-white/25 sm:inline">·</span>
              <span>Beside Vishal Mega Mart, 2nd Main Road</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
