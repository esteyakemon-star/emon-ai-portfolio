import { useState } from 'react';
import { useAdaptivePerformance } from './hooks/useAdaptivePerformance';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { N8nPipelineSection } from './components/N8nPipelineSection';
import { ExpertiseMatrixSection } from './components/ExpertiseMatrixSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TimelineSection } from './components/TimelineSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

export default function App() {
  const performance = useAdaptivePerformance();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-obsidian text-slate-100 selection:bg-neural/25 selection:text-neural">
      {/* Subtle Background Ambient Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-neural-grid opacity-30"
      />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <HeroSection
          performance={performance}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutSection />
        <N8nPipelineSection />
        <ExpertiseMatrixSection />
        <ProjectsSection />
        <TimelineSection />
        <ServicesSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
