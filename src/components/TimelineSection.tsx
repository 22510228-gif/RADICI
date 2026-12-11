import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { TIMELINE_ERAS } from '../data/archive';
import { getUIText } from '../data/translations';
import type { Language } from '../types/radici';

interface TimelineSectionProps {
  lang: Language;
  activeEraId: string;
  onSelectEra: (id: string) => void;
}

export function TimelineSection({
  lang,
  activeEraId,
  onSelectEra,
}: TimelineSectionProps) {
  const t = getUIText(lang);
  const currentIndex = Math.max(
    0,
    TIMELINE_ERAS.findIndex((e) => e.id === activeEraId),
  );
  const currentEra = TIMELINE_ERAS[currentIndex];

  const handlePrev = () => {
    if (currentIndex > 0) {
      onSelectEra(TIMELINE_ERAS[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < TIMELINE_ERAS.length - 1) {
      onSelectEra(TIMELINE_ERAS[currentIndex + 1].id);
    }
  };

  return (
    <section
      id="timeline"
      className="py-16 lg:py-24 bg-[#EFECE4]/65 dark:bg-[#161916] border-b border-[#2C3E2D]/12 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#8B1E1E] dark:text-[#C5A059]">
            {t.timelineSection.kicker}
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2] text-balance">
            {t.timelineSection.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4D5149] dark:text-[#B4B0A6] leading-relaxed">
            {t.timelineSection.subtitle}
          </p>
        </div>

        {/* Chronological Rail */}
        <div className="flex items-stretch gap-2 overflow-x-auto pb-4">
          {TIMELINE_ERAS.map((era, idx) => {
            const active = era.id === currentEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => onSelectEra(era.id)}
                className={`min-w-[168px] flex-1 flex flex-col justify-between p-4 rounded-xl border text-start transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2C3E2D] text-[#F7F4EE] border-[#2C3E2D] dark:bg-[#C5A059] dark:text-[#121412] dark:border-[#C5A059] shadow-md'
                    : 'bg-white/75 dark:bg-[#1D211D] text-[#2B2E29] dark:text-[#D5D1C7] border-[#2C3E2D]/12 dark:border-white/10 hover:border-[#C5A059]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs opacity-80 tabular-nums">
                  <span>0{idx + 1}</span>
                  <span className="font-mono">{era.yearLabel}</span>
                </div>
                <div className="mt-2 text-sm font-semibold leading-snug line-clamp-2">
                  {era.title[lang]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Exhibition Detail Panel */}
        <div className="mt-6 rounded-2xl border border-[#2C3E2D]/15 dark:border-white/12 bg-white/85 dark:bg-[#1B1F1B] backdrop-blur-md p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2C3E2D]/10 dark:border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B1E1E] dark:text-[#C5A059] tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                <span>{currentEra.period[lang]}</span>
              </div>
              <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                {currentEra.title[lang]}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                aria-label="Previous era"
                className="p-2.5 rounded-lg border border-[#2C3E2D]/20 dark:border-white/15 disabled:opacity-35 hover:bg-[#2C3E2D]/8 dark:hover:bg-white/10 cursor-pointer disabled:cursor-not-allowed"
              >
                {lang === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <span className="text-xs font-medium tabular-nums px-2 text-[#5D6158] dark:text-[#A39F94]">
                {currentIndex + 1} / {TIMELINE_ERAS.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex === TIMELINE_ERAS.length - 1}
                aria-label="Next era"
                className="p-2.5 rounded-lg border border-[#2C3E2D]/20 dark:border-white/15 disabled:opacity-35 hover:bg-[#2C3E2D]/8 dark:hover:bg-white/10 cursor-pointer disabled:cursor-not-allowed"
              >
                {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base leading-relaxed text-[#2F332C] dark:text-[#DCD8CE]">
                {currentEra.summary[lang]}
              </p>

              <div className="pt-4 border-t border-[#2C3E2D]/10 dark:border-white/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2C3E2D] dark:text-[#C5A059] mb-2">
                  {t.timelineSection.significanceLabel}
                </h4>
                <p className="text-sm leading-relaxed text-[#4D5149] dark:text-[#B4B0A6]">
                  {currentEra.significance[lang]}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#F7F4EE] dark:bg-[#141714] border border-[#2C3E2D]/10 dark:border-white/10 p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] dark:text-[#C5A059] mb-3">
                {t.timelineSection.keyEventsLabel}
              </h4>
              <ul className="space-y-3 text-sm text-[#2F332C] dark:text-[#D5D1C7]">
                {currentEra.keyEvents.map((ev, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0" aria-hidden="true" />
                    <span>{ev[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
