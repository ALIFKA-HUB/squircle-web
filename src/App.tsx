import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IconGallery } from './components/IconGallery';
import { BoardInspector } from './components/BoardInspector';
import { WorkflowSimulator } from './components/WorkflowSimulator';
import { AgentCompatibility } from './components/AgentCompatibility';
import { FaqSection } from './components/FaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] bg-[#0B0B0D] text-[#F4F3EE]">
        <div
          aria-hidden="true"
          className="studio-grain pointer-events-none fixed inset-0 z-[1]"
        />
        <a
          href="#icons"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#F4F3EE] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0B0B0D]"
        >
          Skip to icons
        </a>
        <Navbar />
        <main>
          <Hero />
          <IconGallery />
          <BoardInspector />
          <WorkflowSimulator />
          <AgentCompatibility />
          <FaqSection />
        </main>
        <FinalCtaFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
