import React, { useState, useEffect } from 'react';
import { sound } from './audio/soundEngine';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { AudioController } from './components/AudioController';
import { Header } from './components/Header';
import { TelemetrySidebars } from './components/TelemetrySidebars';
import { BottomDock } from './components/BottomDock';
import { Hero } from './components/Hero';
import { ResearchOverview } from './components/ResearchOverview';
import { PipelineViewer } from './components/PipelineViewer';
import { WaveletSimulator } from './components/WaveletSimulator';
import { ShapSandbox } from './components/ShapSandbox';
import { MathFormulations } from './components/MathFormulations';
import { ProjectsGrid } from './components/ProjectsGrid';
import { AboutContact } from './components/AboutContact';
import { InfographicModal } from './components/InfographicModal';
import { ProposalModal } from './components/ProposalModal';

export default function App() {
  const [theme, setTheme] = useState('hydro');
  const [isInfographicOpen, setIsInfographicOpen] = useState(false);
  const [isProposalOpen, setIsProposalOpen] = useState(false);

  // Sync theme with HTML data attribute and sound engine
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Unlock AudioContext on first user interaction anywhere
  useEffect(() => {
    const handleFirstInteraction = () => {
      sound.init();
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-dark-950 text-slate-100 selection:bg-[var(--primary-color)] selection:text-dark-950 font-sans">
      {/* 60fps Interactive Particle & Contour Canvas */}
      <BackgroundCanvas theme={theme} />

      {/* Persistent Khaled Oghli-style Floating Audio Radar Controller */}
      <AudioController theme={theme} />

      {/* Top Header */}
      <Header
        theme={theme}
        setTheme={setTheme}
        onOpenInfographic={() => setIsInfographicOpen(true)}
        onOpenProposal={() => setIsProposalOpen(true)}
      />

      {/* Social & Telemetry Sidebars */}
      <TelemetrySidebars />

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-12 pb-32">
        <Hero
          onOpenInfographic={() => setIsInfographicOpen(true)}
          onOpenProposal={() => setIsProposalOpen(true)}
        />
        <ResearchOverview />
        <PipelineViewer />
        <WaveletSimulator />
        <ShapSandbox />
        <MathFormulations />
        <ProjectsGrid />
        <AboutContact onOpenProposal={() => setIsProposalOpen(true)} />
      </main>

      {/* Floating Bottom Glassmorphic Navigation Dock */}
      <BottomDock />

      {/* Interactive Lightbox for High-Res Framework Infographic */}
      <InfographicModal
        isOpen={isInfographicOpen}
        onClose={() => setIsInfographicOpen(false)}
      />

      {/* Academic Proposal Dossier Modal */}
      <ProposalModal
        isOpen={isProposalOpen}
        onClose={() => setIsProposalOpen(false)}
      />
    </div>
  );
}
