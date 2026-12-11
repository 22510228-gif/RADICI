import { Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { TRUTH_RECORDS } from '../data/archive';
import { getUIText } from '../data/translations';
import type { Language, TruthRecord, TruthTab } from '../types/radici';

interface TruthArchiveSectionProps {
  lang: Language;
  activeTab: TruthTab;
  highlightedId?: string;
  onChangeTab: (tab: TruthTab) => void;
}

function DocumentaryVisualPlate({
  record,
  lang,
}: {
  record: TruthRecord;
  lang: Language;
}) {
  const paletteByPattern = {
    archival_smoke: 'from-[#2A2322] via-[#3E2A28] to-[#171514]',
    coastal_memory: 'from-[#1B2B34] via-[#263B45] to-[#14191C]',
    stone_key: 'from-[#2D2A24] via-[#453E32] to-[#171614]',
    olive_seal: 'from-[#212E22] via-[#2C3E2D] to-[#121612]',
    medical_lantern: 'from-[#222B2D] via-[#334346] to-[#131718]',
  }[record.visualPattern];

  return (
    <div
      className={`relative h-48 w-full bg-gradient-to-br ${paletteByPattern} p-5 flex flex-col justify-between text-[#F7F4EE]`}
    >
      <svg
        viewBox="0 0 320 140"
        className="absolute inset-0 w-full h-full opacity-25"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="288" height="108" fill="none" stroke="#C5A059" strokeWidth="0.8" />
        {record.visualPattern === 'stone_key' && (
          <g stroke="#C5A059" fill="none" strokeWidth="1.4">
            <circle cx="95" cy="70" r="18" />
            <line x1="113" y1="70" x2="225" y2="70" />
            <line x1="205" y1="70" x2="205" y2="88" />
            <line x1="220" y1="70" x2="220" y2="85" />
          </g>
        )}
        {record.visualPattern === 'olive_seal' && (
          <g stroke="#C5A059" fill="none" strokeWidth="1.2">
            <path d="M90 105 Q150 65 230 35" />
            <ellipse cx="135" cy="65" rx="14" ry="6" transform="rotate(-25 135 65)" />
            <ellipse cx="170" cy="52" rx="14" ry="6" transform="rotate(-18 170 52)" />
            <ellipse cx="205" cy="40" rx="14" ry="6" transform="rotate(-12 205 40)" />
          </g>
        )}
        {record.visualPattern === 'coastal_memory' && (
          <g stroke="#C5A059" fill="none" strokeWidth="1.2">
            <path d="M35 86 Q85 72 135 86 T235 86 T285 86" />
            <path d="M35 102 Q85 88 135 102 T235 102 T285 102" />
          </g>
        )}
        {record.visualPattern === 'archival_smoke' && (
          <g stroke="#C5A059" fill="none" strokeWidth="1.1">
            <line x1="50" y1="100" x2="270" y2="100" />
            <rect x="75" y="55" width="42" height="45" />
            <rect x="132" y="42" width="52" height="58" />
            <rect x="198" y="65" width="38" height="35" />
          </g>
        )}
        {record.visualPattern === 'medical_lantern' && (
          <g stroke="#C5A059" fill="none" strokeWidth="1.4">
            <circle cx="160" cy="70" r="28" />
            <line x1="160" y1="52" x2="160" y2="88" />
            <line x1="142" y1="70" x2="178" y2="70" />
          </g>
        )}
      </svg>

      <div className="relative flex items-center justify-between text-[11px] tracking-wider uppercase text-[#C5A059]">
        <span>{record.date[lang]}</span>
        <span>RADICI ARCHIVE</span>
      </div>
      <div className="relative text-xs text-[#EAE5DB]/90 leading-relaxed max-w-xs">
        {record.visualCaption[lang]}
      </div>
    </div>
  );
}

export function TruthArchiveSection({
  lang,
  activeTab,
  highlightedId,
  onChangeTab,
}: TruthArchiveSectionProps) {
  const t = getUIText(lang);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const items = TRUTH_RECORDS.filter((r) => r.tab === activeTab);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="truth"
      className="py-16 lg:py-24 border-b border-[#2C3E2D]/12 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#8B1E1E] dark:text-[#C5A059]">
              {t.truthSection.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2] text-balance">
              {t.truthSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5149] dark:text-[#B4B0A6] leading-relaxed">
              {t.truthSection.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.truthSection.title}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EAE5DA] dark:bg-[#1D201D] border border-[#2C3E2D]/10 dark:border-white/10 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'massacres'}
              onClick={() => onChangeTab('massacres')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'massacres'
                  ? 'bg-[#8B1E1E] text-[#F7F4EE] shadow-sm'
                  : 'text-[#3F433C] dark:text-[#B4B0A6] hover:text-[#1C1D1B] dark:hover:text-white'
              }`}
            >
              {t.truthSection.tabMassacres}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'heroism'}
              onClick={() => onChangeTab('heroism')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'heroism'
                  ? 'bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] shadow-sm'
                  : 'text-[#3F433C] dark:text-[#B4B0A6] hover:text-[#1C1D1B] dark:hover:text-white'
              }`}
            >
              {t.truthSection.tabHeroism}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((rec) => {
            const isRevealed = !rec.sensitiveVisual || Boolean(revealedIds[rec.id]);
            const isHighlighted = highlightedId === rec.id;

            return (
              <article
                key={rec.id}
                className={`rounded-2xl overflow-hidden border transition-colors bg-white/80 dark:bg-[#191C19]/90 backdrop-blur-md flex flex-col ${
                  isHighlighted
                    ? 'border-[#C5A059] ring-2 ring-[#C5A059]/35'
                    : 'border-[#2C3E2D]/14 dark:border-white/12'
                }`}
              >
                {/* Visual Plate with Sensitive Shield */}
                <div className="relative overflow-hidden">
                  <div
                    className={`transition-all duration-300 ${
                      isRevealed ? 'blur-0 scale-100' : 'blur-xl scale-105'
                    }`}
                  >
                    <DocumentaryVisualPlate record={rec} lang={lang} />
                  </div>

                  {rec.sensitiveVisual && !isRevealed && (
                    <div className="absolute inset-0 bg-[#121412]/72 backdrop-blur-sm flex flex-col items-center justify-center text-center p-5 gap-3">
                      <ShieldAlert className="w-6 h-6 text-[#C5A059]" />
                      <p className="text-xs text-[#F7F4EE] max-w-xs leading-relaxed">
                        {t.truthSection.sensitiveNotice}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleReveal(rec.id)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#C5A059] text-[#121412] hover:bg-[#d4b06b] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t.truthSection.revealPhoto}</span>
                      </button>
                    </div>
                  )}

                  {rec.sensitiveVisual && isRevealed && (
                    <button
                      type="button"
                      onClick={() => toggleReveal(rec.id)}
                      className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-black/65 text-[#F7F4EE] hover:bg-black/85 transition-colors cursor-pointer"
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>{t.truthSection.hidePhoto}</span>
                    </button>
                  )}
                </div>

                {/* Record Content */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#5D6158] dark:text-[#A39F94] flex flex-wrap items-center gap-2 tabular-nums">
                      <span>{rec.date[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{rec.location[lang]}</span>
                    </div>

                    <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                      {rec.title[lang]}
                    </h3>

                    {rec.martyrsCount && (
                      <div className="mt-2 text-xs font-semibold text-[#8B1E1E] dark:text-[#E07A7A] tabular-nums">
                        {t.truthSection.martyrsLabel}: {rec.martyrsCount[lang]}
                      </div>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-[#3A3D37] dark:text-[#D5D1C7]">
                      {rec.summary[lang]}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#2C3E2D]/10 dark:border-white/10 text-xs text-[#5D6158] dark:text-[#A39F94]">
                    <span className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">
                      {t.truthSection.documentationLabel}:{' '}
                    </span>
                    {rec.documentationNote[lang]}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
