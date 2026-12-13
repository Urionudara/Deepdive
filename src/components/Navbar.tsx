import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  bagCount: number;
  onOpenSearch: () => void;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Explore Reefs', href: '#explore-reefs' },
  { label: 'Diving Courses', href: '#diving-courses' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Conservation', href: '#conservation' },
  { label: 'About Us', href: '#about-us' },
];

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  onOpenSearch,
  onOpenBooking,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-6xl rounded-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#020C1B]/80 backdrop-blur-xl border border-white/20 shadow-[0_12px_40px_rgba(1,8,18,0.65)]'
            : 'bg-white/[0.08] backdrop-blur-xl border border-white/25 shadow-[0_8px_32px_rgba(1,8,18,0.35)]'
        }`}
      >
        <div className="flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 py-2.5">
          {/* Zone 1: Brand Emblem + Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#F8F9FA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] rounded-full pr-1"
            aria-label="Deep Dive Australia Home"
          >
            <BrandMark className="w-8 h-6 text-[#F8F9FA] shrink-0" />
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.16em] uppercase">
              DEEP DIVE
            </span>
          </a>

          {/* Zone 2: Desktop Single-Line Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F8F9FA]/85"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#F8F9FA] transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#E87A70] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Search, Bag, and Solid White Book Now Pill */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search expeditions and dive sites"
              className="flex items-center justify-center w-9 h-9 rounded-full text-[#F8F9FA]/85 hover:text-[#F8F9FA] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              aria-label={`Open booking bag (${bagCount} items)`}
              className="relative flex items-center justify-center w-9 h-9 rounded-full text-[#F8F9FA]/85 hover:text-[#F8F9FA] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
            >
              <ShoppingBag className="w-4 h-4" />
              {bagCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E87A70] text-[#020C1B] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="px-4 sm:px-5 py-2 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#E87A70] hover:text-[#020C1B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full text-[#F8F9FA] hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Compact Mobile Nav Panel */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-6xl rounded-3xl bg-[#020C1B]/95 backdrop-blur-xl border border-white/20 p-5 shadow-2xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-medium text-[#F8F9FA]/90 hover:bg-white/10 hover:text-[#F8F9FA] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
