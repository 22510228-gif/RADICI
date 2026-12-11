import { Mountain } from 'lucide-react';
import { NATURE_REGIONS } from '../data/archive';
import { getUIText } from '../data/translations';
import type { Language } from '../types/radici';

interface NatureSectionProps {
  lang: Language;
}

export function NatureSection({ lang }: NatureSectionProps) {
  const t = getUIText(lang);

  return (
    <section
      id="nature"
      className="py-16 lg:py-24 border-b border-[#2C3E2D]/12 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#8B1E1E] dark:text-[#C5A059]">
            {t.natureSection.kicker}
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2] text-balance">
            {t.natureSection.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4D5149] dark:text-[#B4B0A6] leading-relaxed">
            {t.natureSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NATURE_REGIONS.map((region) => (
            <article
              key={region.id}
              className="group rounded-2xl overflow-hidden border border-[#2C3E2D]/14 dark:border-white/12 bg-white/80 dark:bg-[#191C19]/90 flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden">
                {region.image ? (
                  <img
                    src={region.image}
                    alt={region.name[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`h-full w-full bg-gradient-to-br ${region.paletteGradient} flex items-center justify-center p-6`}
                  >
                    <svg viewBox="0 0 280 120" className="w-full h-full opacity-35" aria-hidden="true">
                      <path
                        d="M0 95 Q70 50 140 82 T280 65 L280 120 L0 120 Z"
                        fill="#F7F4EE"
                        fillOpacity="0.2"
                      />
                      <path
                        d="M0 72 Q95 35 190 70 T280 55"
                        fill="none"
                        stroke="#F7F4EE"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 start-5 end-5 text-[#F7F4EE]">
                  <div className="text-xs text-[#C5A059] flex items-center gap-1.5">
                    <Mountain className="w-3.5 h-3.5" />
                    <span>{region.elevation[lang]}</span>
                  </div>
                  <h3 className="mt-1 font-editorial text-2xl font-bold">
                    {region.name[lang]}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#8B1E1E] dark:text-[#C5A059]">
                    {region.subtitle[lang]}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3A3D37] dark:text-[#D5D1C7]">
                    {region.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2C3E2D]/10 dark:border-white/10">
                  <div className="text-xs font-semibold text-[#2C3E2D] dark:text-[#C5A059] mb-2">
                    {t.natureSection.highlightsLabel}
                  </div>
                  <ul className="space-y-1 text-xs text-[#4D5149] dark:text-[#B4B0A6]">
                    {region.highlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span aria-hidden="true" className="text-[#C5A059]">•</span>
                        <span>{hl[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
