import React, { useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import {
  EXPEDITIONS,
  Expedition,
  ExpeditionCategory,
} from '../data/diveData';

interface ExpeditionsSectionProps {
  onReserveExpedition: (expedition: Expedition) => void;
}

const CATEGORIES: ExpeditionCategory[] = [
  'All Expeditions',
  'Introductory Dives',
  'Certified Reef & Wreck',
  'Luxury Liveaboards',
];

export const ExpeditionsSection: React.FC<ExpeditionsSectionProps> = ({
  onReserveExpedition,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ExpeditionCategory>('All Expeditions');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filtered =
    activeCategory === 'All Expeditions'
      ? EXPEDITIONS
      : EXPEDITIONS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="explore-reefs"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#020C1B] via-[#04152B] to-[#061E38]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-3">
              Curated Charters &amp; Voyages
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8F9FA]"
              style={{ textWrap: 'balance' }}
            >
              Dive Experiences &amp; Expeditions
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter dive expeditions by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.05] border border-white/15 backdrop-blur-md"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] ${
                    active
                      ? 'bg-[#F8F9FA] text-[#020C1B] shadow-sm'
                      : 'text-[#F8F9FA]/75 hover:text-[#F8F9FA] hover:bg-white/[0.06]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Luxury Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((exp) => (
            <article
              key={exp.id}
              className="group flex flex-col rounded-2xl overflow-hidden glass-surface-subtle hover:border-white/30 transition-colors duration-200"
            >
              {/* Image with fallback & subtle zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#020C1B]">
                {!failedImages[exp.id] ? (
                  <img
                    src={exp.image}
                    alt={exp.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [exp.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#061E38] to-[#020C1B] p-6 text-center">
                    <Compass className="w-8 h-8 text-[#009999] mb-2" />
                    <span className="text-sm font-medium text-[#F8F9FA]/80">
                      {exp.location}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020C1B]/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Card Body — Clean Unboxed Typography */}
              <div className="flex flex-col flex-1 p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs text-[#009999] font-medium tracking-wide mb-2.5 tabular-nums">
                  <span>{exp.depthRange}</span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span>{exp.duration}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#F8F9FA] leading-snug tracking-tight mb-2">
                  {exp.title}
                </h3>

                <p className="text-xs text-[#F8F9FA]/60 mb-4">
                  {exp.location} · {exp.minCert}
                </p>

                <p className="text-sm text-[#F8F9FA]/80 leading-relaxed mb-5 flex-1">
                  {exp.description}
                </p>

                {/* Marine Sightings — Clean inline typographic list */}
                <div className="pt-4 border-t border-white/10 mb-6">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#F8F9FA]/50 mb-1.5">
                    Typical Marine Sightings
                  </p>
                  <p className="text-xs text-[#F8F9FA]/85 leading-relaxed">
                    {exp.sightings.join(' · ')}
                  </p>
                </div>

                {/* Price + Reserve Trigger */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <div>
                    <span className="block text-[11px] text-[#F8F9FA]/55">
                      From
                    </span>
                    <span className="font-display text-xl font-bold text-[#F8F9FA] tabular-nums">
                      A${exp.priceAud.toLocaleString('en-AU')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onReserveExpedition(exp)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#E87A70] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
                  >
                    <span>Reserve</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
