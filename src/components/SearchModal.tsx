import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import {
  EXPEDITIONS,
  COURSE_STAGES,
  DIVE_SITES,
  Expedition,
  CourseStage,
} from '../data/diveData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectExpedition: (exp: Expedition) => void;
  onSelectCourse: (course: CourseStage) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectExpedition,
  onSelectCourse,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchingExpeditions = EXPEDITIONS.filter(
    (e) =>
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.sightings.some((s) => s.toLowerCase().includes(q))
  );

  const matchingCourses = COURSE_STAGES.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.levelLabel.toLowerCase().includes(q)
  );

  const matchingSites = DIVE_SITES.filter(
    (s) =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.region.toLowerCase().includes(q) ||
      s.encounters.some((enc) => enc.toLowerCase().includes(q))
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search expeditions, courses, and dive sites"
      className="fixed inset-0 z-50 bg-[#010812]/80 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl glass-surface overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-6 py-4 border-b border-white/15">
          <Search className="w-5 h-5 text-[#009999] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Ribbon Reefs, SS Yongala, Manta Rays, Open Water..."
            aria-label="Search dive expeditions and courses"
            className="flex-1 bg-transparent text-sm sm:text-base text-[#F8F9FA] placeholder:text-[#F8F9FA]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-[#F8F9FA]/80"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5 space-y-6">
          {matchingExpeditions.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#009999] mb-2.5 px-2">
                Expeditions &amp; Charters
              </p>
              <div className="space-y-1.5">
                {matchingExpeditions.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => {
                      onSelectExpedition(exp);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-4 px-3 py-2.5 rounded-xl hover:bg-white/10 text-left transition-colors"
                  >
                    <div>
                      <span className="block text-sm font-semibold text-[#F8F9FA]">
                        {exp.title}
                      </span>
                      <span className="block text-xs text-[#F8F9FA]/60">
                        {exp.location} · {exp.depthRange}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#E87A70] shrink-0 tabular-nums">
                      A${exp.priceAud} <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingCourses.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#009999] mb-2.5 px-2">
                PADI &amp; SSI Courses
              </p>
              <div className="space-y-1.5">
                {matchingCourses.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => {
                      onSelectCourse(course);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-4 px-3 py-2.5 rounded-xl hover:bg-white/10 text-left transition-colors"
                  >
                    <div>
                      <span className="block text-sm font-semibold text-[#F8F9FA]">
                        {course.title}
                      </span>
                      <span className="block text-xs text-[#F8F9FA]/60">
                        {course.duration} · {course.maxDepth} · {course.levelLabel}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#E87A70] shrink-0 tabular-nums">
                      A${course.priceAud} <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingSites.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#009999] mb-2.5 px-2">
                Australian Dive Sites
              </p>
              <div className="space-y-1.5">
                {matchingSites.map((site) => (
                  <a
                    key={site.id}
                    href="#dive-sites"
                    onClick={onClose}
                    className="w-full flex items-center justify-between gap-4 px-3 py-2.5 rounded-xl hover:bg-white/10 text-left transition-colors"
                  >
                    <div>
                      <span className="block text-sm font-semibold text-[#F8F9FA]">
                        {site.name}
                      </span>
                      <span className="block text-xs text-[#F8F9FA]/60">
                        Vis {site.visibility} · {site.waterTemp} · {site.bestSeason}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#F8F9FA]/60 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {matchingExpeditions.length === 0 &&
            matchingCourses.length === 0 &&
            matchingSites.length === 0 && (
              <p className="text-sm text-[#F8F9FA]/60 text-center py-8">
                No matching reef expeditions, courses, or dive sites found for “{query}”.
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
