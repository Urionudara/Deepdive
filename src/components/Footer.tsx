import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [marinaModalOpen, setMarinaModalOpen] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#01060E] border-t border-white/10 pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand & Marina Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <BrandMark className="w-9 h-7 text-[#F8F9FA]" />
              <div>
                <span className="font-display text-lg font-bold tracking-[0.16em] uppercase text-[#F8F9FA] block leading-none">
                  DEEP DIVE
                </span>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#009999] mt-1 block">
                  Australia
                </span>
              </div>
            </div>

            <p className="text-sm text-[#F8F9FA]/70 leading-relaxed max-w-sm">
              Private small-group charters, PADI 5-Star certifications, and multi-day Coral Sea voyages departing daily from Tropical North Queensland.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#F8F9FA]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E87A70] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F8F9FA]">
                    Pier B, Marlin Marina
                  </p>
                  <p className="text-xs text-[#F8F9FA]/65">
                    1 Spence Street, Cairns QLD 4870, Australia
                  </p>
                  <button
                    type="button"
                    onClick={() => setMarinaModalOpen(true)}
                    className="mt-1.5 text-xs font-medium text-[#009999] hover:text-[#F8F9FA] underline underline-offset-4 transition-colors"
                  >
                    View Departure Pier &amp; Boarding Coordinates
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="tel:+61740519200"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#F8F9FA]/85 hover:text-[#E87A70] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#009999]" />
                  <span className="tabular-nums">+61 7 4051 9200</span>
                </a>
                <a
                  href="https://wa.me/61418519200"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#F8F9FA]/85 hover:text-[#E87A70] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#009999]" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-1 gap-6">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F8F9FA]/50 mb-4">
                Expeditions
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F8F9FA]/80">
                <li>
                  <a href="#explore-reefs" className="hover:text-[#F8F9FA] transition-colors">
                    Explore Reefs
                  </a>
                </li>
                <li>
                  <a href="#diving-courses" className="hover:text-[#F8F9FA] transition-colors">
                    Diving Courses
                  </a>
                </li>
                <li>
                  <a href="#dive-sites" className="hover:text-[#F8F9FA] transition-colors">
                    Australian Dive Sites
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F8F9FA] transition-colors">
                    Underwater Gallery
                  </a>
                </li>
                <li>
                  <a href="#conservation" className="hover:text-[#F8F9FA] transition-colors">
                    Conservation Pledge
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Seasonal Expedition Newsletter & Quick Reserve */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F8F9FA]/50 mb-2">
                Seasonal Expedition Dispatch
              </h3>
              <p className="text-sm text-[#F8F9FA]/75 leading-relaxed">
                Receive Dwarf Minke Whale migration windows, outer-reef visibility briefs, and private charter openings.
              </p>
            </div>

            {subscribed ? (
              <div className="rounded-2xl bg-[#009999]/15 border border-[#009999]/40 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#009999] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F8F9FA]">
                    Subscribed to Deep Dive Dispatches
                  </p>
                  <p className="text-xs text-[#F8F9FA]/70 mt-0.5">
                    You will receive our next Coral Sea &amp; Ribbon Reef seasonal window alert.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 min-w-0 px-4 py-3 rounded-full bg-white/[0.06] border border-white/20 text-sm text-[#F8F9FA] placeholder:text-[#F8F9FA]/45 focus:outline-none focus:border-[#009999]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to expedition dispatch"
                    className="px-4 py-3 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#E87A70] transition-colors shrink-0"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-[#E87A70] pl-2">{newsletterError}</p>
                )}
              </form>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E87A70] hover:text-[#F8F9FA] transition-colors"
              >
                Open Charter &amp; Course Concierge →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Accreditation Seals */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F9FA]/50">
          <p>
            © {new Date().getFullYear()} Deep Dive Australia Pty Ltd. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wide text-[#F8F9FA]/60">
            PADI 5-Star IDC #S-28419 · AMSA Survey 1B/2C · GBRMPA High-Standard Eco Operator
          </p>
        </div>
      </div>

      {/* Marina Departure Coordinates Modal */}
      {marinaModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Marlin Marina Departure Pier Details"
          className="fixed inset-0 z-50 bg-[#010812]/85 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setMarinaModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl glass-surface p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#009999]">
                  Boarding Gate &amp; Check-In
                </p>
                <h3 className="font-display text-xl font-bold text-[#F8F9FA] mt-1">
                  Pier B, Marlin Marina · Cairns
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMarinaModalOpen(false)}
                aria-label="Close marina details"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#020C1B]/70 border border-white/10 p-5 space-y-3 text-sm text-[#F8F9FA]/85">
              <p>
                <span className="text-[#F8F9FA]/55 block text-xs uppercase tracking-wider mb-0.5">
                  GPS Coordinates
                </span>
                <span className="font-mono text-[#009999] tabular-nums">
                  16.9235° S, 145.7798° E
                </span>
              </p>
              <p>
                <span className="text-[#F8F9FA]/55 block text-xs uppercase tracking-wider mb-0.5">
                  Vessel Boarding Window
                </span>
                07:15 AEST check-in at Finger B4 (sharp 07:45 departure). Espresso and warm croissants served upon boarding.
              </p>
              <p>
                <span className="text-[#F8F9FA]/55 block text-xs uppercase tracking-wider mb-0.5">
                  Hotel Transfers
                </span>
                Complimentary private Mercedes Sprinter transfers available across Cairns CBD, Trinity Beach, and Palm Cove.
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
