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
    <header className="sticky top-0 z-40 border-b border-[#1f1b16]/8 bg-[#faf7f2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 sm:gap-3 group">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1f1b16] text-[#faf7f2] transition-colors duration-150 group-hover:bg-[#b85335]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 20V9l8-5 8 5v11" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-[16px] font-semibold tracking-tight text-[#1f1b16] leading-tight sm:text-[17px]">
              {BELLEVIE_INFO.brandName}
            </span>
            <span className="mt-0.5 truncate text-[11px] text-[#7b7266] leading-[1.35]">
              Boys & Girls PG · Nagasandra
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#5e554a] transition-colors duration-150 hover:text-[#1f1b16]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={BELLEVIE_INFO.phoneHref}
            className="inline-flex items-center gap-2 font-mono text-[13px] text-[#5e554a] tabular-nums transition-colors duration-150 hover:text-[#1f1b16]"
          >
            <Phone className="h-3.5 w-3.5 text-[#7b7266]" strokeWidth={1.5} />
            {BELLEVIE_INFO.phoneDisplay}
          </a>
          <a
            href="#visit"
            className="inline-flex h-9 items-center justify-center rounded-[8px] bg-[#1f1b16] px-4 text-[13px] font-medium text-[#faf7f2] transition-colors duration-150 hover:bg-[#b85335]"
          >
            Schedule visit
          </a>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#1f1b16]/12 text-[#1f1b16] transition-colors duration-150 hover:bg-[#efe9df] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#1f1b16]/8 bg-[#faf7f2] px-4 py-4 sm:px-6 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-10 items-center rounded-[8px] px-3 text-[14px] font-medium text-[#1f1b16] transition-colors duration-150 hover:bg-[#efe9df]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#1f1b16]/8 pt-4">
            <a
              href={BELLEVIE_INFO.phoneHref}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] border border-[#1f1b16]/15 bg-[#fdfbf7] px-4 font-mono text-[13px] text-[#1f1b16] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#5e554a]" strokeWidth={1.5} />
              Call {BELLEVIE_INFO.phoneDisplay}
            </a>
            <a
              href="#visit"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-[8px] bg-[#1f1b16] px-4 text-[14px] font-medium text-[#faf7f2]"
            >
              Schedule visit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
