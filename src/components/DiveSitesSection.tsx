import React, { useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { DIVE_SITES, DiveSite } from '../data/diveData';

interface DiveSitesSectionProps {
  onBookSite: (site: DiveSite) => void;
}

export const DiveSitesSection: React.FC<DiveSitesSectionProps> = ({
  onBookSite,
}) => {
  const [selectedSiteId, setSelectedSiteId] = useState<string>(DIVE_SITES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSite =
    DIVE_SITES.find((s) => s.id === selectedSiteId) || DIVE_SITES[0];

  return (
    <section
      id="dive-sites"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#061E38] to-[#020C1B] border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-3">
              Continental Reef Telemetry
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8F9FA]"
              style={{ textWrap: 'balance' }}
            >
              Iconic Australian Dive Sites
            </h2>
          </div>

          {/* Site Quick Selector Strip */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select Australian dive site">
            {DIVE_SITES.map((site) => {
              const active = site.id === activeSite.id;
              return (
                <button
                  key={site.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedSiteId(site.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] ${
                    active
                      ? 'bg-[#E87A70] text-[#020C1B] font-semibold'
                      : 'bg-white/[0.06] text-[#F8F9FA]/80 border border-white/10 hover:border-white/25 hover:text-[#F8F9FA]'
                  }`}
                >
                  {site.state} · {site.name.split('—')[1]?.trim() || site.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split-Screen Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Stylized Dark-Mode Coastal Map of Australia */}
          <div className="lg:col-span-6 rounded-3xl glass-surface-subtle p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#F8F9FA]/55">
                  Hydrographic Chart
                </p>
                <p className="font-mono text-xs text-[#009999] mt-1 tabular-nums">
                  {activeSite.coordinates}
                </p>
              </div>
              <span className="text-xs text-[#F8F9FA]/60">
                Select a coral pin
              </span>
            </div>

            {/* Interactive SVG Map */}
            <div className="relative w-full aspect-[5/4] my-auto">
              <svg
                viewBox="0 0 500 420"
                className="w-full h-full"
                role="img"
                aria-label="Interactive coastal dive map of Australia with four dive site pins"
              >
                <defs>
                  <radialGradient id="oceanGlow" cx="55%" cy="45%" r="60%">
                    <stop offset="0%" stopColor="#0A5C75" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#020C1B" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="coastStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#009999" stopOpacity="0.8" />
                    <stop offset="55%" stopColor="#F8F9FA" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#E87A70" stopOpacity="0.7" />
                  </linearGradient>
                </defs>

                <rect x="0" y="0" width="500" height="420" fill="url(#oceanGlow)" />

                {/* Subtle Bathymetric Latitude / Longitude Grid */}
                {[90, 175, 260, 345].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="20"
                    y1={y}
                    x2="480"
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 5"
                  />
                ))}
                {[100, 200, 300, 400].map((x) => (
                  <line
                    key={`lon-${x}`}
                    x1={x}
                    y1="25"
                    x2={x}
                    y2="395"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Outer Reef Shelf Bathymetric Contours */}
                <path
                  d="M 332 72 Q 378 104 404 162 Q 422 195 438 212"
                  fill="none"
                  stroke="#009999"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.55"
                />
                <path
                  d="M 74 166 Q 68 192 78 218"
                  fill="none"
                  stroke="#009999"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.55"
                />

                {/* Mainland Australia Coastline Silhouette */}
                <path
                  d="M 102 152 L 128 134 L 166 112 L 194 94 L 216 74 L 236 86 L 264 98 L 288 108 L 306 78 L 316 56 L 328 72 L 346 108 L 372 138 L 398 166 L 424 198 L 430 226 L 424 256 L 412 288 L 396 312 L 368 324 L 342 326 L 318 318 L 298 302 L 286 314 L 274 300 L 252 284 L 224 278 L 194 282 L 164 294 L 136 312 L 108 314 L 96 294 L 94 264 L 84 228 L 80 194 L 90 170 Z"
                  fill="rgba(6, 30, 56, 0.72)"
                  stroke="url(#coastStroke)"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />

                {/* Tasmania */}
                <path
                  d="M 342 350 L 368 352 L 372 376 L 354 388 L 338 372 Z"
                  fill="rgba(6, 30, 56, 0.72)"
                  stroke="rgba(248, 249, 250, 0.35)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />

                {/* Interactive Dive Site Coral Pulse Pins */}
                {DIVE_SITES.map((site) => {
                  const isActive = site.id === activeSite.id;
                  const shortName =
                    site.id === 'ribbon-reefs'
                      ? 'Ribbon Reefs'
                      : site.id === 'ningaloo-reef'
                      ? 'Ningaloo'
                      : site.id === 'julian-rocks'
                      ? 'Byron Bay'
                      : 'Sydney';

                  const labelLeft = site.id === 'julian-rocks' || site.id === 'bare-island';

                  return (
                    <g
                      key={site.id}
                      transform={`translate(${site.mapX}, ${site.mapY})`}
                      className="cursor-pointer"
                      onClick={() => setSelectedSiteId(site.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${site.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedSiteId(site.id);
                        }
                      }}
                    >
                      {/* Invisible larger hit target */}
                      <circle r="20" fill="transparent" />

                      {/* Pulse ring for active site */}
                      {isActive && (
                        <circle
                          r="15"
                          fill="none"
                          stroke="#E87A70"
                          strokeWidth="1.5"
                          className="animate-reef-pulse"
                          style={{ transformOrigin: '0px 0px' }}
                        />
                      )}

                      <circle
                        r={isActive ? '8' : '5.5'}
                        fill={isActive ? '#E87A70' : '#009999'}
                        stroke="#F8F9FA"
                        strokeWidth={isActive ? '2.2' : '1.4'}
                      />

                      <text
                        x={labelLeft ? -14 : 14}
                        y="4"
                        textAnchor={labelLeft ? 'end' : 'start'}
                        className="font-sans text-[11px] font-semibold"
                        fill={isActive ? '#F8F9FA' : 'rgba(248,249,250,0.68)'}
                      >
                        {shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex items-center justify-between text-xs text-[#F8F9FA]/55 pt-4 border-t border-white/10">
              <span>Indian Ocean · Coral Sea · Tasman Shelf</span>
              <span className="font-mono tabular-nums">{activeSite.maxDepth} Max Depth</span>
            </div>
          </div>

          {/* Right: Telemetry Readout & High-Res Site Showcase Card */}
          <div className="lg:col-span-6 rounded-3xl glass-surface overflow-hidden flex flex-col">
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#020C1B]">
              {!failedImages[activeSite.id] ? (
                <img
                  key={activeSite.id}
                  src={activeSite.image}
                  alt={activeSite.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeSite.id]: true }))
                  }
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#061E38]">
                  <Compass className="w-10 h-10 text-[#009999]" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020C1B] via-[#020C1B]/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#009999]">
                  {activeSite.region}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F9FA] mt-1">
                  {activeSite.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-6">
              <p className="text-sm sm:text-base text-[#F8F9FA]/80 leading-relaxed">
                {activeSite.summary}
              </p>

              {/* Dive Telemetry Readout Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/15">
                <div>
                  <span className="block text-[11px] tracking-[0.14em] uppercase text-[#F8F9FA]/50">
                    Visibility
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#F8F9FA] mt-1 block tabular-nums">
                    {activeSite.visibility}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] tracking-[0.14em] uppercase text-[#F8F9FA]/50">
                    Water Temp
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#F8F9FA] mt-1 block tabular-nums">
                    {activeSite.waterTemp}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] tracking-[0.14em] uppercase text-[#F8F9FA]/50">
                    Current
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#F8F9FA] mt-1 block">
                    {activeSite.current}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] tracking-[0.14em] uppercase text-[#F8F9FA]/50">
                    Best Season
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#E87A70] mt-1 block tabular-nums">
                    {activeSite.bestSeason}
                  </span>
                </div>
              </div>

              {/* Encounters + CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] tracking-[0.14em] uppercase text-[#F8F9FA]/50 mb-1">
                    Signature Marine Encounters
                  </span>
                  <p className="text-xs sm:text-sm text-[#F8F9FA]/85">
                    {activeSite.encounters.join(' · ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookSite(activeSite)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#E87A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
                >
                  <span>Enquire Charter</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
