import { ArrowDown, Compass, Moon, Search, Sun, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CUISINE_DISHES, TIMELINE_ERAS, TRUTH_RECORDS } from '../data/archive';
import { PLACES_DATA } from '../data/places';
import { getUIText } from '../data/translations';
import type { Language } from '../types/radici';

export interface SearchJumpTarget {
  section: 'atlas' | 'timeline' | 'truth' | 'heritage';
  id: string;
}

interface HeroSectionProps {
  lang: Language;
  isDark: boolean;
  onToggleTheme: () => void;
  onJumpToTarget: (target: SearchJumpTarget) => void;
}

export function HeroSection({
  lang,
  isDark,
  onToggleTheme,
  onJumpToTarget,
}: HeroSectionProps) {
  const t = getUIText(lang);
  const [query, setQuery] = useState('');
  const [imageFailed, setImageFailed] = useState(false);

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const items: Array<{
      key: string;
      title: string;
      meta: string;
      target: SearchJumpTarget;
    }> = [];

    for (const p of PLACES_DATA) {
      const hay = `${p.name.ar} ${p.name.en} ${p.district.ar} ${p.district.en}`.toLowerCase();
      if (hay.includes(trimmed)) {
        items.push({
          key: `place-${p.id}`,
          title: p.name[lang],
          meta: `${p.district[lang]} · ${p.category === 'village' ? t.atlasSection.villageBadge : t.atlasSection.cityBadge}`,
          target: { section: 'atlas', id: p.id },
        });
      }
    }

    for (const era of TIMELINE_ERAS) {
      const hay = `${era.title.ar} ${era.title.en} ${era.yearLabel} ${era.summary.ar} ${era.summary.en}`.toLowerCase();
      if (hay.includes(trimmed)) {
        items.push({
          key: `era-${era.id}`,
          title: era.title[lang],
          meta: era.period[lang],
          target: { section: 'timeline', id: era.id },
        });
      }
    }

    for (const rec of TRUTH_RECORDS) {
      const hay = `${rec.title.ar} ${rec.title.en} ${rec.location.ar} ${rec.location.en}`.toLowerCase();
      if (hay.includes(trimmed)) {
        items.push({
          key: `truth-${rec.id}`,
          title: rec.title[lang],
          meta: `${rec.date[lang]} · ${rec.location[lang]}`,
          target: { section: 'truth', id: rec.id },
        });
      }
    }

    for (const dish of CUISINE_DISHES) {
      const hay = `${dish.name.ar} ${dish.name.en} ${dish.origin.ar} ${dish.origin.en}`.toLowerCase();
      if (hay.includes(trimmed)) {
        items.push({
          key: `dish-${dish.id}`,
          title: dish.name[lang],
          meta: dish.origin[lang],
          target: { section: 'heritage', id: dish.id },
        });
      }
    }

    return items.slice(0, 7);
  }, [query, lang, t]);

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#2C3E2D]/12 dark:border-white/10">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center">
        {/* Background Media with Measured Scrim */}
        {!imageFailed ? (
          <img
            src="/src/assets/images/hero_palestine_olives_1796997772698.jpg"
            alt={lang === 'ar' ? 'أشجار الزيتون المعمرة على تلال القدس' : 'Ancient olive groves on terraced Jerusalem hills'}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#2C3E2D] via-[#1E2A1F] to-[#121412]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#121412]/90 via-[#121412]/58 to-[#121412]/38"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          {/* Top Utility Toolbar inside Hero (Theme switch + Kicker) */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <span className="text-xs font-medium tracking-widest uppercase text-[#C5A059]">
              {t.heroKicker}
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-black/45 text-[#F7F4EE] border border-white/20 backdrop-blur-md hover:bg-black/65 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#C5A059]" /> : <Moon className="w-4 h-4 text-[#C5A059]" />}
              <span>{isDark ? t.dayMode : t.nightMode}</span>
            </button>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F7F4EE] leading-[1.18] text-balance">
              {t.heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#EAE5DB] max-w-2xl leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#atlas"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#C5A059] text-[#121412] hover:bg-[#d2af6b] transition-colors whitespace-nowrap"
              >
                <Compass className="w-4 h-4" />
                <span>{t.heroPrimaryCta}</span>
              </a>
              <a
                href="#voices"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-white/12 text-[#F7F4EE] border border-white/25 backdrop-blur-md hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <span>{t.heroSecondaryCta}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Smart Archive Search Bar */}
            <div className="mt-8 relative max-w-2xl">
              <div className="relative flex items-center rounded-xl bg-[#F7F4EE]/95 dark:bg-[#181B18]/95 backdrop-blur-md border border-[#C5A059]/35 shadow-xl">
                <Search className="w-5 h-5 text-[#2C3E2D] dark:text-[#C5A059] mx-4 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full bg-transparent py-3.5 pe-10 text-sm sm:text-base text-[#1C1D1B] dark:text-[#EDEAE2] placeholder:text-[#666960] dark:placeholder:text-[#98958B] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="p-2 mx-2 text-[#5D6158] hover:text-[#1C1D1B] dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {query.trim().length > 0 && (
                <div className="absolute inset-x-0 top-full mt-2 z-30 rounded-xl border border-[#2C3E2D]/15 dark:border-[#C5A059]/25 bg-[#F7F4EE] dark:bg-[#191C19] shadow-2xl overflow-hidden">
                  <div className="px-4 py-2 border-b border-[#2C3E2D]/10 dark:border-white/10 text-xs font-medium text-[#5D6158] dark:text-[#A39F94]">
                    {t.searchResultsLabel}
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="px-4 py-4 text-sm text-[#5D6158] dark:text-[#A39F94]">
                      {t.searchNoResults}
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#2C3E2D]/10 dark:divide-white/10 max-h-72 overflow-y-auto">
                      {searchResults.map((item) => (
                        <li key={item.key}>
                          <button
                            type="button"
                            onClick={() => {
                              onJumpToTarget(item.target);
                              setQuery('');
                            }}
                            className="w-full px-4 py-3 text-start hover:bg-[#2C3E2D]/8 dark:hover:bg-white/5 transition-colors flex flex-col gap-0.5 cursor-pointer"
                          >
                            <span className="text-sm font-semibold text-[#1C1D1B] dark:text-[#EDEAE2]">
                              {item.title}
                            </span>
                            <span className="text-xs text-[#5D6158] dark:text-[#A39F94]">
                              {item.meta}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Archival Statistics Strip (placed cleanly below hero split) */}
      <div className="bg-[#EFECE4] dark:bg-[#171A17]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {t.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx > 0 ? 'lg:border-s lg:border-[#2C3E2D]/12 dark:lg:border-white/10 lg:ps-8' : ''
                }`}
              >
                <div className="font-editorial text-3xl sm:text-4xl font-bold text-[#2C3E2D] dark:text-[#C5A059] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[#4D5149] dark:text-[#B4B0A6]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
