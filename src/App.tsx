import { useState, useCallback, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { HeaderBanner } from './components/HeaderBanner';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EngineeringSection } from './components/EngineeringSection';
import { AchievementsSection } from './components/AchievementsSection';
import { EducationSection } from './components/EducationSection';
import { FooterSection } from './components/FooterSection';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { Toast } from './components/Toast';
import type { Project } from './types';
import { audioSynth } from './engines/audioSynth';
import { useScrollEngine } from './engines/scrollEngine';
import { downloadResumePdf } from './utils/resumePdf';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(() => audioSynth.isMuted());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  }, []);

  const handleCloseModals = useCallback(() => {
    setSelectedProject(null);
    setIsContactOpen(false);
    setIsResumeOpen(false);
    setIsShortcutsOpen(false);
  }, []);

  const handleToggleAudio = useCallback(() => {
    const muted = audioSynth.toggleMute();
    setIsAudioMuted(muted);
    showToast(muted ? 'Spatial audio muted' : 'Spatial audio feedback enabled');
  }, [showToast]);

  const handleToggleShortcutsHelp = useCallback(() => {
    setIsShortcutsOpen((prev) => !prev);
  }, []);

  const hasOpenModal =
    Boolean(selectedProject) || isContactOpen || isResumeOpen || isShortcutsOpen;

  useEffect(() => {
    if (hasOpenModal) {
      if (document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [hasOpenModal]);

  const { activeSection, scrollProgress, scrollToSection } = useScrollEngine({
    hasOpenModal,
    onCloseModals: handleCloseModals,
    onToggleAudio: handleToggleAudio,
    onToggleShortcutsHelp: handleToggleShortcutsHelp,
  });

  const handleSelectProject = (project: Project) => {
    audioSynth.playProjectTone();
    setSelectedProject(project);
  };

  const handleDownloadResume = () => {
    try {
      downloadResumePdf();
      showToast('Downloading Arjun_Balaji_S_Resume.pdf');
    } catch {
      setIsResumeOpen(true);
      showToast('Opened printable resume preview');
    }
  };

  const showBackToTop = scrollProgress > 0.14 && !hasOpenModal;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0E0E10] py-2 sm:py-6 px-2 sm:px-4 md:px-6 flex justify-center font-sans text-[#F0F0F2]">
        {/* Skip to content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D97736] focus:text-black focus:font-bold focus:rounded-sm"
        >
          Skip to main content
        </a>

        {/* Main Portfolio Shell */}
        <div className="relative w-full max-w-[1280px] bg-[#141416] text-[#F0F0F2] border border-white/10 shadow-2xl overflow-x-clip rounded-sm paper-texture-dark">
          <HeaderBanner
            activeSection={activeSection}
            scrollProgress={scrollProgress}
            isAudioMuted={isAudioMuted}
            audioSupported={audioSynth.isSupported()}
            onNavigate={scrollToSection}
            onToggleAudio={handleToggleAudio}
            onOpenShortcuts={() => setIsShortcutsOpen(true)}
          />

          <main id="main-content">
            <HeroSection
              scrollProgress={scrollProgress}
              onNavigate={scrollToSection}
              onDownloadResume={handleDownloadResume}
              onPreviewResume={() => setIsResumeOpen(true)}
              onOpenContact={() => setIsContactOpen(true)}
            />

            <AboutSection />

            <SkillsSection />

            <ProjectsSection onSelectProject={handleSelectProject} />

            <EngineeringSection />

            <AchievementsSection />

            <EducationSection />
          </main>

          <FooterSection
            onOpenContact={() => setIsContactOpen(true)}
            onShowToast={showToast}
          />
        </div>

        {/* Floating Back to Top Button */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          aria-label="Back to top"
          title="Back to top"
          className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#1A1A1E] border border-[#D97736]/60 text-[#D97736] hover:bg-[#D97736] hover:text-black shadow-2xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
            showBackToTop
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        {/* Interactive Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenContact={() => setIsContactOpen(true)}
        />

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          onShowToast={showToast}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          onDownloadPdf={handleDownloadResume}
        />

        <ShortcutsModal
          isOpen={isShortcutsOpen}
          onClose={() => setIsShortcutsOpen(false)}
        />

        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
