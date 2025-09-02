import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProfessionalSection } from '@/components/ExperienceSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ParcoursScolaireSection } from './components/ParcoursSection';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Header />
      <main>
        <HeroSection />
        <div className="mt-20">
          <SkillsSection />
        </div>
        <div className="mt-20">
          <ProfessionalSection />
        </div>
        <div className="mt-20">
          <ParcoursScolaireSection />
        </div>
        <div className="mt-20">
          <ProjectsSection />
        </div>
        <div className="mt-20">
          <ContactSection />
        </div>
      </main>
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}

export default App;
