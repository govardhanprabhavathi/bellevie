import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

export function Footer() {
  return (
    <footer className="bg-[#1c1917] text-[#efe9de]">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pb-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#b85335] text-[#faf7f2]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 20V9l8-5 8 5v11" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-[17px] font-semibold text-[#efe9de]">{BELLEVIE_INFO.fullName}</p>
                <p className="text-[12px] text-[#aaa398]">{BELLEVIE_INFO.inclusivity}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.6] text-[#aaa398]">
              Monitored student living near Christ University Yeshwanthpur Campus with four daily home-style meals, in-room appliances, gym, and gaming zone.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BELLEVIE_INFO.operatorSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#efe9de]/12 bg-[#26221f] px-3 py-1.5 text-[12px] text-[#efe9de] transition-colors duration-150 hover:border-[#efe9de]/30"
              >
                {BELLEVIE_INFO.operatorLabel}
                <ExternalLink className="h-3.5 w-3.5 text-[#aaa398]" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold text-[#efe9de]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#aaa398]">
              <li>
                <a href="#residences" className="transition-colors hover:text-[#efe9de]">
                  Residences
                </a>
              </li>
              <li>
                <a href="#dining" className="transition-colors hover:text-[#efe9de]">
                  4-Meal Dining
                </a>
              </li>
              <li>
                <a href="#amenities" className="transition-colors hover:text-[#efe9de]">
                  Amenities
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-[#efe9de]">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#visit" className="transition-colors hover:text-[#efe9de]">
                  Schedule Visit
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#efe9de]">Address & Desk</h3>
            <ul className="mt-4 space-y-3 text-[13px] leading-[1.55] text-[#aaa398]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e8a38d]" strokeWidth={1.5} />
                <span>{BELLEVIE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#e8a38d]" strokeWidth={1.5} />
                <a
                  href={BELLEVIE_INFO.phoneHref}
                  className="font-mono text-[#efe9de] tabular-nums hover:underline"
                >
                  {BELLEVIE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#4cc38a]" strokeWidth={1.5} />
                <span>{BELLEVIE_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#efe9de]">Nagasandra Map</h3>
            <div className="mt-4 overflow-hidden rounded-[12px] border border-[#efe9de]/12 bg-[#26221f]">
              <iframe
                title="Belle Vie Boys & Girls PG Location"
                src={BELLEVIE_INFO.mapEmbedUrl}
                className="h-44 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#efe9de]/10 pt-6 text-[12px] text-[#8a847a] sm:flex-row sm:items-center">
          <p>{BELLEVIE_INFO.fullName} · HMT Layout, Nagasandra, Bengaluru 560073</p>
          <p className="font-mono">Plus Code: {BELLEVIE_INFO.plusCode}</p>
        </div>
      </div>
    </footer>
  );
}
