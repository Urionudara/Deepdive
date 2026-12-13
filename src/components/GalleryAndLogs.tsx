import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import {
  DIVE_LOGS,
  GALLERY_ITEMS,
  GalleryItem,
} from '../data/diveData';

export const GalleryAndLogs: React.FC = () => {
  const [activeLogIndex, setActiveLogIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const currentLog = DIVE_LOGS[activeLogIndex];

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = GALLERY_ITEMS.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = GALLERY_ITEMS.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(
          GALLERY_ITEMS[(idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length]
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem]);

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#020C1B] via-[#04152B] to-[#061E38] border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-3">
              Beneath the Surface
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8F9FA]"
              style={{ textWrap: 'balance' }}
            >
              Underwater Gallery &amp; Dive Log Feed
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#F8F9FA]/65 max-w-xs">
            Captured in natural light and dual-strobe macro by our resident marine photographers.
          </p>
        </div>

        {/* Dive Computer Readout Log Strip */}
        <div className="mb-10 rounded-2xl bg-[#010812]/85 border border-[#009999]/35 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
            <span className="font-mono text-xs font-semibold tracking-wider uppercase text-[#009999] whitespace-nowrap shrink-0">
              LATEST LOG
            </span>
            <p className="font-mono text-xs sm:text-sm text-[#F8F9FA]/90 leading-relaxed tabular-nums">
              <span className="text-[#E87A70] font-semibold">
                {currentLog.site}
              </span>{' '}
              ({currentLog.depth}, {currentLog.temp}, Vis {currentLog.visibility}):{' '}
              {currentLog.sightings}.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <span className="font-mono text-[11px] text-[#F8F9FA]/50 tabular-nums mr-1">
              {currentLog.timestamp}
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveLogIndex(
                  (prev) => (prev - 1 + DIVE_LOGS.length) % DIVE_LOGS.length
                )
              }
              aria-label="Previous dive log"
              className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#F8F9FA]/80 hover:bg-white/10 hover:text-[#F8F9FA] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveLogIndex((prev) => (prev + 1) % DIVE_LOGS.length)
              }
              aria-label="Next dive log"
              className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#F8F9FA]/80 hover:bg-white/10 hover:text-[#F8F9FA] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Masonry Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[240px] sm:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`group relative rounded-2xl overflow-hidden bg-[#020C1B] border border-white/15 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] ${item.spanClass}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#010812]/90 via-[#010812]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#020C1B]/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#F8F9FA] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-[11px] text-[#009999] tabular-nums mb-1">
                  {item.site} · {item.depth} · {item.waterTemp}
                </p>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#F8F9FA] leading-snug">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#010812]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-3xl glass-surface overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#020C1B]/80 border border-white/25 flex items-center justify-center text-[#F8F9FA] hover:bg-[#E87A70] hover:text-[#020C1B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#010812] max-h-[72vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F8F9FA]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#009999] tabular-nums">
                  {lightboxItem.site} · Depth {lightboxItem.depth} · {lightboxItem.waterTemp} · {lightboxItem.cameraSpec}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-[#F8F9FA]/60 mr-2">
                  Photo: {lightboxItem.photographer}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const idx = GALLERY_ITEMS.findIndex(
                      (i) => i.id === lightboxItem.id
                    );
                    setLightboxItem(
                      GALLERY_ITEMS[
                        (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                      ]
                    );
                  }}
                  aria-label="Previous photo"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = GALLERY_ITEMS.findIndex(
                      (i) => i.id === lightboxItem.id
                    );
                    setLightboxItem(
                      GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length]
                    );
                  }}
                  aria-label="Next photo"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
