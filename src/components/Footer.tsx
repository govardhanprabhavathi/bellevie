import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BELLEVIE_INFO } from '../data/bellevieData';

export function Footer() {
  return (
    <footer className="bg-[#0d0b10] text-[#f8f6fb]">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pb-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/belle-vie-logo.png"
                alt="Belle Vie — The Safe Abode For Students"
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-[18px] font-bold text-[#ffffff]">{BELLEVIE_INFO.fullName}</p>
                <p className="text-[12px] font-medium text-[#c084fc]">{BELLEVIE_INFO.inclusivity}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.6] text-[#c5bdd0]">
              Monitored student living near Christ University Yeshwanthpur Campus with four daily home-style meals, in-room appliances, gym, and gaming zone.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BELLEVIE_INFO.operatorSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-[#16121c] px-3 py-1.5 text-[12px] font-semibold text-[#ffffff] transition-colors duration-150 hover:border-[#a855f7]/60 hover:bg-[#581c87]"
              >
                {BELLEVIE_INFO.operatorLabel}
                <ExternalLink className="h-3.5 w-3.5 text-[#c084fc]" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-[14px] font-bold text-[#ffffff]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#c5bdd0]">
              <li>
                <a href="#residences" className="transition-colors hover:text-[#d8b4fe]">
                  Residences
                </a>
              </li>
              <li>
                <a href="#dining" className="transition-colors hover:text-[#d8b4fe]">
                  4-Meal Dining
                </a>
              </li>
              <li>
                <a href="#amenities" className="transition-colors hover:text-[#d8b4fe]">
                  Amenities
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-[#d8b4fe]">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#visit" className="transition-colors hover:text-[#d8b4fe]">
                  Schedule Visit
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[14px] font-bold text-[#ffffff]">Address & Desk</h3>
            <ul className="mt-4 space-y-3 text-[13px] leading-[1.55] text-[#c5bdd0]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c084fc]" strokeWidth={1.75} />
                <span>{BELLEVIE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#c084fc]" strokeWidth={1.75} />
                <a
                  href={BELLEVIE_INFO.phoneHref}
                  className="font-mono font-semibold text-[#ffffff] tabular-nums hover:underline"
                >
                  {BELLEVIE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#c084fc]" strokeWidth={1.75} />
                <span>{BELLEVIE_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="font-display text-[14px] font-bold text-[#ffffff]">Nagasandra Map</h3>
            <div className="mt-4 overflow-hidden rounded-[12px] border border-white/15 bg-[#16121c]">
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

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-[#978ca6] sm:flex-row sm:items-center">
          <p>{BELLEVIE_INFO.fullName} · HMT Layout, Nagasandra, Bengaluru 560073</p>
          <p className="font-mono text-[#c5bdd0]">Plus Code: {BELLEVIE_INFO.plusCode}</p>
        </div>
      </div>
    </footer>
  );
}
