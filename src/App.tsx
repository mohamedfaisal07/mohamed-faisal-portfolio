import React, { useCallback, useState } from 'react';
import { ThemeProvider } from './theme/ThemeContext';
import { SmoothScrollProvider, useSmoothScroll } from './motion/useSmoothScroll';
import { PreloaderCurtain } from './components/PreloaderCurtain';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { PinnedArchitectureSection } from './components/PinnedArchitectureSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsMatrixSection } from './components/SkillsMatrixSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';

const PortfolioContent: React.FC = () => {
  const { reducedMotion } = useSmoothScroll();
  const [revealReady, setRevealReady] = useState(reducedMotion);

  const handleRevealReady = useCallback(() => {
    setRevealReady(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-obsidian)] text-[var(--ink-bone)] transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[var(--accent-bronze)] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:font-medium focus:text-[var(--accent-contrast)]"
      >
        Skip to main content
      </a>

      {/* Fine print-grade tactile grain layer */}
      <div
        aria-hidden="true"
        className="obsidian-grain pointer-events-none fixed inset-0 z-30 opacity-[0.03]"
      />

      <PreloaderCurtain onRevealReady={handleRevealReady} reducedMotion={reducedMotion} />

      <Navbar />

      <main id="main-content">
        <HeroSection revealReady={revealReady} />
        <ManifestoSection />
        <PinnedArchitectureSection />
        <ProjectsSection />
        <SkillsMatrixSection />
        <JourneySection />
      </main>

      <ContactSection />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <PortfolioContent />
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}

export default App;
