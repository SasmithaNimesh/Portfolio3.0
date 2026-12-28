import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { HeadHero } from './components/HeadHero';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ConceptualSection } from './components/ConceptualSection';
import { ExplorationPhase } from './components/ExplorationPhase';
import { ModernRituals } from './components/ModernRituals';
import { KineticVerticalBanner } from './components/KineticVerticalBanner';
import { ArchiveSection } from './components/ArchiveSection';
import { EmbracingUnknown } from './components/EmbracingUnknown';
import { Footer } from './components/Footer';
import { WorkModal } from './components/WorkModal';
import { AboutModal } from './components/AboutModal';
import { ThoughtsModal } from './components/ThoughtsModal';
import { ContactModal } from './components/ContactModal';
import { CustomCursor } from './components/CustomCursor';
import { FilmGrain } from './components/FilmGrain';
import { TelemetryHUD } from './components/TelemetryHUD';
import { Preloader } from './components/Preloader';
import { SkillsCertificationsResearch } from './components/SkillsCertificationsResearch';
import { AcademicTimeline } from './components/AcademicTimeline';
import { PROJECTS, Project } from './data/projects';
import { useHashRoute, OverlayName } from './hooks/useHashRoute';
import { getLenis } from './utils/smoothScroll';

type SectionKey = 'work' | 'about' | 'thoughts' | 'contact';
type ActiveModal = 'work' | 'about' | 'thoughts' | 'contact' | null;

const SECTION_TO_OVERLAY: Record<SectionKey, OverlayName> = {
  work: 'projects',
  about: 'about',
  thoughts: 'research',
  contact: 'contact',
};

const BASE_TITLE = 'Sasmitha Nimesh — AI Engineer & Full-Stack Developer';

const OVERLAY_TITLES: Record<OverlayName, string> = {
  about: 'About',
  research: 'Research Notes',
  contact: 'Contact',
  projects: 'Selected Works',
};

export const App: React.FC = () => {
  const { route, openRoute, closeRoute, backToProjectsGrid } = useHashRoute();

  // Every initial document load, including refreshes and direct URLs, starts the intro.
  const [hasLoaded, setHasLoaded] = useState(false);

  const activeModal: ActiveModal =
    route.name === 'home'
      ? null
      : route.name === 'projects'
      ? 'work'
      : route.name === 'research'
      ? 'thoughts'
      : route.name;

  const selectedWork: Project | null =
    route.name === 'projects' && route.projectId
      ? PROJECTS.find((project) => project.id === route.projectId) ?? null
      : null;

  const handleOpenSection = useCallback(
    (section: SectionKey) => {
      openRoute({ name: SECTION_TO_OVERLAY[section] });
    },
    [openRoute]
  );

  const handleSelectWork = useCallback(
    (work: Project) => {
      openRoute({ name: 'projects', projectId: work.id });
    },
    [openRoute]
  );

  const handleCloseModal = useCallback(() => {
    closeRoute();
  }, [closeRoute]);

  const handleIntroComplete = useCallback(() => {
    setHasLoaded(true);
  }, []);

  // Keep the document title in step with the overlay that behaves like a page.
  useEffect(() => {
    if (route.name === 'home') {
      document.title = BASE_TITLE;
      return;
    }
    const label = selectedWork?.title ?? OVERLAY_TITLES[route.name];
    document.title = `${label} — Sasmitha Nimesh`;
  }, [route.name, selectedWork]);

  // Overlay scroll lock & Lenis synchronization (overlay scrolls natively).
  useEffect(() => {
    const lenis = getLenis();
    if (activeModal) {
      const scrollbarGap = Math.max(
        0,
        window.innerWidth - document.documentElement.clientWidth
      );
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = scrollbarGap > 0 ? `${scrollbarGap}px` : '';
      lenis?.stop?.();
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      lenis?.start?.();
      lenis?.resize?.();
    }

    return () => {
      if (activeModal) {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    };
  }, [activeModal]);

  // Escape closes the topmost layer: specimen detail first, then the overlay.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (route.name === 'home') return;

      if (route.name === 'projects' && route.projectId) {
        backToProjectsGrid();
        return;
      }
      closeRoute();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [route.name, route.projectId, backToProjectsGrid, closeRoute]);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        {/* 1. Cinematic personal logo intro (plays once per session) */}
        {!hasLoaded && <Preloader onComplete={handleIntroComplete} />}

        <div className="relative min-h-screen bg-black text-white selection:bg-[#65FF00] selection:text-black">
          {/* 2. Intelligent Contextual Morphing Cursor */}
          <CustomCursor />

          {/* 3. Analog Film Grain Texture */}
          <FilmGrain />

          {/* 4. Brutalist Side Telemetry HUD */}
          <TelemetryHUD />

          {/* 5. Global Fixed Navbar */}
          <Navbar
            onOpenSection={handleOpenSection}
            activeSection={activeModal}
          />

          {/* Main Editorial Flow */}
          <main className="relative z-10 flex flex-col w-full">
            {/* 0. Full-Screen Hero Video + Homepage Content */}
            <HeadHero onOpenSection={handleOpenSection} ready={hasLoaded} />

            {/* 1. Categorized Project Showcase */}
            <ProjectsShowcase onSelectWork={handleSelectWork} />

            {/* 2. Conceptual Revision Section */}
            <ConceptualSection />

            {/* 3. Exploration Phase with Interactive Floating Darkroom Dust Particles */}
            <ExplorationPhase />

            {/* 4. Modern Rituals High-Voltage Neon Green Study */}
            <ModernRituals />

            {/* 5. Kinetic Screen-Width Marquee (scroll-independent CSS loop) */}
            <KineticVerticalBanner />

            {/* 6. Vertical Storage / Analog Archives with Floating Cursor Image Follower */}
            <ArchiveSection />

            {/* 7. Academic progression timeline */}
            <AcademicTimeline />

            {/* 8. Real on-page Skills, Certifications & Research sections */}
            <SkillsCertificationsResearch onOpenSection={handleOpenSection} />

            {/* 9. Embracing the Unknown */}
            <EmbracingUnknown />
          </main>

          {/* Brutalist Footer with World Clocks */}
          <Footer onOpenSection={handleOpenSection} />

          {/* Overlay "pages" — hash-backed, history-aware, with real exit transitions */}
          <WorkModal
            isOpen={activeModal === 'work'}
            onClose={handleCloseModal}
            selectedWork={selectedWork}
            onSelectWork={handleSelectWork}
            onBackToGrid={backToProjectsGrid}
          />

          <AboutModal
            isOpen={activeModal === 'about'}
            onClose={handleCloseModal}
          />

          <ThoughtsModal
            isOpen={activeModal === 'thoughts'}
            onClose={handleCloseModal}
          />

          <ContactModal
            isOpen={activeModal === 'contact'}
            onClose={handleCloseModal}
          />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
};

export default App;
