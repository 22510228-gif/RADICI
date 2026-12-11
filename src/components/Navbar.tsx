import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { getUIText } from '../data/translations';
import type { Language } from '../types/radici';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
}

export function Navbar({ lang, onToggleLanguage }: NavbarProps) {
  const t = getUIText(lang);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#atlas', label: t.nav.atlas },
    { href: '#timeline', label: t.nav.timeline },
    { href: '#truth', label: t.nav.truth },
    { href: '#heritage', label: t.nav.heritage },
    { href: '#voices', label: t.nav.voices },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#2C3E2D]/12 dark:border-[#C5A059]/18 bg-[#F7F4EE]/90 dark:bg-[#121412]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl font-bold tracking-tight text-[#2C3E2D] dark:text-[#C5A059] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
        >
          {t.brand}
        </a>

        {/* Zone 2: 5 single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3A3D37] dark:text-[#D7D3C9]">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#8B1E1E] dark:hover:border-[#C5A059] hover:text-[#1C1D1B] dark:hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Language Toggle on desktop, menu + toggle on mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
          >
            {t.langToggle}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#2C3E2D] dark:text-[#EDEAE2] hover:bg-[#2C3E2D]/10 dark:hover:bg-white/10 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden border-t border-[#2C3E2D]/10 dark:border-white/10 bg-[#F7F4EE] dark:bg-[#161816] px-4 py-3 flex flex-wrap gap-3">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-sm font-medium rounded-md text-[#2C3E2D] dark:text-[#EDEAE2] hover:bg-[#2C3E2D]/10 dark:hover:bg-white/10 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
