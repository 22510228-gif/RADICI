import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AtlasSection } from './components/AtlasSection';
import { CommunityVoicesSection } from './components/CommunityVoicesSection';
import { HeritageSection, type HeritageTab } from './components/HeritageSection';
import { HeroSection, type SearchJumpTarget } from './components/HeroSection';
import { LanguageGate } from './components/LanguageGate';
import { NatureSection } from './components/NatureSection';
import { Navbar } from './components/Navbar';
import { TimelineSection } from './components/TimelineSection';
import { TruthArchiveSection } from './components/TruthArchiveSection';
import { TIMELINE_ERAS, TRUTH_RECORDS } from './data/archive';
import { PLACES_DATA } from './data/places';
import { getUIText } from './data/translations';
import type { Language, TruthTab } from './types/radici';

const LANG_KEY = 'radici_lang_v1';
const THEME_KEY = 'radici_theme_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [showGate, setShowGate] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(LANG_KEY);
    } catch {
      return true;
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(PLACES_DATA[0].id);
  const [activeEraId, setActiveEraId] = useState<string>(TIMELINE_ERAS[0].id);
  const [truthTab, setTruthTab] = useState<TruthTab>('massacres');
  const [highlightedTruthId, setHighlightedTruthId] = useState<string | undefined>(undefined);
  const [heritageTab, setHeritageTab] = useState<HeritageTab>('tatreez');
  const [highlightedDishId, setHighlightedDishId] = useState<string | undefined>(undefined);

  // Sync HTML dir, lang, and dark class
  useEffect(() => {
    const root = document.documentElement;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.lang = lang;
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const handleSelectLanguage = (chosen: Language) => {
    setLang(chosen);
    setShowGate(false);
    try {
      localStorage.setItem(LANG_KEY, chosen);
    } catch {
      // Ignore storage errors
    }
  };

  const handleToggleLanguage = () => {
    const next: Language = lang === 'ar' ? 'en' : 'ar';
    handleSelectLanguage(next);
  };

  const handleJumpToTarget = (target: SearchJumpTarget) => {
    if (target.section === 'atlas') {
      setSelectedPlaceId(target.id);
    } else if (target.section === 'timeline') {
      setActiveEraId(target.id);
    } else if (target.section === 'truth') {
      const rec = TRUTH_RECORDS.find((r) => r.id === target.id);
      if (rec) setTruthTab(rec.tab);
      setHighlightedTruthId(target.id);
    } else if (target.section === 'heritage') {
      setHeritageTab('cuisine');
      setHighlightedDishId(target.id);
    }

    const el = document.getElementById(target.section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const t = getUIText(lang);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1D1B] dark:bg-[#121412] dark:text-[#EDEAE2] transition-colors">
      {showGate && <LanguageGate onSelectLanguage={handleSelectLanguage} />}

      <Navbar lang={lang} onToggleLanguage={handleToggleLanguage} />

      <main>
        <HeroSection
          lang={lang}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onJumpToTarget={handleJumpToTarget}
        />

        <AtlasSection
          lang={lang}
          isDark={isDark}
          selectedPlaceId={selectedPlaceId}
          onSelectPlace={setSelectedPlaceId}
        />

        <TimelineSection
          lang={lang}
          activeEraId={activeEraId}
          onSelectEra={setActiveEraId}
        />

        <TruthArchiveSection
          lang={lang}
          activeTab={truthTab}
          highlightedId={highlightedTruthId}
          onChangeTab={setTruthTab}
        />

        <HeritageSection
          lang={lang}
          activeTab={heritageTab}
          highlightedDishId={highlightedDishId}
          onChangeTab={setHeritageTab}
        />

        <NatureSection lang={lang} />

        <CommunityVoicesSection lang={lang} />
      </main>

      <footer className="border-t border-[#2C3E2D]/15 dark:border-white/10 bg-[#F7F4EE] dark:bg-[#121412] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-editorial text-lg font-bold text-[#2C3E2D] dark:text-[#C5A059]">
              {t.footer.tagline}
            </p>
            <p className="mt-1 text-xs text-[#5D6158] dark:text-[#9E9B90]">
              {t.footer.note}
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#2C3E2D]/20 dark:border-white/15 hover:border-[#C5A059] transition-colors whitespace-nowrap"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
