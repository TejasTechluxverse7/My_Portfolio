import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Preloader } from './components/layout/Preloader';
import { ShaderBackground } from './components/layout/ShaderBackground';
import { FloatingShapes } from './components/layout/FloatingShapes';
import { Navbar } from './components/layout/Navbar';
import { CustomCursor } from './components/ui/CustomCursor';
import { ToastContainer } from './components/ui/ToastContainer';
import { HeroSection } from './components/sections/HeroSection';
import { HighlightsStrip } from './components/sections/HighlightsStrip';
import { AboutSection } from './components/sections/AboutSection';
import { ThreePillarsSection } from './components/sections/ThreePillarsSection';
import { ResearchSection } from './components/sections/ResearchSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { LabSection } from './components/sections/LabSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { GithubSection } from './components/sections/GithubSection';
import { EducationSection } from './components/sections/EducationSection';
import { ResumeSection } from './components/sections/ResumeSection';
import { ContactAndFooter } from './components/sections/ContactAndFooter';
import { AskTejasChat } from './components/utility/AskTejasChat';
import { CommandPalette } from './components/utility/CommandPalette';
import { KeyboardShortcutsModal } from './components/utility/KeyboardShortcutsModal';
import { KonamiMatrixOverlay } from './components/utility/KonamiMatrixOverlay';
import { NotFoundView } from './components/utility/NotFoundView';
import { withViewTransition } from './utils/viewTransition';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'highlights',
  'about',
  'pillars',
  'research',
  'experience',
  'projects',
  'skills',
  'lab',
  'achievements',
  'github',
  'education',
  'resume',
  'contact',
];

function PortfolioShell() {
  const {
    graphics,
    setActiveSection,
    toggleTheme,
    setCommandPaletteOpen,
    setShortcutsOpen,
    scrollToSection,
  } = usePortfolio();

  const [is404, setIs404] = useState(() => {
    if (typeof window === 'undefined') return false;
    const clean = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
    return clean !== '/' && clean !== '/My_Portfolio';
  });

  useEffect(() => {
    if (graphics.reducedMotion || is404) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [graphics.reducedMotion, is404]);

  useEffect(() => {
    if (is404 || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection, is404]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((v) => !v);
        return;
      }

      if (isTyping) return;

      if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((v) => !v);
      } else if (e.key.toLowerCase() === 't') {
        toggleTheme();
      } else if (e.key.toLowerCase() === 'l') {
        scrollToSection('lab');
      } else if (e.key.toLowerCase() === 'p') {
        scrollToSection('projects');
      } else if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        setShortcutsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setCommandPaletteOpen, setShortcutsOpen, toggleTheme, scrollToSection]);

  const handleResetHome = () => {
    withViewTransition(() => {
      const home = window.location.pathname.startsWith('/My_Portfolio') ? '/My_Portfolio/' : '/';
      window.history.pushState({}, '', home);
      setIs404(false);
    });
  };

  return (
    <div className="relative min-h-screen text-ink selection:bg-accent/30">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader />
      <ShaderBackground />
      <div aria-hidden="true" className="grain-overlay" />
      <FloatingShapes />
      <CustomCursor />

      {!is404 ? (
        <>
          <Navbar />
          <main id="main-content" className="relative z-10">
            <HeroSection />
            <HighlightsStrip />
            <AboutSection />
            <ThreePillarsSection />
            <ResearchSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <LabSection />
            <AchievementsSection />
            <GithubSection />
            <EducationSection />
            <ResumeSection />
            <ContactAndFooter />
          </main>
        </>
      ) : (
        <NotFoundView onReset={handleResetHome} />
      )}

      <AskTejasChat />
      <CommandPalette
        onTrigger404={() =>
          withViewTransition(() => {
            window.history.pushState({}, '', '/signal-lost-404');
            setIs404(true);
          })
        }
      />
      <KeyboardShortcutsModal />
      <KonamiMatrixOverlay />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}
