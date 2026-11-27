import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { BELLEVIE_INFO } from '../data/bellevieData';

const NAV_LINKS = [
  { label: 'Residences', href: '#residences' },
  { label: '4-Meal Dining', href: '#dining' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQs', href: '#visit' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#110e16]/10 bg-[#faf8fc]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 sm:gap-3 group">
          <img
            src="/images/belle-vie-logo.png"
            alt="Belle Vie — The Safe Abode For Students"
            className="h-11 w-11 shrink-0 object-contain transition-transform duration-150 group-hover:scale-[1.03] sm:h-12 sm:w-12"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-[17px] font-bold tracking-tight text-[#110e16] leading-tight sm:text-[19px]">
              {BELLEVIE_INFO.brandName}
            </span>
            <span className="mt-0.5 truncate text-[11px] font-medium text-[#581c87] leading-[1.35]">
              Boys & Girls PG · Nagasandra
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-semibold text-[#463e52] transition-colors duration-150 hover:text-[#581c87]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={BELLEVIE_INFO.phoneHref}
            className="inline-flex items-center gap-2 font-mono text-[13px] font-medium text-[#463e52] tabular-nums transition-colors duration-150 hover:text-[#110e16]"
          >
            <Phone className="h-3.5 w-3.5 text-[#6b21a8]" strokeWidth={1.75} />
            {BELLEVIE_INFO.phoneDisplay}
          </a>
          <a
            href="#visit"
            className="inline-flex h-9 items-center justify-center rounded-[8px] bg-[#0d0b10] px-4 text-[13px] font-semibold text-[#ffffff] transition-colors duration-150 hover:bg-[#581c87]"
          >
            Schedule visit
          </a>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#110e16]/15 bg-white text-[#110e16] transition-colors duration-150 hover:bg-[#f3eef8] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.75} /> : <Menu className="h-4 w-4" strokeWidth={1.75} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#110e16]/10 bg-[#faf8fc] px-4 py-4 sm:px-6 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-10 items-center rounded-[8px] px-3 text-[14px] font-semibold text-[#110e16] transition-colors duration-150 hover:bg-[#f3eef8] hover:text-[#581c87]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#110e16]/10 pt-4">
            <a
              href={BELLEVIE_INFO.phoneHref}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] border border-[#110e16]/15 bg-white px-4 font-mono text-[13px] font-semibold text-[#110e16] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#6b21a8]" strokeWidth={1.75} />
              Call {BELLEVIE_INFO.phoneDisplay}
            </a>
            <a
              href="#visit"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-[8px] bg-[#0d0b10] px-4 text-[14px] font-semibold text-[#ffffff] hover:bg-[#581c87]"
            >
              Schedule visit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
