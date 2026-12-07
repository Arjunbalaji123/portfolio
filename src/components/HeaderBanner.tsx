import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Volume2, VolumeX, Keyboard, Terminal } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import type { NavSectionId } from '../types';

interface HeaderBannerProps {
  activeSection: NavSectionId;
  scrollProgress: number;
  isAudioMuted: boolean;
  audioSupported: boolean;
  onNavigate: (id: NavSectionId) => void;
  onToggleAudio: () => void;
  onOpenShortcuts: () => void;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({
  activeSection,
  scrollProgress,
  isAudioMuted,
  audioSupported,
  onNavigate,
  onToggleAudio,
  onOpenShortcuts,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="w-full border-b border-editorial bg-[#141416]/95 backdrop-blur-md sticky top-0 z-40">
      {/* Scroll progress bar */}
      <div className="h-[2px] w-full bg-white/5 overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#D97736] transition-[width] duration-150"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      <div className="px-4 sm:px-8 lg:px-12 xl:px-16 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Arjun Balaji S - Go to Home"
        >
          <span className="w-8 h-8 rounded-sm bg-[#D97736]/15 border border-[#D97736]/40 flex items-center justify-center text-[#D97736] group-hover:bg-[#D97736] group-hover:text-black transition-colors">
            <Terminal className="w-4 h-4" />
          </span>
          <div className="leading-tight">
            <span className="text-sm sm:text-base font-bold tracking-tight text-white block">
              Arjun Balaji S
            </span>
            <span className="text-[10px] font-mono-code uppercase tracking-widest text-white/50 block">
              SDE · Full Stack
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D97736] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Utility Controls & Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          {audioSupported && (
            <button
              type="button"
              onClick={onToggleAudio}
              aria-pressed={!isAudioMuted}
              aria-label={isAudioMuted ? 'Enable spatial audio feedback (shortcut M)' : 'Mute spatial audio feedback (shortcut M)'}
              title={isAudioMuted ? 'Audio muted (Press M to enable)' : 'Audio enabled (Press M to mute)'}
              className={`px-2.5 py-1.5 rounded-sm border text-[11px] font-mono-code flex items-center gap-1.5 transition-colors cursor-pointer ${
                isAudioMuted
                  ? 'bg-[#1A1A1E] border-white/10 text-white/60 hover:text-white hover:border-white/25'
                  : 'bg-[#D97736]/15 border-[#D97736]/60 text-[#D97736]'
              }`}
            >
              {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isAudioMuted ? 'Muted' : 'Audio'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Keyboard shortcuts (Press ?)"
            title="Keyboard shortcuts (?)"
            className="hidden sm:flex p-1.5 rounded-sm bg-[#1A1A1E] border border-white/10 text-white/60 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            <Keyboard className="w-4 h-4" />
          </button>

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-sm bg-[#1A1A1E] border border-white/10 text-white hover:border-[#D97736] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/10 bg-[#141416] px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider flex items-center justify-between border transition-colors ${
                  isActive
                    ? 'bg-[#D97736] text-black border-[#D97736]'
                    : 'bg-[#1A1A1E] text-white/80 border-white/10 hover:border-white/25'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[10px] font-mono-code opacity-60">{item.shortcut}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
