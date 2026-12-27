import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AgentCompatibility } from './components/AgentCompatibility';
import { IconGallery } from './components/IconGallery';
import { BoardInspector } from './components/BoardInspector';
import { FaqSection } from './components/FaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';

export function App() {
  return (
    <div className="min-h-[100dvh]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <AgentCompatibility />
        <IconGallery />
        <BoardInspector />
        <FaqSection />
      </main>
      <FinalCtaFooter />
    </div>
  );
}

export default App;
