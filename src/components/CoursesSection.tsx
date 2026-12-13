import React, { useState } from 'react';
import { Check, Calendar, ShieldCheck } from 'lucide-react';
import { COURSE_STAGES, CourseStage } from '../data/diveData';

interface CoursesSectionProps {
  onReserveCourse: (course: CourseStage, cohortIndex: number) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onReserveCourse,
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    COURSE_STAGES[0].id
  );
  const [selectedCohortIdx, setSelectedCohortIdx] = useState<number>(0);

  const activeCourse =
    COURSE_STAGES.find((c) => c.id === selectedCourseId) || COURSE_STAGES[0];

  const handleSelectCourse = (id: string) => {
    setSelectedCourseId(id);
    setSelectedCohortIdx(0);
  };

  return (
    <section
      id="diving-courses"
      className="relative py-24 sm:py-32 bg-[#061E38] border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#009999] mb-3">
            PADI 5-Star &amp; SSI Training Centre
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8F9FA]"
            style={{ textWrap: 'balance' }}
          >
            Certification Progression Pathway
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F8F9FA]/75 leading-relaxed">
            Advance from your first neutral-buoyancy breath to offshore leadership along the Great Barrier Reef, capped at four students per instructor.
          </p>
        </div>

        {/* Horizontal Interactive Depth-Meter Progression */}
        <div className="relative mb-10">
          {/* Glowing depth-meter connector track (desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-10 right-10 h-px bg-gradient-to-r from-[#009999]/30 via-[#009999] to-[#E87A70]/70"
          />

          <div
            role="tablist"
            aria-label="Scuba Certification Progression Stages"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {COURSE_STAGES.map((stage, idx) => {
              const isSelected = stage.id === activeCourse.id;
              return (
                <button
                  key={stage.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleSelectCourse(stage.id)}
                  className={`relative text-left p-5 rounded-2xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] ${
                    isSelected
                      ? 'glass-surface shadow-[0_12px_36px_rgba(0,153,153,0.18)]'
                      : 'bg-[#020C1B]/55 border border-white/10 hover:border-white/25 hover:bg-[#020C1B]/75'
                  }`}
                >
                  {/* Depth Node Marker */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#E87A70]' : 'text-[#009999]'
                      }`}
                    >
                      {stage.code}. {stage.maxDepth}
                    </span>
                    <span
                      className={`w-3 h-3 rounded-full border-2 transition-colors ${
                        isSelected
                          ? 'bg-[#E87A70] border-[#F8F9FA]'
                          : 'bg-[#020C1B] border-[#009999]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#F8F9FA] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#F8F9FA]/70">
                    {stage.duration} · {stage.levelLabel}
                  </p>
                  {idx < COURSE_STAGES.length - 1 && (
                    <span className="sr-only">Next stage available</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Detail Glass Panel */}
        <div className="rounded-3xl glass-surface p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Curriculum & Prerequisites */}
            <div className="lg:col-span-7 space-y-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-white/15">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#009999] mb-1.5">
                    {activeCourse.agency}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F9FA]">
                    {activeCourse.title}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <span className="block text-xs text-[#F8F9FA]/60">
                    All-Inclusive Tuition
                  </span>
                  <span className="font-display text-2xl font-bold text-[#F8F9FA] tabular-nums">
                    A${activeCourse.priceAud.toLocaleString('en-AU')}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F8F9FA]/60 mb-2">
                  Prerequisites
                </h4>
                <p className="text-sm text-[#F8F9FA]/85 leading-relaxed">
                  {activeCourse.prerequisites}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F8F9FA]/60 mb-4">
                  E-Learning &amp; Practical Schedule
                </h4>
                <div className="space-y-4">
                  {activeCourse.schedule.map((step, i) => (
                    <div
                      key={step.phase}
                      className="flex items-start gap-4 pb-4 border-b border-white/10 last:border-none last:pb-0"
                    >
                      <span className="font-mono text-xs text-[#E87A70] pt-0.5 tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#F8F9FA]">
                          {step.phase}
                        </p>
                        <p className="mt-1 text-sm text-[#F8F9FA]/75 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Gear & Upcoming Cairns / Port Douglas Cohorts */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-[#020C1B]/55 rounded-2xl p-6 border border-white/15">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#009999] mb-3">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Included Scubapro &amp; Apeks Suite</span>
                </div>
                <ul className="space-y-2.5">
                  {activeCourse.gearIncluded.map((gear) => (
                    <li
                      key={gear}
                      className="flex items-start gap-2.5 text-sm text-[#F8F9FA]/85"
                    >
                      <Check className="w-4 h-4 text-[#009999] mt-0.5 shrink-0" />
                      <span>{gear}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/15">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#F8F9FA]/65 mb-3">
                  <Calendar className="w-4 h-4 text-[#E87A70] shrink-0" />
                  <span>Upcoming Cairns &amp; Port Douglas Cohorts</span>
                </div>

                <div className="space-y-2">
                  {activeCourse.cohorts.map((cohort, idx) => {
                    const selected = selectedCohortIdx === idx;
                    return (
                      <button
                        key={cohort.date}
                        type="button"
                        onClick={() => setSelectedCohortIdx(idx)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-left text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] ${
                          selected
                            ? 'bg-white/15 border border-[#E87A70]/80 text-[#F8F9FA]'
                            : 'bg-white/[0.04] border border-white/10 text-[#F8F9FA]/80 hover:bg-white/[0.08]'
                        }`}
                      >
                        <div>
                          <span className="block font-semibold tabular-nums">
                            {cohort.date}
                          </span>
                          <span className="block text-xs text-[#F8F9FA]/60">
                            {cohort.location}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#F4A261] tabular-nums whitespace-nowrap shrink-0">
                          {cohort.spotsLeft} spots left
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onReserveCourse(activeCourse, selectedCohortIdx)}
                className="w-full py-3.5 px-6 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-sm font-semibold hover:bg-[#E87A70] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
              >
                Reserve Cohort · A${activeCourse.priceAud.toLocaleString('en-AU')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
