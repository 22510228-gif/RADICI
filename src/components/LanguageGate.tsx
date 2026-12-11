import { Globe } from 'lucide-react';
import type { Language } from '../types/radici';

interface LanguageGateProps {
  onSelectLanguage: (lang: Language) => void;
}

export function LanguageGate({ onSelectLanguage }: LanguageGateProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#F7F4EE] dark:bg-[#121412] px-6 py-10 transition-colors"
      role="dialog"
      aria-modal="true"
      aria-label="Choose Your Language"
    >
      <div className="relative w-full max-w-2xl border border-[#2C3E2D]/15 dark:border-[#C5A059]/25 bg-white/75 dark:bg-[#1A1D1A]/85 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#8B1E1E] dark:text-[#C5A059] mb-4">
            <Globe className="w-4 h-4" />
            <span>RADICI · راديتشي</span>
          </div>

          <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#1C1D1B] dark:text-[#EDEAE2] text-balance leading-snug">
            اختر لغتك · Choose Your Language
          </h1>

          <p className="mt-4 max-w-lg text-sm md:text-base text-[#4A4E48] dark:text-[#B8B4AA] leading-relaxed">
            مرحباً بك في <strong className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">راديتشي</strong> — أرشيف الذاكرة الفلسطينية الحيّة.
            <br />
            Welcome to <strong className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">RADICI</strong> — an enduring archive of land, heritage, and human testimony.
          </p>

          <div className="mt-8 grid w-full grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onSelectLanguage('ar')}
              dir="rtl"
              className="group flex flex-col items-start text-right p-6 rounded-xl border border-[#2C3E2D]/20 dark:border-[#C5A059]/25 bg-[#F7F4EE]/90 dark:bg-[#222622] hover:border-[#2C3E2D] dark:hover:border-[#C5A059] hover:bg-[#2C3E2D] hover:text-white dark:hover:bg-[#C5A059] dark:hover:text-[#121412] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <span className="font-editorial text-2xl font-bold">العربية</span>
              <span className="mt-2 text-xs opacity-80 leading-relaxed">
                تصفح الأرشيف الكامل بالعربية الفصحى واتجاه من اليمين لليسار
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectLanguage('en')}
              dir="ltr"
              className="group flex flex-col items-start text-left p-6 rounded-xl border border-[#2C3E2D]/20 dark:border-[#C5A059]/25 bg-[#F7F4EE]/90 dark:bg-[#222622] hover:border-[#2C3E2D] dark:hover:border-[#C5A059] hover:bg-[#2C3E2D] hover:text-white dark:hover:bg-[#C5A059] dark:hover:text-[#121412] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <span className="font-editorial text-2xl font-bold">English</span>
              <span className="mt-2 text-xs opacity-80 leading-relaxed">
                Explore the complete curated museum & archive in English (LTR)
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
