import {useMemo, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProjectModal} from './components/ProjectModal';
import {ProjectsSection} from './components/ProjectsSection';
import {StackSection} from './components/StackSection';
import {PROJECTS, type ProjectItem} from './data/portfolio';
import {
  getMatchingProjectIds,
  getTechProjectCounts,
} from './utils/portfolioLogic';

export default function App() {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const activeTech = selectedTech ?? hoveredTech;

  const techCounts = useMemo(() => getTechProjectCounts(PROJECTS), []);
  const matchedIds = useMemo(
    () => getMatchingProjectIds(PROJECTS, activeTech),
    [activeTech],
  );

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F4F4F5]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <StackSection
          selectedTech={selectedTech}
          hoveredTech={hoveredTech}
          techCounts={techCounts}
          onHoverTech={setHoveredTech}
          onSelectTech={setSelectedTech}
        />
        <ProjectsSection
          projects={PROJECTS}
          matchedIds={matchedIds}
          activeTech={activeTech}
          onClearFilter={() => {
            setSelectedTech(null);
            setHoveredTech(null);
          }}
          onOpenProject={setActiveProject}
        />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
