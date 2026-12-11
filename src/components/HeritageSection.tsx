import { BookOpen, Sparkles, UtensilsCrossed } from 'lucide-react';
import { ART_FIGURES, CUISINE_DISHES, TATREEZ_MOTIFS } from '../data/archive';
import { getUIText } from '../data/translations';
import type { Language, TatreezMotif } from '../types/radici';

export type HeritageTab = 'tatreez' | 'cuisine' | 'arts';

interface HeritageSectionProps {
  lang: Language;
  activeTab: HeritageTab;
  highlightedDishId?: string;
  onChangeTab: (tab: HeritageTab) => void;
}

function TatreezSamplerSvg({ patternType }: { patternType: TatreezMotif['patternType'] }) {
  return (
    <svg
      viewBox="0 0 160 120"
      className="w-full h-36 bg-[#1C1D1B] rounded-xl p-3 border border-[#C5A059]/30"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`grid-${patternType}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="160" height="120" fill={`url(#grid-${patternType})`} />

      {patternType === 'cypress' && (
        <g fill="none" strokeWidth="2.5" strokeLinecap="square">
          <line x1="80" y1="16" x2="80" y2="104" stroke="#C5A059" />
          <polyline points="80,20 62,42 98,42 80,20" stroke="#8B1E1E" />
          <polyline points="80,38 52,68 108,68 80,38" stroke="#2C3E2D" />
          <polyline points="80,58 44,94 116,94 80,58" stroke="#8B1E1E" />
          <line x1="40" y1="104" x2="120" y2="104" stroke="#C5A059" />
        </g>
      )}

      {patternType === 'moon' && (
        <g fill="none" strokeWidth="2.4">
          <polygon points="80,20 120,60 80,100 40,60" stroke="#C5A059" />
          <polygon points="80,34 106,60 80,86 54,60" stroke="#8B1E1E" />
          <rect x="72" y="52" width="16" height="16" stroke="#F7F4EE" />
          <circle cx="30" cy="60" r="4" fill="#8B1E1E" stroke="none" />
          <circle cx="130" cy="60" r="4" fill="#8B1E1E" stroke="none" />
        </g>
      )}

      {patternType === 'canaanite_star' && (
        <g fill="none" strokeWidth="2.2">
          <rect x="52" y="32" width="56" height="56" stroke="#8B1E1E" />
          <rect
            x="52"
            y="32"
            width="56"
            height="56"
            transform="rotate(45 80 60)"
            stroke="#C5A059"
          />
          <polygon points="80,44 96,60 80,76 64,60" stroke="#2C3E2D" fill="#8B1E1E" fillOpacity="0.35" />
        </g>
      )}

      {patternType === 'necklace' && (
        <g fill="none" strokeWidth="2.2">
          <polyline points="24,28 52,56 80,28 108,56 136,28" stroke="#C5A059" />
          <polyline points="24,52 52,80 80,52 108,80 136,52" stroke="#8B1E1E" />
          <polygon points="52,86 60,96 52,106 44,96" stroke="#C5A059" />
          <polygon points="108,86 116,96 108,106 100,96" stroke="#C5A059" />
          <polygon points="80,68 90,82 80,96 70,82" stroke="#8B1E1E" />
        </g>
      )}
    </svg>
  );
}

export function HeritageSection({
  lang,
  activeTab,
  highlightedDishId,
  onChangeTab,
}: HeritageSectionProps) {
  const t = getUIText(lang);

  return (
    <section
      id="heritage"
      className="py-16 lg:py-24 bg-[#EFECE4]/65 dark:bg-[#161916] border-b border-[#2C3E2D]/12 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#8B1E1E] dark:text-[#C5A059]">
              {t.heritageSection.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2] text-balance">
              {t.heritageSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5149] dark:text-[#B4B0A6] leading-relaxed">
              {t.heritageSection.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.heritageSection.title}
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E3DDD0] dark:bg-[#1D201D] border border-[#2C3E2D]/10 dark:border-white/10 self-start"
          >
            {(
              [
                { id: 'tatreez', label: t.heritageSection.tabTatreez, icon: Sparkles },
                { id: 'cuisine', label: t.heritageSection.tabCuisine, icon: UtensilsCrossed },
                { id: 'arts', label: t.heritageSection.tabArts, icon: BookOpen },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => onChangeTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] shadow-sm'
                      : 'text-[#3F433C] dark:text-[#B4B0A6] hover:text-[#1C1D1B] dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Tatreez */}
        {activeTab === 'tatreez' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-2xl overflow-hidden border border-[#2C3E2D]/14 dark:border-white/12 bg-white/80 dark:bg-[#191C19]/90">
              <div className="lg:col-span-6 min-h-[260px]">
                <img
                  src="/src/assets/images/heritage_tatreez_thobe_1796997774237.jpg"
                  alt={t.heritageSection.tabTatreez}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-xs font-semibold tracking-wider uppercase text-[#8B1E1E] dark:text-[#C5A059]">
                  UNESCO Intangible Cultural Heritage
                </span>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                  {lang === 'ar'
                    ? 'لغةُ الحرير على القماش.. خريطة القرى المطرّزة'
                    : 'Silk Language on Linen: Embroidered Village Maps'}
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3A3D37] dark:text-[#D5D1C7]">
                  {lang === 'ar'
                    ? 'كل غرزة في الثوب الفلسطيني تحكي هوية صاحبته وقريتها وموسمها؛ من أحمر رام الله القاني إلى خيوط بيت لحم الذهبية وغرز النجمة الكنعانية الممتدة منذ آلاف السنين.'
                    : 'Every cross-stitch panel on a Palestinian thobe encodes village lineage, botanical surroundings, and personal milestones—from Ramallah’s deep crimson silk to Bethlehem’s couched gold thread.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TATREEZ_MOTIFS.map((motif) => (
                <article
                  key={motif.id}
                  className="rounded-2xl border border-[#2C3E2D]/14 dark:border-white/12 bg-white/80 dark:bg-[#191C19]/90 p-5 flex flex-col gap-4"
                >
                  <TatreezSamplerSvg patternType={motif.patternType} />
                  <div>
                    <div className="text-xs text-[#8B1E1E] dark:text-[#C5A059]">
                      {motif.region[lang]}
                    </div>
                    <h4 className="mt-1 font-editorial text-lg font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                      {motif.name[lang]}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4D5149] dark:text-[#B4B0A6]">
                      {motif.meaning[lang]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Palestinian Cuisine */}
        {activeTab === 'cuisine' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CUISINE_DISHES.map((dish) => {
              const highlighted = highlightedDishId === dish.id;
              return (
                <article
                  key={dish.id}
                  className={`rounded-2xl overflow-hidden border bg-white/80 dark:bg-[#191C19]/90 flex flex-col ${
                    highlighted
                      ? 'border-[#C5A059] ring-2 ring-[#C5A059]/35'
                      : 'border-[#2C3E2D]/14 dark:border-white/12'
                  }`}
                >
                  {dish.image ? (
                    <div className="h-44 w-full overflow-hidden">
                      <img
                        src={dish.image}
                        alt={dish.name[lang]}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-28 w-full bg-gradient-to-br from-[#2C3E2D] via-[#3A4A35] to-[#1D231D] p-5 flex items-end justify-between text-[#F7F4EE]">
                      <span className="font-editorial text-2xl font-bold">{dish.name[lang]}</span>
                      <UtensilsCrossed className="w-5 h-5 text-[#C5A059] opacity-80" />
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#8B1E1E] dark:text-[#C5A059]">
                        {t.heritageSection.originLabel}: {dish.origin[lang]}
                      </div>
                      <h3 className="mt-1 font-editorial text-2xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                        {dish.name[lang]}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#3A3D37] dark:text-[#D5D1C7]">
                        {dish.story[lang]}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#2C3E2D]/10 dark:border-white/10 space-y-2.5 text-xs">
                      <div>
                        <span className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">
                          {t.heritageSection.ingredientsLabel}:{' '}
                        </span>
                        <span className="text-[#4D5149] dark:text-[#B4B0A6]">
                          {dish.ingredients.map((i) => i[lang]).join(' · ')}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">
                          {t.heritageSection.prepLabel}:{' '}
                        </span>
                        <span className="text-[#4D5149] dark:text-[#B4B0A6]">
                          {dish.preparation[lang]}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 3: Arts, Literature & Music */}
        {activeTab === 'arts' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ART_FIGURES.map((fig) => (
              <article
                key={fig.id}
                className="rounded-2xl border border-[#2C3E2D]/14 dark:border-white/12 bg-white/80 dark:bg-[#191C19]/90 p-6 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8B1E1E] dark:text-[#C5A059]">
                    <span>{fig.role[lang]}</span>
                    {fig.years && <span className="tabular-nums opacity-80">{fig.years}</span>}
                  </div>
                  <h3 className="mt-1.5 font-editorial text-2xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                    {fig.name[lang]}
                  </h3>

                  {/* Editorial Pull Quote separated by clean top/bottom hairline rules */}
                  <blockquote className="my-5 py-4 border-y border-[#C5A059]/35 font-editorial italic text-base sm:text-lg leading-relaxed text-[#2C3E2D] dark:text-[#EAD8B1]">
                    {fig.excerpt[lang]}
                  </blockquote>
                </div>

                <p className="text-sm leading-relaxed text-[#4D5149] dark:text-[#B4B0A6]">
                  {fig.legacy[lang]}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
