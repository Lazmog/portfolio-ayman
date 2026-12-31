import React from 'react';
import { AppProvider } from './context/AppContext';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useActiveSection } from './hooks/useActiveSection';
import { CustomCursor } from './components/layout/CustomCursor';
import { IntroOverlay } from './components/layout/IntroOverlay';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ProjectDetailModal } from './components/sections/ProjectDetailModal';
import { SkillsSection } from './components/sections/SkillsSection';
import { TimelineSection } from './components/sections/TimelineSection';
import { ContactSection } from './components/sections/ContactSection';
import { CommandPalette } from './components/overlays/CommandPalette';
import { ArchitectOverlay } from './components/overlays/ArchitectOverlay';
import { InteractiveTerminal } from './components/overlays/InteractiveTerminal';
import { ToastBanner } from './components/overlays/ToastBanner';

const PortfolioExperience: React.FC = () => {
  useSmoothScroll();
  useActiveSection();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      {/* Fixed subtle architectural background grid & scroll progress bar */}
      <div className="ambient-grid-bg" aria-hidden="true" />
      <div id="scroll-progress-bar" className="scroll-progress-bar" aria-hidden="true" />

      {/* Overlays & Chrome */}
      <IntroOverlay />
      <CustomCursor />
      <Navbar />
      <ArchitectOverlay />
      <CommandPalette />
      <InteractiveTerminal />
      <ProjectDetailModal />
      <ToastBanner />

      {/* Main Editorial & Interactive Journey */}
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <TimelineSection />
        <ContactSection />
      </main>
    </>
  );
};

export function App() {
  return (
    <AppProvider>
      <PortfolioExperience />
    </AppProvider>
  );
}

export default App;
