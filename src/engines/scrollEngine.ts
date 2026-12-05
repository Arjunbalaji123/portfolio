import { useEffect, useState, useCallback } from 'react';
import type { NavSectionId } from '../types';
import { NAV_ITEMS } from '../data/portfolioData';
import { audioSynth } from './audioSynth';

interface ScrollEngineOptions {
  hasOpenModal: boolean;
  onCloseModals: () => void;
  onToggleAudio: () => void;
  onToggleShortcutsHelp: () => void;
}

/**
 * Scroll Animation & Keyboard Navigation Engine.
 * Tracks active section via IntersectionObserver, computes scroll progress,
 * handles reduced motion, and binds accessible keyboard shortcuts.
 */
export function useScrollEngine({
  hasOpenModal,
  onCloseModals,
  onToggleAudio,
  onToggleShortcutsHelp,
}: ScrollEngineOptions) {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const scrollToSection = useCallback((id: NavSectionId, playAudio = true) => {
    const el = document.getElementById(id);
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    setActiveSection(id);
    if (playAudio) {
      const idx = NAV_ITEMS.findIndex((item) => item.id === id);
      audioSynth.playNavigationTone(Math.max(0, idx));
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection((prev) => {
            if (prev !== id) {
              const idx = sectionIds.indexOf(id);
              audioSynth.playScrollMilestoneTone(Math.max(0, idx));
            }
            return id;
          });
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
        if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40) {
          setActiveSection('contact');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isEditing =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        Boolean(target?.isContentEditable);

      if (e.key === 'Escape' && hasOpenModal) {
        e.preventDefault();
        onCloseModals();
        return;
      }

      if (isEditing || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key >= '1' && e.key <= '8') {
        const idx = Number(e.key) - 1;
        const targetItem = NAV_ITEMS[idx];
        if (targetItem) {
          e.preventDefault();
          scrollToSection(targetItem.id);
        }
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        onToggleAudio();
      } else if (e.key === '?') {
        e.preventDefault();
        onToggleShortcutsHelp();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasOpenModal, onCloseModals, onToggleAudio, onToggleShortcutsHelp, scrollToSection]);

  return {
    activeSection,
    scrollProgress,
    scrollToSection,
  };
}
