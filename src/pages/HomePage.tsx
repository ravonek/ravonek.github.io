import { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ShowcaseSection } from '../components/ShowcaseSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  useEffect(() => {
    document.title = 'Adilkhan Kaldybekov — Robotics & AI Engineering Portfolio';
  }, []);

  return (
    <main id="main-content">
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ShowcaseSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
