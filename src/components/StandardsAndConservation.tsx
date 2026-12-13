import React from 'react';
import { Shield, Anchor, Award } from 'lucide-react';
import { CONSERVATION_IMAGE } from '../data/diveData';

interface StandardsAndConservationProps {
  onOpenBooking: () => void;
}

export const StandardsAndConservation: React.FC<StandardsAndConservationProps> = ({
  onOpenBooking,
}) => {
  return (
    <>
      {/* Section 5: Safety, Boat & Gear Standards (Asymmetric Editorial Bento Grid) */}
      <section
        id="about-us"
        className="relative py-24 sm:py-32 bg-[#020C1B] border-t border-white/10"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-3">
              The Deep Dive Standard
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8F9FA]"
              style={{ textWrap: 'balance' }}
            >
              Uncompromising Maritime Safety &amp; Private Comfort
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Pillar 1: 4:1 Ratio (Wide Bento Feature) */}
            <div className="lg:col-span-7 rounded-3xl glass-surface-subtle p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E87A70] mb-2">
                    01. Small-Group Precision
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F9FA]">
                    4:1 Maximum Diver-to-Instructor Ratio
                  </h3>
                </div>
                <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#009999] tabular-nums shrink-0">
                  4:1
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#F8F9FA]/80 leading-relaxed max-w-xl">
                Large cattle-boat Reef pontoons compromise buoyancy and serenity. We cap every underwater guide group at four divers—or provide dedicated 1:1 private instructors for underwater photographers and first-time guests—allowing unhurried 65-minute bottom profiles.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div>
                  <span className="block font-mono text-lg font-bold text-[#F8F9FA] tabular-nums">
                    16 Guests
                  </span>
                  <span className="text-xs text-[#F8F9FA]/60">
                    Daily Vessel Cap
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-lg font-bold text-[#F8F9FA] tabular-nums">
                    65 min
                  </span>
                  <span className="text-xs text-[#F8F9FA]/60">
                    Average Bottom Time
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-lg font-bold text-[#F8F9FA] tabular-nums">
                    32% EANx
                  </span>
                  <span className="text-xs text-[#F8F9FA]/60">
                    Nitrox Onboard
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar 2: PADI 5-Star & AMSA Accredited */}
            <div className="lg:col-span-5 rounded-3xl glass-surface-subtle p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 text-[#009999] mb-4">
                  <Shield className="w-5 h-5" />
                  <span className="text-xs font-medium tracking-[0.18em] uppercase">
                    02. Regulatory &amp; Gear Rigour
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F8F9FA] mb-3">
                  PADI 5-Star &amp; AMSA Accredited
                </h3>
                <p className="text-sm text-[#F8F9FA]/80 leading-relaxed">
                  Surveyed by the Australian Maritime Safety Authority with twin-redundant high-flow oxygen systems, automated external defibrillators (AEDs), satellite EPIRBs, and full DIN/Yoke Apeks &amp; Scubapro rental suites serviced every 100 dives.
                </p>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-2 text-xs text-[#F8F9FA]/75">
                <p>AMSA Commercial Vessel Survey 1B &amp; 2C</p>
                <p>Workshop-calibrated Shearwater &amp; Suunto computers</p>
                <p>Complimentary DAN surface emergency protocol</p>
              </div>
            </div>

            {/* Pillar 3: Full-Width Custom Luxury Dive Vessels */}
            <div className="lg:col-span-12 rounded-3xl glass-surface p-8 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-2.5 text-[#E87A70] mb-3">
                    <Anchor className="w-5 h-5" />
                    <span className="text-xs font-medium tracking-[0.18em] uppercase">
                      03. Custom Expedition Architecture
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F9FA] mb-3">
                    Custom Luxury Dive Vessels
                  </h3>
                  <p className="text-sm sm:text-base text-[#F8F9FA]/80 leading-relaxed">
                    Purpose-built 24-metre twin-hull vessels engineered in Queensland for fast, stabilized open-ocean crossings—pairing commercial diving capability with superyacht hospitality.
                  </p>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: 'Shaded Teak Sun Decks',
                      detail: 'Full-beam cushioned loungers and sheltered briefing lounges between surface intervals.',
                    },
                    {
                      title: 'Freshwater Hot Showers',
                      detail: 'Dual hydraulic dive platforms paired with steaming freshwater deck showers and warm Turkish towels.',
                    },
                    {
                      title: 'Dedicated Camera Rinse Tanks',
                      detail: 'Freshwater housing baths, low-pressure air drying guns, and padded workbench charging stations.',
                    },
                    {
                      title: 'Artisan Espresso & Dining',
                      detail: 'Barista-pulled flat whites, tropical Queensland fruit platters, and chef-prepared reef lunches.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-[#020C1B]/50 border border-white/10"
                    >
                      <h4 className="font-display text-sm font-semibold text-[#F8F9FA]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-[#F8F9FA]/70 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Eco-Conservation & Reef Sustainability Banner */}
      <section
        id="conservation"
        className="relative py-28 sm:py-36 overflow-hidden border-t border-white/10"
      >
        <img
          src={CONSERVATION_IMAGE}
          alt="Marine conservation divers tending coral restoration frames on the Great Barrier Reef"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#020C1B]/95 via-[#020C1B]/80 to-[#020C1B]/55"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-4">
                <Award className="w-4 h-4" />
                <span>Reef Stewardship Pledge</span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#F8F9FA] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Protecting the Living Reef With Every Descent
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#F8F9FA]/85 leading-relaxed max-w-xl">
                Every Deep Dive charter operates under Great Barrier Reef Marine Park Authority high-standard eco-certification. We enforce a strict 100% reef-safe mineral sunscreen policy onboard, zero-touch neutral buoyancy briefings, and allocate 5% of every expedition booking directly to coral larval outplanting and nursery frames across Flynn and Hastings Reefs.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-6 py-3 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-sm font-semibold hover:bg-[#E87A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
                >
                  Book an Eco-Certified Charter
                </button>
              </div>
            </div>

            {/* Translucent Glass Stat Overlays */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl glass-surface p-6">
                <span className="block font-display text-3xl font-bold text-[#F8F9FA] tabular-nums">
                  14,200+
                </span>
                <span className="mt-1.5 block text-xs text-[#F8F9FA]/75 leading-snug">
                  Heat-resilient coral fragments outplanted since 2021
                </span>
              </div>
              <div className="rounded-2xl glass-surface p-6">
                <span className="block font-display text-3xl font-bold text-[#009999] tabular-nums">
                  100%
                </span>
                <span className="mt-1.5 block text-xs text-[#F8F9FA]/75 leading-snug">
                  Oxybenzone-free mineral sunscreen supplied onboard
                </span>
              </div>
              <div className="rounded-2xl glass-surface p-6">
                <span className="block font-display text-3xl font-bold text-[#E87A70] tabular-nums">
                  5%
                </span>
                <span className="mt-1.5 block text-xs text-[#F8F9FA]/75 leading-snug">
                  Of every booking dedicated to reef restoration
                </span>
              </div>
              <div className="rounded-2xl glass-surface p-6">
                <span className="block font-display text-3xl font-bold text-[#F8F9FA] tabular-nums">
                  Zero
                </span>
                <span className="mt-1.5 block text-xs text-[#F8F9FA]/75 leading-snug">
                  Single-use plastics across all vessels and marinas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
